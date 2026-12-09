import { handleFooterTraffic } from './footer-traffic-worker.mjs';

export { FooterTraffic } from './footer-traffic-worker.mjs';

const productsByCategory = new Map([
  ['bảo hiểm xe cơ giới', '/san-pham/bao-hiem-o-to/'],
  ['điều kiện điều khoản tài liệu, quy tắc bảo hiểm xe cơ giới', '/san-pham/bao-hiem-o-to/'],
  ['bảo hiểm tai nạn cá nhân', '/san-pham/bao-hiem-tai-nan/'],
  ['quyền lợi trong pvi care', '/san-pham/bao-hiem-suc-khoe/'],
  ['bảo hiểm tài sản kỹ thuật', '/san-pham/bao-hiem-cong-trinh/'],
]);

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    const legacyPath = url.pathname.replace(/\/$/, '');
    if (legacyPath === '/api/luot-truy-cap') return handleFooterTraffic(request, env);

    let destination;
    if (legacyPath === '/pvi-care') {
      destination = '/san-pham/bao-hiem-suc-khoe/';
    }
    if (legacyPath === '/news' || legacyPath === '/news/category.html') {
      const category = url.searchParams.get('category')?.normalize('NFC').trim().toLocaleLowerCase('vi');
      destination = productsByCategory.get(category) ?? '/tin-tuc/';
    }
    return destination
      ? Response.redirect(new URL(destination, url.origin), 301)
      : env.ASSETS.fetch(request);
  },
};
