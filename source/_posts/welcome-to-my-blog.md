---
title: 欢迎来到我的博客
date: 2026-06-21 10:00:00
categories:
  - 公告
tags:
  - Hexo
  - Fluid
  - 博客
description: 本站已切换为 Fluid 主题，支持卡片流封面、相册、暗黑模式、本地搜索、图片懒加载与放大、代码一键复制。
index_img: /img/default-cover.svg
---

欢迎来到「每日一记」！本博客已切换为 **Fluid** 主题，完成了以下现代化升级：

- **卡片流首页**：每篇文章以卡片网格展示，支持封面图
- **暗色模式**：跟随系统自动切换，也可手动切换
- **图片懒加载**：滚动到视口才加载图片，加快首屏速度
- **图片放大**：文章中的图片点击即可放大查看（基于 FancyBox）
- **本地搜索**：右上角搜索图标，毫秒级全文检索
- **代码一键复制**：所有代码块右上角带复制按钮
- **独立的 [相册](/gallery/) 页面**：图片可放大、可下载

## 在文章中插入图片

### 方式一：文章专属资源目录（推荐）

由于已在 `_config.yml` 中开启 `post_asset_folder: true`，执行：

```bash
hexo new "我的文章"
```

会同时生成 `source/_posts/我的文章.md` 和同名文件夹 `source/_posts/我的文章/`。把图片放进该文件夹后，用相对路径引用：

```markdown
![图片说明](pic.jpg)
```

> 推荐使用本仓库自带的图片管理工具（见下文），一行命令完成放置与引用生成。

### 方式二：全局图片目录

把图片放到 `source/images/` 下，在任意文章中通过绝对路径引用：

```markdown
![图片说明](/images/example.png)
```

## 一键管理图片（npm run img）

本仓库内置了图片管理脚本，写作时非常方便：

```bash
# 把 C 盘的 photo.jpg 放到「我的文章」的资源目录，并打印 Markdown 引用
npm run img add C:\path\to\photo.jpg --post "我的文章"

# 查看所有文章及其图片
npm run img list

# 把图片放到全局相册目录，并自动追加到相册页
npm run img add C:\path\to\photo.jpg --gallery "我的旅行"
```

## 图片放大效果

开启 FancyBox 后，点击文章中的图片即可放大查看。示例（可点击放大）：

![示意图（请替换为真实图片）](/images/gallery/sample-1.svg)

---

更多配置详见 [Fluid 官方文档](https://hexo.fluid-dev.com/docs/)。
