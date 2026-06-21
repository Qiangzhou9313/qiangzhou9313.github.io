---
title: Hello Hexo
date: 2026-06-20 10:00:00
categories:
  - 教程
tags:
  - Hexo
  - 入门
description: Hexo 基础命令速查：新建文章、本地预览、生成静态文件、部署到 GitHub Pages。
index_img: /img/default-cover.svg
---

这是一篇 Hexo 常用命令速查，方便后续写作时参考。

## 快速开始

### 创建新文章

```bash
hexo new "我的新文章"
```

由于已开启 `post_asset_folder: true`，会自动创建同名资源目录用于存放图片。

### 本地预览

```bash
hexo s
# 或
npm run server
```

默认地址：<http://localhost:4000>

### 生成静态文件

```bash
hexo clean && hexo g
# 或
npm run clean && npm run build
```

### 部署到 GitHub Pages

```bash
hexo d
# 或
npm run deploy
```

## 常用 Front-matter 字段

```yaml
---
title: 文章标题
date: 2026-06-20 10:00:00
categories:
  - 教程
tags:
  - Hexo
description: 一句话简介，会显示在首页卡片和搜索引擎结果中
index_img: /img/default-cover.svg   # 首页卡片封面
banner_img: /img/banner-post.svg    # 文章顶部大图（不写则用主题默认）
---
```

## 图片管理

| 场景 | 推荐做法 |
| --- | --- |
| 文章专属图片 | 放到 `source/_posts/文章名/` 下，用相对路径引用 |
| 全站共用图片 | 放到 `source/images/` 下，用 `/images/文件名` 引用 |
| 一键管理 | 使用 `npm run img add ...` 命令 |

更多用法请查阅 [Hexo 官方文档](https://hexo.io/docs/)。
