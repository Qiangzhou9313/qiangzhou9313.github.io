/* ============================================================
   相册页脚本 (gallery) - 基于 LightGallery 2.x
   - 滑动切换、缩放、全屏、缩略图导航、旋转、内置下载
   - 保留页面上的 .gallery-download 作为「显式快速下载」入口
   ============================================================ */
(function () {
  'use strict';

  function initGallery() {
    // 等待 LightGallery 主库与各插件就绪
    if (typeof window.lightGallery !== 'function') {
      return setTimeout(initGallery, 200);
    }
    var required = ['lgZoom', 'lgFullscreen', 'lgThumbnail', 'lgRotate'];
    for (var i = 0; i < required.length; i++) {
      if (typeof window[required[i]] === 'undefined') {
        return setTimeout(initGallery, 200);
      }
    }

    var container = document.getElementById('galleryGrid');
    if (!container || container.getAttribute('data-lg-init')) { return; }
    container.setAttribute('data-lg-init', '1');

    try {
      window.lightGallery(container, {
        selector: '.gallery-image',
        plugins: [
          window.lgZoom,
          window.lgFullscreen,
          window.lgThumbnail,
          window.lgRotate
        ],
        speed: 500,
        // 内置下载按钮（全屏查看时显示）
        download: true,
        // 缩略图导航条
        thumbnail: true,
        showThumbByDefault: true,
        // 移动端关闭从原点缩放，避免与卡片 hover 动画冲突
        zoomFromOrigin: false,
        // 启用鼠标拖拽（桌面端）
        mousewheel: true,
        // 哈希路由关闭（避免 URL 频繁变化）
        hash: false,
        // 循环播放
        loop: true,
        // 字幕：优先用 data-caption，回退到 alt
        getCaptionFromTitleOrMedia: true,
        // 移动端双指缩放
        mobileSettings: {
          showCloseIcon: true,
          download: true
        }
      });
    } catch (err) {
      // 降级：LightGallery 初始化失败时，回退到原生锚点（点击新窗口打开大图）
      if (window.console && console.warn) {
        console.warn('LightGallery init failed, fallback to native link:', err);
      }
    }

    // 页面上的「显式下载」按钮：阻止冒泡，避免触发放大
    document.querySelectorAll('.gallery-download').forEach(function (el) {
      el.addEventListener('click', function (e) { e.stopPropagation(); });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGallery);
  } else {
    initGallery();
  }
})();
