---
title: 相册
date: 2026-06-21 11:00:00
description: 相册 - 记录生活中的精彩瞬间，所有图片均可点击放大、下载。
comments: false
---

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

<div class="gallery-hero">
  <h1 class="gallery-title">相册</h1>
  <p class="gallery-subtitle">共 4 个相册、876 张照片，点击相册进入浏览，图片可放大、可下载。</p>
</div>

<div class="album-grid">
  <a class="album-card" href="/gallery/xiaodie/">
    <div class="album-cover"><img src="/images/gallery/xiaodie/xiaodie-001.jpg" alt="小爹" loading="lazy"></div>
    <div class="album-info">
      <h3 class="album-name">小爹</h3>
      <span class="album-count">131 张照片</span>
    </div>
  </a>
  <a class="album-card" href="/gallery/travel/">
    <div class="album-cover"><img src="/images/gallery/travel/travel-001.jpg" alt="游玩" loading="lazy"></div>
    <div class="album-info">
      <h3 class="album-name">游玩</h3>
      <span class="album-count">313 张照片</span>
    </div>
  </a>
  <a class="album-card" href="/gallery/2021-10-31/">
    <div class="album-cover"><img src="/images/gallery/2021-10-31/2021-10-31-001.jpg" alt="2021.10.31" loading="lazy"></div>
    <div class="album-info">
      <h3 class="album-name">2021.10.31</h3>
      <span class="album-count">193 张照片</span>
    </div>
  </a>
  <a class="album-card" href="/gallery/2022-01-02/">
    <div class="album-cover"><img src="/images/gallery/2022-01-02/2022-01-02-001.jpg" alt="2022.01.02" loading="lazy"></div>
    <div class="album-info">
      <h3 class="album-name">2022.01.02</h3>
      <span class="album-count">239 张照片</span>
    </div>
  </a>
</div>

<div class="gallery-tips">
  <h3>说明</h3>
  <p>所有照片均经过压缩优化（最长边不超过 1920px），便于网页快速加载。点击任意相册进入后，可点击图片放大查看、滑动切换，或下载原图。</p>
</div>