/* ============================================================
 * 图片管理工具 (image-manager)
 * 用法：
 *   npm run img add <图片路径> [--post "文章名"] [--gallery "标题"]
 *   npm run img list [--post "文章名"]
 *   npm run img new "文章名"
 *
 * 功能：
 *   1) add --post   : 把图片复制到文章同名资源目录，并打印 Markdown 引用
 *   2) add --gallery: 把图片复制到 source/images/gallery/，并自动追加到
 *                     相册页 source/gallery/index.md 的网格中（含下载按钮）
 *   3) list         : 列出所有文章及各自资源目录中的图片
 *   4) new          : 创建新文章（等价于 hexo new，但提示用户资源目录位置）
 *
 * 设计原则：
 *   - 仅使用 Node.js 内置模块，无需额外 npm install
 *   - 文件名做安全处理（去空格、转小写、加时间戳前缀防冲突）
 *   - 所有提示信息走中文，便于博主日常使用
 * ============================================================ */

'use strict';

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const BLOG_ROOT = path.resolve(__dirname, '..');
const POSTS_DIR = path.join(BLOG_ROOT, 'source', '_posts');
const GALLERY_DIR = path.join(BLOG_ROOT, 'source', 'images', 'gallery');
const GALLERY_PAGE = path.join(BLOG_ROOT, 'source', 'gallery', 'index.md');

/* ----------------------- 工具函数 ----------------------- */

