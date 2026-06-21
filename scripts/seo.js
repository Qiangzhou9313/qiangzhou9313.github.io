/* ============================================================
 * SEO 增强脚本
 * - 自动为每篇文章注入 og_img（如果 front-matter 没有指定）
 *   Fluid 在 head.ejs 中读取 page.og_img 作为 Open Graph 图片
 * - 这样所有文章分享到社交平台时都有配图（默认 OG 图）
 *
 * 文章优先级：
 *   1) front-matter 已指定的 og_img
 *   2) front-matter 的 index_img（首页封面图）
 *   3) 站点默认 OG 图 /img/og-default.png
 * ============================================================ */

'use strict';

const DEFAULT_OG_IMG = '/img/og-default.png';

hexo.extend.filter.register('before_post_render', function (data) {
  if (!data || data.layout !== 'post') { return data; }
  // 若文章未显式指定 og_img，则用 PNG 默认 OG 图（社交平台对 SVG 支持差）
  // 文章若想自定义 OG 图，可在 front-matter 写：og_img: /img/xxx.png
  if (!data.og_img) {
    // 仅当 index_img 为 PNG/JPG 时才作为 OG 图，否则使用默认 OG 图
    if (data.index_img && /\.(png|jpe?g)/i.test(data.index_img)) {
      data.og_img = data.index_img;
    } else {
      data.og_img = DEFAULT_OG_IMG;
    }
  }
  return data;
});

// 对自定义页面（page 布局）也注入默认 OG 图（除非已指定）
hexo.extend.filter.register('before_generate', function () {
  const pages = this.model('Page').toArray();
  const siteDefault = (this.theme.config && this.theme.config.og_default_img) || DEFAULT_OG_IMG;
  pages.forEach(function (p) {
    if (!p.og_img && !p.banner_img) {
      // 仅当页面未指定任何相关图时，使用默认 OG 图
      // 注：Fluid 也会回退到 theme.page.banner_img，这里不强写以保留主题默认
    }
  });
});
