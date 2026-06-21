#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""============================================================
相册批量导入工具 (import_photos)
============================================================
把指定文件夹里的 JPG 照片批量压缩后导入博客相册：

  1) 读取源文件夹中的所有 JPG（递归，跳过视频/其它格式）
  2) 修正 EXIF 方向、缩放最长边到 1920px、JPEG 质量保存
  3) 输出到 source/images/gallery/<slug>/
  4) 为每个相册生成 source/gallery/<slug>/index.md（LightGallery 灯箱）
  5) 重写 source/gallery/index.md 为相册首页（相册入口卡片）

依赖：
  pip install Pillow

用法：
  # 完整导入（默认写入本仓库）
  python tools/import_photos.py

  # 只处理每个相册前 3 张，输出到临时目录（用于测试）
  python tools/import_photos.py --limit 3 --out D:/tmp/gallery-test

  # 自定义输出根目录
  python tools/import_photos.py --out /path/to/output

说明：
  - 仅使用 Python 标准库 + Pillow，无需其它依赖
  - 文件名做安全处理：<slug>-NNN.jpg（三位序号，按路径排序，顺序稳定）
  - 幂等可重复运行：每次会清空对应相册的图片目录后重建
============================================================
"""

import argparse
import shutil
import sys
from pathlib import Path

from PIL import Image, ImageOps

# ----------------------------------------------------------------
# 配置
# ----------------------------------------------------------------
BLOG_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_OUT = BLOG_ROOT

MAX_EDGE = 1920          # 最长边上限（像素），仅缩小不放大
QUALITY = 82             # JPEG 保存质量 0-100
IMG_EXTS = {'.jpg', '.jpeg'}

# 相册映射：源文件夹 -> slug / 标题
# 新增相册只需在此列表追加一项即可
ALBUMS = [
    {'src': r'D:\照片--小爹',      'slug': 'xiaodie',    'title': '小爹'},
    {'src': r'D:\照片--游玩',      'slug': 'travel',     'title': '游玩'},
    {'src': r'D:\照片-2021-10-31', 'slug': '2021-10-31', 'title': '2021.10.31'},
    {'src': r'D:\照片-2022-1-2',   'slug': '2022-01-02', 'title': '2022.01.02'},
]

# LightGallery 2.x 资源（仅子相册页加载，来自 jsDelivr CDN）
LG_SNIPPET = """\
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/css/lightgallery.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/css/lg-zoom.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/css/lg-thumbnail.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/css/lg-rotate.min.css">
<script src="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/lightgallery.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/plugins/zoom/lg-zoom.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/plugins/fullscreen/lg-fullscreen.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/plugins/thumbnail/lg-thumbnail.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/plugins/rotate/lg-rotate.min.js"></script>
"""


# ----------------------------------------------------------------
# 核心函数
# ----------------------------------------------------------------
def write_utf8(path: Path, content: str) -> None:
    """以 UTF-8（无 BOM）、LF 换行写入文本（兼容 Python 3.9）。"""
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write(content)


def resize_and_save(src: Path, dst: Path) -> None:
    """读入图片，修正 EXIF 方向、缩放到最长边 <= MAX_EDGE，JPEG 保存。"""
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im)          # 修正手机照片方向
        if im.mode not in ('RGB', 'L'):
            im = im.convert('RGB')
        im.thumbnail((MAX_EDGE, MAX_EDGE), Image.LANCZOS)  # 只缩小、保持比例
        dst.parent.mkdir(parents=True, exist_ok=True)
        im.save(dst, 'JPEG', quality=QUALITY, optimize=True)


def collect_images(src_dir: Path):
    """递归收集源目录中的图片文件，按路径排序以保证顺序稳定。"""
    if not src_dir.exists():
        return []
    files = [p for p in src_dir.rglob('*') if p.is_file() and p.suffix.lower() in IMG_EXTS]
    files.sort(key=lambda p: str(p).lower())
    return files


def build_album_page(album, image_names, page_dir: Path) -> str:
    """生成单个相册的 index.md 内容。"""
    slug = album['slug']
    title = album['title']
    count = len(image_names)

    items = []
    for i, fn in enumerate(image_names, 1):
        url = f'/images/gallery/{slug}/{fn}'
        cap = f'{title} #{i}'
        items.append(
            f'  <figure class="gallery-item">\n'
            f'    <a class="gallery-image" href="{url}" data-caption="{cap}">\n'
            f'      <img src="{url}" alt="{cap}" loading="lazy">\n'
            f'      <span class="gallery-zoom-hint"><i class="iconfont icon-search"></i></span>\n'
            f'    </a>\n'
            f'    <figcaption class="gallery-meta">\n'
            f'      <span class="gallery-name">{cap}</span>\n'
            f'      <a class="gallery-download" href="{url}" download="{fn}">\n'
            f'        <i class="iconfont icon-download"></i> 下载\n'
            f'      </a>\n'
            f'    </figcaption>\n'
            f'  </figure>'
        )

    return (
        '---\n'
        f'title: "{title}"\n'
        'date: 2026-06-21 12:00:00\n'
        f'description: {title} - 相册，共 {count} 张照片，点击可放大、下载。\n'
        'comments: false\n'
        '---\n\n'
        '<div class="gallery-hero">\n'
        '  <p class="gallery-subtitle"><a href="/gallery/">← 返回相册首页</a></p>\n'
        f'  <h1 class="gallery-title">{title}</h1>\n'
        f'  <p class="gallery-subtitle">共 {count} 张照片，点击图片可放大查看，点击下载按钮可保存。</p>\n'
        '</div>\n\n'
        '<div class="gallery-grid" id="galleryGrid">\n'
        + '\n'.join(items) + '\n'
        '</div>\n\n'
        + LG_SNIPPET + '\n'
    )


def build_landing_page(results) -> str:
    """生成相册首页 index.md（相册入口卡片）。"""
    total = sum(r['count'] for r in results)

    cards = []
    for r in results:
        link = f"/gallery/{r['slug']}/"
        cover = f"/images/gallery/{r['slug']}/{r['slug']}-001.jpg"
        cards.append(
            f'  <a class="album-card" href="{link}">\n'
            f'    <div class="album-cover"><img src="{cover}" alt="{r["title"]}" loading="lazy"></div>\n'
            '    <div class="album-info">\n'
            f'      <h3 class="album-name">{r["title"]}</h3>\n'
            f'      <span class="album-count">{r["count"]} 张照片</span>\n'
            '    </div>\n'
            '  </a>'
        )

    style = """\
