# 图片资源目录

本目录用于存放全站共用的图片资源。Hexo 会把这里的文件原样拷贝到 `public/images/` 下，访问路径为 `/images/文件名`。

## 目录结构

```
source/
├── img/                       # 主题级图片（banner / favicon / avatar / loading）
│   ├── banner-home.svg        # 首页大图
│   ├── banner-post.svg        # 文章页大图
│   ├── banner-page.svg        # 其他页面大图
│   ├── default-cover.svg      # 默认文章封面
│   ├── og-default.png         # 默认 OG 图（社交分享）
│   ├── favicon.png
│   ├── avatar.png
│   └── loading.gif            # 懒加载占位图
├── images/                    # 内容级图片
│   └── gallery/               # 相册图片（公开下载）
│       ├── sample-1.svg
│       └── ...
├── gallery/
│   └── index.md               # 相册页面（自动渲染为 /gallery/）
└── _posts/
    └── 我的文章/
        └── pic.jpg            # 文章专属图片
```

## 如何新增图片（推荐方式）

### 方式一：使用图片管理脚本（最快）

```bash
# 放到指定文章的资源目录，自动生成引用代码
npm run img add C:\path\to\photo.jpg --post "我的文章"

# 放到相册并自动追加到相册页
npm run img add C:\path\to\photo.jpg --gallery "我的旅行"

# 列出所有文章及图片
npm run img list
```

### 方式二：手动操作

- **文章专属图片**：放到 `source/_posts/文章名/` 目录，在 Markdown 中用相对路径引用：`![说明](pic.jpg)`
- **全局共用图片**：放到 `source/images/`，用绝对路径引用：`![说明](/images/文件名)`
- **相册图片**：放到 `source/images/gallery/`，并在 `source/gallery/index.md` 中复制一个 `<figure class="gallery-item">` 块，替换图片路径与标题

## 关于 `img/` 与 `images/` 的区别

- `source/img/` 是 **Fluid 主题约定** 的主题资源目录（主题配置中所有 `banner_img`、`favicon` 等都指向 `/img/`）
- `source/images/` 是常规的内容图片目录，可自由使用
