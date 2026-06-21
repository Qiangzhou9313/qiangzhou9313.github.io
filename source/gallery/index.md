---
title: 相册
date: 2026-06-21 11:00:00
description: 相册 - 记录生活中的精彩瞬间，所有图片均可点击放大、下载。
comments: false
---

<div class="gallery-hero">
  <h1 class="gallery-title">相册</h1>
  <p class="gallery-subtitle">记录生活中的精彩瞬间，点击图片可放大查看，点击下载按钮可保存原图。</p>
</div>

<!--
  相册数据：每张图片由一个 .gallery-item 构成
  - .gallery-image 包裹图片，data-src 用于 FancyBox 放大
  - .gallery-actions 包含下载按钮，href 指向原图，download 属性触发下载
  你只需要复制一个 .gallery-item，替换图片路径、标题、说明即可新增图片
-->
<div class="gallery-grid" id="galleryGrid">

  <figure class="gallery-item">
    <a class="gallery-image" href="/images/gallery/sample-1.svg" data-caption="黄昏城市 - 示例图 1">
      <img src="/images/gallery/sample-1.svg" alt="黄昏城市" loading="lazy">
      <span class="gallery-zoom-hint"><i class="iconfont icon-search"></i></span>
    </a>
    <figcaption class="gallery-meta">
      <span class="gallery-name">黄昏城市</span>
      <a class="gallery-download" href="/images/gallery/sample-1.svg" download="sample-1.svg">
        <i class="iconfont icon-download"></i> 下载
      </a>
    </figcaption>
  </figure>

  <figure class="gallery-item">
    <a class="gallery-image" href="/images/gallery/sample-2.svg" data-caption="极简几何 - 示例图 2">
      <img src="/images/gallery/sample-2.svg" alt="极简几何" loading="lazy">
      <span class="gallery-zoom-hint"><i class="iconfont icon-search"></i></span>
    </a>
    <figcaption class="gallery-meta">
      <span class="gallery-name">极简几何</span>
      <a class="gallery-download" href="/images/gallery/sample-2.svg" download="sample-2.svg">
        <i class="iconfont icon-download"></i> 下载
      </a>
    </figcaption>
  </figure>

  <figure class="gallery-item">
    <a class="gallery-image" href="/images/gallery/sample-3.svg" data-caption="海洋蓝调 - 示例图 3">
      <img src="/images/gallery/sample-3.svg" alt="海洋蓝调" loading="lazy">
      <span class="gallery-zoom-hint"><i class="iconfont icon-search"></i></span>
    </a>
    <figcaption class="gallery-meta">
      <span class="gallery-name">海洋蓝调</span>
      <a class="gallery-download" href="/images/gallery/sample-3.svg" download="sample-3.svg">
        <i class="iconfont icon-download"></i> 下载
      </a>
    </figcaption>
  </figure>

  <figure class="gallery-item">
    <a class="gallery-image" href="/images/gallery/sample-4.svg" data-caption="森林清晨 - 示例图 4">
      <img src="/images/gallery/sample-4.svg" alt="森林清晨" loading="lazy">
      <span class="gallery-zoom-hint"><i class="iconfont icon-search"></i></span>
    </a>
    <figcaption class="gallery-meta">
      <span class="gallery-name">森林清晨</span>
      <a class="gallery-download" href="/images/gallery/sample-4.svg" download="sample-4.svg">
        <i class="iconfont icon-download"></i> 下载
      </a>
    </figcaption>
  </figure>

  <figure class="gallery-item">
    <a class="gallery-image" href="/images/gallery/sample-5.svg" data-caption="暖阳田园 - 示例图 5">
      <img src="/images/gallery/sample-5.svg" alt="暖阳田园" loading="lazy">
      <span class="gallery-zoom-hint"><i class="iconfont icon-search"></i></span>
    </a>
    <figcaption class="gallery-meta">
      <span class="gallery-name">暖阳田园</span>
      <a class="gallery-download" href="/images/gallery/sample-5.svg" download="sample-5.svg">
        <i class="iconfont icon-download"></i> 下载
      </a>
    </figcaption>
  </figure>

  <figure class="gallery-item">
    <a class="gallery-image" href="/images/gallery/sample-6.svg" data-caption="夜空星辰 - 示例图 6">
      <img src="/images/gallery/sample-6.svg" alt="夜空星辰" loading="lazy">
      <span class="gallery-zoom-hint"><i class="iconfont icon-search"></i></span>
    </a>
    <figcaption class="gallery-meta">
      <span class="gallery-name">夜空星辰</span>
      <a class="gallery-download" href="/images/gallery/sample-6.svg" download="sample-6.svg">
        <i class="iconfont icon-download"></i> 下载
      </a>
    </figcaption>
  </figure>

</div>

<div class="gallery-tips">
  <h3>如何新增图片？</h3>
  <ol>
    <li>把图片放到 <code>source/images/gallery/</code> 目录（推荐使用 JPG/WebP 格式）。</li>
    <li>编辑 <code>source/gallery/index.md</code>，复制一个 <code>&lt;figure class="gallery-item"&gt;</code> 块，替换图片路径、标题、下载文件名。</li>
    <li>执行 <code>npm run build</code> 或 <code>hexo s</code> 预览。</li>
  </ol>
  <p>提示：也可以使用本仓库自带的图片管理工具，<strong>一行命令</strong>完成图片放置与 Markdown 引用生成：</p>
  <pre><code>npm run img add C:\path\to\photo.jpg --post "我的文章"
npm run img list</code></pre>
</div>

<!-- LightGallery 2.x 资源（仅本页加载，来自 jsDelivr CDN，国内可访问） -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/css/lightgallery.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/css/lg-zoom.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/css/lg-thumbnail.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/css/lg-rotate.min.css">

<script src="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/lightgallery.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/plugins/zoom/lg-zoom.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/plugins/fullscreen/lg-fullscreen.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/plugins/thumbnail/lg-thumbnail.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/plugins/rotate/lg-rotate.min.js"></script>