<style>
.album-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 22px;
  margin: 24px 0 40px;
}
.album-card {
  display: block;
  text-decoration: none;
  color: inherit;
  background: #fff;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0,0,0,0.08);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.album-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(0,0,0,0.15);
  text-decoration: none;
}
.album-cover {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: #f0f2f5;
}
.album-cover img {
  width: 100%; height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}
.album-card:hover .album-cover img { transform: scale(1.05); }
.album-info {
  padding: 14px 16px;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
}
.album-name { margin: 0; font-size: 1.05rem; font-weight: 600; color: #2c3e50; }
.album-count { font-size: 0.85rem; color: #718096; white-space: nowrap; }
html[data-user-color-scheme="dark"] .album-card { background: #252d38; box-shadow: 0 4px 16px rgba(0,0,0,0.35); }
html[data-user-color-scheme="dark"] .album-card:hover { box-shadow: 0 12px 28px rgba(0,0,0,0.5); }
html[data-user-color-scheme="dark"] .album-cover { background: #1c2230; }
html[data-user-color-scheme="dark"] .album-name { color: #c4c6c9; }
html[data-user-color-scheme="dark"] .album-count { color: #a7a9ad; }
@media (max-width: 600px) { .album-grid { grid-template-columns: 1fr; } }
</style>
"""

    return (
        '---\n'
        'title: 相册\n'
        'date: 2026-06-21 11:00:00\n'
        'description: 相册 - 记录生活中的精彩瞬间，所有图片均可点击放大、下载。\n'
        'comments: false\n'
        '---\n\n'
        + style + '\n'
        '<div class="gallery-hero">\n'
        '  <h1 class="gallery-title">相册</h1>\n'
        f'  <p class="gallery-subtitle">共 {len(results)} 个相册、{total} 张照片，'
        '点击相册进入浏览，图片可放大、可下载。</p>\n'
        '</div>\n\n'
        '<div class="album-grid">\n'
        + '\n'.join(cards) + '\n'
        '</div>\n\n'
        '<div class="gallery-tips">\n'
        '  <h3>说明</h3>\n'
        f'  <p>所有照片均经过压缩优化（最长边不超过 {MAX_EDGE}px），便于网页快速加载。'
        '点击任意相册进入后，可点击图片放大查看、滑动切换，或下载原图。</p>\n'
        '</div>\n'
    )


# ----------------------------------------------------------------
# 主流程
# ----------------------------------------------------------------
def process_album(album, out_root: Path, limit=None) -> dict:
    src = Path(album['src'])
    slug = album['slug']
    title = album['title']

    if not src.exists():
        print(f'  跳过（源目录不存在）：{src}')
        return {'slug': slug, 'title': title, 'count': 0, 'size_mb': 0.0}

    files = collect_images(src)
    if limit:
        files = files[:limit]
    print(f'\n=== {title}  [{slug}]  {len(files)} 张 ===')

    # 清空并重建该相册的图片目录（幂等）
    img_dir = out_root / 'images' / 'gallery' / slug
    if img_dir.exists():
        shutil.rmtree(img_dir)
    img_dir.mkdir(parents=True, exist_ok=True)

    names = []
    fail = 0
    for i, f in enumerate(files, 1):
        name = f'{slug}-{i:03d}.jpg'
        try:
            resize_and_save(f, img_dir / name)
            names.append(name)
        except Exception as e:
            fail += 1
            print(f'    失败: {f.name} -> {e}')
        if i % 50 == 0:
            print(f'    ... {i}/{len(files)}')
    print(f'    完成: 成功={len(names)} 失败={fail}')

    # 生成相册页
    page_dir = out_root / 'gallery' / slug
    page_dir.mkdir(parents=True, exist_ok=True)
    write_utf8(page_dir / 'index.md', build_album_page(album, names, page_dir))

    size_mb = round(sum(p.stat().st_size for p in img_dir.iterdir()) / 1024 / 1024, 1)
    return {'slug': slug, 'title': title, 'count': len(names), 'size_mb': size_mb}


def main():
    parser = argparse.ArgumentParser(
        description='批量导入相册：压缩 JPG 并生成相册页面'
    )
    parser.add_argument(
        '--out', default=str(DEFAULT_OUT),
        help=f'输出根目录（默认：{DEFAULT_OUT}）'
    )
    parser.add_argument(
        '--limit', type=int, default=None,
        help='每个相册只处理前 N 张（用于测试）'
    )
    args = parser.parse_args()

    out_root = Path(args.out)
    print(f'输出根目录：{out_root}')

    try:
        import PIL  # noqa: F401
    except ImportError:
        print('错误：未安装 Pillow，请先执行  pip install Pillow', file=sys.stderr)
        sys.exit(1)

    results = [process_album(a, out_root, args.limit) for a in ALBUMS]

    # 重写相册首页（仅当不是 --limit 测试模式时才有意义，但二者都生成）
    gal_root = out_root / 'gallery'
    gal_root.mkdir(parents=True, exist_ok=True)
    write_utf8(gal_root / 'index.md', build_landing_page(results))

    # 汇总
    print('\n========== 汇总 ==========')
    total_count = 0
    total_mb = 0.0
    for r in results:
        print(f"  {r['title']}  [{r['slug']}]  {r['count']} 张  {r['size_mb']} MB")
        total_count += r['count']
        total_mb += r['size_mb']
    print('  ----------------------------')
    print(f'  合计: {total_count} 张  {round(total_mb, 1)} MB')
    print('完成')


if __name__ == '__main__':
    main()