function pLog(msg) { process.stdout.write(msg + '\n'); }
function pErr(msg) { process.stderr.write(msg + '\n'); }

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function slugify(name) {
  return name
    .trim()
    .replace(/[\\/:*?"<>|]/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function safeFileName(original) {
  const ext = path.extname(original).toLowerCase();
  const base = path.basename(original, ext);
  const stamp = new Date().toISOString().replace(/[-:TZ.]/g, '').slice(0, 14);
  return `${slugify(base) || 'image'}-${stamp}${ext}`;
}

function parseArgs(argv) {
  const args = { _: [], options: {} };
  for (let i = 0; i < argv.length; i++) {
    const cur = argv[i];
    if (cur.startsWith('--')) {
      const key = cur.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        args.options[key] = true;
      } else {
        args.options[key] = next;
        i++;
      }
    } else {
      args._.push(cur);
    }
  }
  return args;
}

/* ----------------------- 核心命令 ----------------------- */

function findPostMd(postName) {
  if (!fs.existsSync(POSTS_DIR)) return null;
  const files = fs.readdirSync(POSTS_DIR).filter(f => f.endsWith('.md'));
  const target = postName.trim();
  let matched = files.find(f => f === target + '.md');
  if (matched) return path.join(POSTS_DIR, matched);
  matched = files.find(f => f.toLowerCase().includes(target.toLowerCase()));
  return matched ? path.join(POSTS_DIR, matched) : null;
}

function listImages(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter(f => /\.(png|jpe?g|gif|webp|svg|bmp|avif)$/i.test(f))
    .sort();
}

function addToPost(imagePath, postName) {
  const postMd = findPostMd(postName);
  if (!postMd) {
    pErr(`✗ 未找到文章：「${postName}」`);
    pErr(`  请先执行：npm run img new "${postName}"`);
    process.exit(1);
  }
  if (!fs.existsSync(imagePath)) {
    pErr(`✗ 图片不存在：${imagePath}`);
    process.exit(1);
  }

  const assetDir = postMd.replace(/\.md$/i, '');
  ensureDir(assetDir);

  const newName = safeFileName(imagePath);
  const dest = path.join(assetDir, newName);
  fs.copyFileSync(imagePath, dest);

  const relPath = path.basename(assetDir) + '/' + newName;
  pLog(`✓ 已复制图片到：${path.relative(BLOG_ROOT, dest)}`);
  pLog('');
  pLog('在文章中这样引用（复制下面这一行）：');
  pLog(`  ![图片说明](${relPath})`);
}

function addToGallery(imagePath, title) {
  if (!fs.existsSync(imagePath)) {
    pErr(`✗ 图片不存在：${imagePath}`);
    process.exit(1);
  }
  ensureDir(GALLERY_DIR);
  const newName = safeFileName(imagePath);
  const dest = path.join(GALLERY_DIR, newName);
  fs.copyFileSync(imagePath, dest);

  const publicPath = '/images/gallery/' + newName;
  const displayName = (title || path.basename(imagePath, path.extname(imagePath))).trim();

  // 把新的 gallery-item 追加到 gallery/index.md 的网格末尾
  if (fs.existsSync(GALLERY_PAGE)) {
    let content = fs.readFileSync(GALLERY_PAGE, 'utf8');
    const item = `
  <figure class="gallery-item">
    <a class="gallery-image" href="${publicPath}" data-caption="${displayName}">
      <img src="${publicPath}" alt="${displayName}" loading="lazy">
      <span class="gallery-zoom-hint"><i class="iconfont icon-search"></i></span>
    </a>
    <figcaption class="gallery-meta">
      <span class="gallery-name">${displayName}</span>
      <a class="gallery-download" href="${publicPath}" download="${newName}">
        <i class="iconfont icon-download"></i> 下载
      </a>
    </figcaption>
  </figure>
`;
    const marker = '</div>\n\n<div class="gallery-tips">';
    if (content.includes(marker)) {
      content = content.replace(marker, item + marker);
    } else {
      // 回退：在文件末尾追加
      content += '\n' + item;
    }
    fs.writeFileSync(GALLERY_PAGE, content, 'utf8');
  }

  pLog(`✓ 已复制图片到：${path.relative(BLOG_ROOT, dest)}`);
  pLog(`✓ 已追加到相册页：${path.relative(BLOG_ROOT, GALLERY_PAGE)}`);
  pLog('');
  pLog('相册公开访问地址：');
  pLog(`  ${publicPath}`);
}

function cmdAdd(args) {
  const image = args._[0];
  if (!image) {
    pErr('用法: npm run img add <图片路径> [--post "文章名"] [--gallery "标题"]');
    process.exit(1);
  }
  const absImage = path.resolve(process.cwd(), image);

  if (args.options.post) {
    addToPost(absImage, args.options.post);
  } else if (args.options.gallery !== undefined) {
    // --gallery 可以不带值（布尔），也可以带值（标题）
    const title = typeof args.options.gallery === 'string' ? args.options.gallery : '';
    addToGallery(absImage, title);
  } else {
    pErr('✗ 请指定目标：使用 --post "文章名" 或 --gallery "标题"');
    pErr('示例:');
    pErr('  npm run img add photo.jpg --post "我的文章"');
    pErr('  npm run img add photo.jpg --gallery "我的旅行"');
    process.exit(1);
  }
}

function cmdList(args) {
  if (!fs.existsSync(POSTS_DIR)) {
    pErr('未找到 source/_posts 目录');
    process.exit(1);
  }
  const filter = args.options.post;
  if (filter) {
    const md = findPostMd(filter);
    if (!md) {
      pErr(`未找到文章「${filter}」`);
      process.exit(1);
    }
    const assetDir = md.replace(/\.md$/i, '');
    pLog('─'.repeat(60));
    pLog(`文章：${path.basename(md)}`);
    pLog(`资源目录：${path.relative(BLOG_ROOT, assetDir) || '（不存在）'}`);
    pLog('─'.repeat(60));
    listImages(assetDir).forEach(f => pLog('  📷 ' + f));
  } else {
    pLog('─'.repeat(60));
    pLog('所有文章及图片资源');
    pLog('─'.repeat(60));
    const mds = fs
      .readdirSync(POSTS_DIR)
      .filter(f => f.endsWith('.md'))
      .sort();
    mds.forEach(md => {
      const assetDir = path.join(POSTS_DIR, md.replace(/\.md$/i, ''));
      const imgs = listImages(assetDir);
      pLog(`📄 ${md}  ${imgs.length ? '(' + imgs.length + ' 张图)' : ''}`);
      imgs.forEach(f => pLog(`     📷 ${f}`));
    });
    pLog('');
    pLog(`相册目录（source/images/gallery/）：`);
    listImages(GALLERY_DIR).forEach(f => pLog('  📷 ' + f));
  }
}

function cmdNew(args) {
  const title = args._.join(' ').trim();
  if (!title) {
    pErr('用法: npm run img new "文章名"');
    process.exit(1);
  }
  try {
    execSync(`npx hexo new "${title.replace(/"/g, '\\"')}"`, {
      stdio: 'inherit',
      cwd: BLOG_ROOT,
    });
    const md = findPostMd(title);
    if (md) {
      const assetDir = md.replace(/\.md$/i, '');
      pLog('');
      pLog(`✓ 文章已创建：${path.relative(BLOG_ROOT, md)}`);
      pLog(`✓ 资源目录：${path.relative(BLOG_ROOT, assetDir)}`);
      pLog('  把图片放进上面的目录，然后在文章中用相对路径引用，例如：![说明](pic.jpg)');
    }
  } catch (e) {
    pErr('✗ 创建文章失败：' + e.message);
    process.exit(1);
  }
}

function printHelp() {
  pLog(`
图片管理工具 (image-manager)

命令：
  add <图片路径> --post "文章名"
      把图片放到文章同名资源目录，并打印 Markdown 引用代码
      示例：npm run img add C:\\photo.jpg --post "我的文章"

  add <图片路径> --gallery "标题"
      把图片放到 source/images/gallery/，并自动追加到相册页（含下载按钮）
      示例：npm run img add C:\\photo.jpg --gallery "我的旅行"

  list [--post "文章名"]
      列出所有文章及其图片资源，或单篇文章的图片
      示例：npm run img list

  new "文章名"
      创建新文章（等价于 hexo new，但同步创建资源目录）
      示例：npm run img new "我的新文章"
`);
}

/* ----------------------- 入口 ----------------------- */

function main() {
  const argv = process.argv.slice(2);
  if (argv.length === 0 || ['-h', '--help', 'help'].includes(argv[0])) {
    printHelp();
    return;
  }
  const cmd = argv[0];
  const args = parseArgs(argv.slice(1));
  switch (cmd) {
    case 'add':
      cmdAdd(args);
      break;
    case 'list':
      cmdList(args);
      break;
    case 'new':
      cmdNew(args);
      break;
    default:
      pErr(`未知命令：${cmd}`);
      printHelp();
      process.exit(1);
  }
}

main();
