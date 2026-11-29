import fs from 'node:fs';
import { esc, page, SITE } from './chrome.mjs';
import { localBreadcrumb, localJsonLd, localPageSchema } from './local-market-schema.mjs';
import { renderLocalProduct } from './local-product-preview.mjs';
import { localProductArticles } from './data/local-product-articles.mjs';
import { formatVnd, tndsVehicleClasses } from './data/tnds.mjs';
import { GOOGLE_RATING } from './data/google-rating.mjs';
import { localityForPath } from './locality-footer.mjs';

const readData = name => JSON.parse(fs.readFileSync(new URL('./data/' + name + '.json', import.meta.url), 'utf8'));
const wards = readData('tphcm-moi-wards');
const offices = readData('don-vi-thanh-vien-pvi');
const covers = readData('tphcm-moi-approved-covers');
const productPhotoAlts = readData('tphcm-moi-product-photos');
const localNotes = readData('tphcm-moi-local-notes');
if (wards.some(ward => !localNotes[ward.slug])) throw Error('Thiếu nội dung theo địa bàn');
const candidates = process.argv.includes('--review-covers')
  ? JSON.parse(fs.readFileSync(new URL('../../output/tphcm-moi-anh-that/real-sources.json', import.meta.url), 'utf8'))
  : {};
const root = '/tphcmmoi/';
const label = 'TP. Hồ Chí Minh mới';
const baseTrail = [['Trang chủ', '/'], [label, root]];
const publish = process.argv.includes('--publish');
const publishedTnds = new Set(['phuongsaigon']);
if (publish && Object.keys(candidates).length) throw Error('Bản xuất bản không nhận ảnh đang chờ duyệt');
if (publish && !Object.keys(covers).length) throw Error('Chưa có ảnh được duyệt');
const marker = '<meta data-internal-links-only name="ward-preview" content="' + !publish + '">';
const preview = '<meta name="robots" content="noindex,follow">' + marker;
const css = '<link rel="stylesheet" href="/binhduong/landing.css">';
const claims = '<a href="tel:1900545458">1900 54 54 58</a>';
const consult = '<a class="bd-button" href="tel:0938072236">Liên hệ tư vấn ngay</a>';
const tn = localProductArticles.thudaumot.tndsoto;
const productGroups = [
  ['xe', '🚘', 'Bảo hiểm xe ô tô', [
    ['tndsoto','Bảo hiểm TNDS ô tô bắt buộc', 'tndsoto/', 'Tra phí theo loại xe, số chỗ hoặc tải trọng và mục đích sử dụng.', '/san-pham/bao-hiem-bat-buoc/#tinh-phi', 'Tra phí TNDS'],
    ['vatchatxe','Bảo hiểm vật chất xe ô tô', '/san-pham/bao-hiem-vat-chat-xe/', 'Xem quyền lợi thân vỏ, điều khoản bổ sung và mức khấu trừ.'],
  ]],
  ['tai-san', '🏭', 'Bảo hiểm nhà xưởng, công trình và hàng hóa', [
    ['chayno','Bảo hiểm cháy nổ bắt buộc', '/san-pham/chay-no-bat-buoc/', 'Đối chiếu công năng, quy mô cơ sở và giá trị tài sản.', '/san-pham/chay-no-bat-buoc/#tra-cuu', 'Tra phí cháy nổ'],
    ['taisannhaxuong','Bảo hiểm tài sản nhà xưởng', '/san-pham/chay-no-bat-buoc/', 'Lập danh mục nhà xưởng, máy móc và hàng tồn kho trước khi báo phí.', '#nhan-bao-phi', 'Nhận báo phí tài sản'],
    ['congtrinh','Bảo hiểm công trình và lắp đặt', '/san-pham/bao-hiem-cong-trinh/', 'Chuẩn bị dự toán, tiến độ thi công, lịch chạy thử và bàn giao.'],
    ['hanghoa','Bảo hiểm hàng hóa xuất nhập khẩu', '/san-pham/hang-hoa-xuat-nhap-khau/', 'Khai giá trị lô hàng, hành trình, cách đóng gói và các điểm chuyển tải.'],
    ['trachnhiem','Bảo hiểm trách nhiệm', '/san-pham/bao-hiem-trach-nhiem/', 'Xem các phương án bảo hiểm trách nhiệm công cộng, trách nhiệm sản phẩm và trách nhiệm nghề nghiệp. Phạm vi và hạn mức theo hợp đồng.'],
  ]],
  ['con-nguoi', '🛡️', 'Bảo hiểm người lao động, sức khỏe và du lịch', [
    ['nguoilaodong','Bảo hiểm người lao động thi công', '/san-pham/bao-hiem-bat-buoc/#cong-truong', 'Lập danh sách người lao động theo địa điểm và thời gian thi công.'],
    ['tainan','Bảo hiểm tai nạn 24/24', '/san-pham/bao-hiem-tai-nan/', 'Xem quyền lợi theo nhóm công việc, số người và thời hạn.'],
    ['suckhoe','Bảo hiểm sức khỏe', '/san-pham/bao-hiem-suc-khoe/', 'Đối chiếu nội trú, ngoại trú và bảo lãnh viện phí.'],
    ['dulich','Bảo hiểm du lịch quốc tế', '/san-pham/bao-hiem-du-lich/', 'Kiểm tra quyền lợi theo điểm đến và thời gian chuyến đi.'],
  ]],
];
const groups = [
  ['tphcm-cu', 'Khu vực TP. Hồ Chí Minh trước sắp xếp', wards.slice(0, 78)],
  ['binh-duong-cu', 'Khu vực Bình Dương trước sắp xếp', wards.slice(78, 101)],
  ['vung-tau-cu', 'Khu vực Bà Rịa – Vũng Tàu trước sắp xếp', wards.slice(101)],
];
const fees = tndsVehicleClasses.find(group => group.id === 'passenger').usages.find(group => group.id === 'private').rows.slice(0, 2);
const feesBox = '<div class="bd-fees"><div><h3>Phí TNDS ô tô không kinh doanh vận tải</h3><p>Mức phí một năm, chưa gồm VAT.</p></div><dl>' +
  fees.map(row => '<div><dt>' + esc(row.label) + '</dt><dd>' + formatVnd(row.baseFee) + '</dd></div>').join('') +
  '</dl><p class="bd-source">Nguồn biểu phí: Phụ lục I Nghị định 67/2023/NĐ-CP, đối chiếu Văn bản hợp nhất 64/2026/VBHN-NĐ-BTC.</p></div>';
const p = value => '<p>' + esc(value) + '</p>';
const ratingText = new Intl.NumberFormat('vi-VN').format(GOOGLE_RATING.rating) + '/5 từ ' +
  GOOGLE_RATING.count + ' lượt trên Google, đối chiếu ngày ' + GOOGLE_RATING.checked + '.';
const reviewBlock = '<p data-rating-link-only><strong>Đánh giá PVI Thành Đô</strong> · ' +
  esc(ratingText) + '</p><div class="bd-actions"><a class="bd-button bd-secondary" href="/danh-gia/">Xem đánh giá khách hàng</a></div>';
const jump = (links, name) => '<nav class="bd-jumps" aria-label="' + esc(name) + '">' + links.map(([id,text]) => '<a href="#' + id + '">' + esc(text) + '</a>').join('') + '</nav>';
const section = (id, title, body, classes = 'bd-guide') => '<section class="bd-section ' + classes + '" aria-labelledby="' + id + '"><h2 id="' + id + '">' + esc(title) + '</h2>' + body + '</section>';
const faq = entries => entries.map(({question,answer}) => '<details><summary>' + esc(question) + '</summary>' + p(answer) + '</details>').join('');
const phone = value => 'tel:' + value.replace(/\D/g, '');
const breadcrumbs = (ward, path) => [...baseTrail, [ward, path]];
const wardPath = ward => '/' + ward.slug + '/';
function approvedCover(slug) {
  const item = covers[slug];
  if (!item) return null;
  if (item.approved !== true || !item.source || !item.license || !item.creator || !item.alt || !item.caption || !/^ward-[a-z0-9-]+$/.test(item.stem)) {
    throw Error('Hồ sơ ảnh thiếu xác nhận hoặc dữ liệu: ' + slug);
  }
  return item;
}
function write(path, html) {
  const dir = 'dist' + path;
  const target = dir + 'index.html';
  if (fs.existsSync(target) && !fs.readFileSync(target,'utf8').includes('name="ward-preview"')) throw Error('URL đã tồn tại: ' + path);
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(target,html);
}
// Đối chiếu địa chỉ theo danh bạ Tổng Công ty Bảo hiểm PVI.
const registeredOffices = {
  phuongsaigon: [['Gia Định', 'gia-dinh'], ['Digital', 'digital'], ['Phía Nam', 'phia-nam']],
  phuongtandinh: [['TP. Hồ Chí Minh', 'tp-ho-chi-minh'], ['Đồng Khởi', 'dong-khoi']],
  phuongbanco: [['Thống Nhất', 'thong-nhat']],
  phuongxomchieu: [['Nam Sài Gòn', 'nam-sai-gon']],
  phuongthanhmytay: [['Thành Đô', 'thanh-do']],
  phuongtansonhoa: [['Bến Thành', 'ben-thanh']],
  phuongphuoclong: [['Thủ Đức', 'thu-duc']],
  phuongthudaumot: [['Đông Sài Gòn', 'dong-sai-gon']],
  phuongvungtau: [['Vũng Tàu', 'vung-tau']],
};
const southernCustomerOffice = {
  key: 'cham-soc-khach-hang-phia-nam',
  name: 'Văn phòng đại diện Chăm sóc khách hàng phía Nam của Bảo hiểm PVI',
  address: 'Lầu 12, Tòa nhà Halo Building Premium, 36 Bùi Thị Xuân, Phường Bến Thành, Thành phố Hồ Chí Minh',
  phone: '028 6290 9118',
  purpose: 'cham-soc',
  schemaType: 'Organization',
};
function directoryOffice([name, key]) {
  const office = offices.find(item => item.name === 'Bảo hiểm PVI ' + name);
  if (!office?.address) throw Error('Thiếu dữ liệu văn phòng: ' + name);
  return { ...office, key, phone: /^\d[\d. ]+$/.test(office.phone) ? office.phone : '' };
}
function officesFor(ward) {
  const records = registeredOffices[ward.slug];
  if (records) {
    return records.map(record => {
      const office = directoryOffice(record);
      if (!office.address.toLocaleLowerCase('vi').includes(', phường ' + ward.name.toLocaleLowerCase('vi') + ',')) {
        throw Error('Địa chỉ văn phòng lệch phường: ' + office.name);
      }
      return { ...office, inWard: true };
    });
  }
  if (ward.slug === 'phuongbenthanh') return [{ ...southernCustomerOffice, inWard: true }];
  if (ward.slug === 'phuongankhanh') {
    const localPoint = localityForPath('/tin-tuc/mua-bao-hiem-pvi-thu-duc/');
    return [{
      key: 'diem-tu-van-an-khanh', name: 'Điểm tư vấn và tiếp nhận hồ sơ PVI Thành Đô tại An Khánh',
      address: localPoint.unit.address, phone: '0938 072 236', inWard: true, purpose: 'tu-van', schemaType: 'LocalBusiness',
    }];
  }
  const record = ward.number >= 102 ? ['Vũng Tàu','vung-tau']
    : ward.number >= 79 ? ['Đông Sài Gòn','dong-sai-gon']
    : ward.number >= 67 ? ['Thủ Đức','thu-duc']
    : ['Thành Đô','thanh-do'];
  return [{ ...directoryOffice(record), inWard: false }];
}
function officeDetails(office) {
  const telephone = office.phone ? '<p><a class="bd-link" href="' + phone(office.phone) + '">Điện thoại ' +
    esc(office.phone) + '</a></p>' : '';
  return '<p><strong>' + esc(office.name) + '</strong></p><address>' + esc(office.address) + '</address>' + telephone;
}
const productPhotoSizes = '(max-width:620px) calc(100vw - 40px), (max-width:1248px) 48vw, 588px';
const productPhotos = new Map();
for (const [, , , products] of productGroups) {
  for (const [key] of products) {
    const alt = productPhotoAlts[key];
    if (!alt || productPhotos.has(key)) throw Error('Dữ liệu ảnh sản phẩm không hợp lệ: ' + key);
    const stem = '/assets/ward-product-' + key;
    for (const suffix of ['', '-480', '-800']) {
      if (!fs.existsSync('dist' + stem + suffix + '.webp')) throw Error('Thiếu ảnh sản phẩm: ' + key + suffix);
    }
    productPhotos.set(key,
      '<div class="bd-product-photo ward-product-photo"><img src="' + stem + '-800.webp" srcset="' +
      stem + '-480.webp 480w, ' + stem + '-800.webp 800w, ' + stem + '.webp 1200w" sizes="' +
      productPhotoSizes + '" width="1200" height="630" alt="' + esc('Ảnh minh họa. ' + alt) +
      '" loading="lazy" decoding="async"></div>');
  }
}
function productCards(path, ward, hasTndsDetail) {
  return productGroups.map(([id,icon,name,products]) =>
    '<section class="bd-group" aria-labelledby="' + id + '"><h2 id="' + id + '"><span aria-hidden="true">' + icon + '</span> ' + esc(name) +
    '</h2>' + (id === 'xe' ? feesBox : '') + '<ul>' + products.map(([key,title,href,summary,actionUrl,action]) => {
      const detail = href.startsWith('/') ? href : hasTndsDetail ? path + href : '/san-pham/bao-hiem-bat-buoc/';
      const text = title + ' tại ' + ward;
      return '<li class="bd-product">' + productPhotos.get(key) + '<div class="bd-product-copy"><h3><a class="bd-product-title" href="' + detail + '">' + esc(text) +
        '</a></h3>' + p(summary) + '<div class="bd-product-links"><a class="bd-product-primary" href="' + (actionUrl || '#nhan-bao-phi') +
        '">' + esc(action || 'Nhận tư vấn') + '</a><a class="bd-product-detail" href="' + detail + '" aria-label="Xem chi tiết ' + esc(text) +
        '">Xem chi tiết</a></div></div></li>';
    }).join('') + '</ul></section>'
  ).join('');
}
function coverHtml(cover) {
  if (!cover) return '';
  const path = '/assets/' + cover.stem;
  for (const suffix of ['', '-480', '-800']) {
    if (!fs.existsSync('dist' + path + suffix + '.webp')) throw Error('Thiếu tệp ảnh: ' + cover.stem + suffix);
  }
  return '<figure class="bd-hero-photo"><img src="' + path + '.webp" srcset="' + path + '-480.webp 480w, ' + path +
    '-800.webp 800w, ' + path + '.webp 1200w" sizes="(max-width:800px) 92vw, 550px" width="1200" height="630" class="ward-hero-cover" alt="' +
    esc(cover.alt) + '" fetchpriority="high" decoding="async"><figcaption>' + esc(cover.caption) + '</figcaption></figure>';
}

if (wards.length !== 112 || new Set(wards.map(ward => ward.slug)).size !== 112 ||
    wards.some((ward, i) => ward.number !== i + 1 || !/^phuong[a-z0-9]+$/.test(ward.slug))) throw Error('Danh sách phường sai');

const catalog = '<div class="bd"><div class="bd-wrap bd-body bd-catalog">' + localBreadcrumb(baseTrail) +
  '<h1>' + label + '</h1><p class="bd-summary">Danh sách 112 phường hình thành qua sắp xếp theo Nghị quyết 1685/NQ-UBTVQH15, chính thức hoạt động từ ngày 01/07/2025.</p>' +
  jump(groups.map(([id,name]) => [id,name]), 'Chọn khu vực') +
  groups.map(([id,name,items]) => section(id, name,
    '<ul class="bd-industrial-list">' + items.map(ward => {
      const name = 'Phường ' + esc(ward.name);
      const ready = approvedCover(ward.slug);
      if (publish && !ready) return '<li>' + name + ' <small>· Đang cập nhật</small></li>';
      return '<li><a class="bd-button bd-secondary" data-ward-link href="' + wardPath(ward) + '">' + name + '</a>' +
        (ready ? '' : ' <small>Nháp · Chờ ảnh</small>') + '</li>';
    }).join('') + '</ul>', 'bd-industrial')).join('') +
  '<p class="bd-source">Nguồn danh sách: Điều 1, khoản 1–112, Nghị quyết 1685/NQ-UBTVQH15.</p></div></div>';
const directorySchema = localJsonLd({
  '@type':'CollectionPage', '@id':SITE+root+'#webpage', url:SITE+root, name:label,
  breadcrumb:{'@type':'BreadcrumbList',itemListElement:baseTrail.map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:SITE+path}))},
  mainEntity:{'@type':'ItemList',numberOfItems:112,itemListElement:wards.map(ward=>({
    '@type':'ListItem',position:ward.number,name:'Phường '+ward.name,
    ...(!publish || approvedCover(ward.slug) ? {url:SITE+wardPath(ward)} : {}),
  }))},
});
write(root,page({path:root,title:label+' | 112 phường sau sắp xếp',description:'Danh sách 112 phường mới của TP. Hồ Chí Minh theo Nghị quyết 1685, kèm hướng dẫn bảo hiểm PVI theo địa bàn.',image:null,head:(publish ? marker : preview)+directorySchema,extraCss:css,main:catalog}));

for (const ward of wards) {
  const name = 'phường ' + ward.name;
  const path = wardPath(ward);
  const title = 'Mua bảo hiểm PVI tại ' + name;
  const trail = breadcrumbs('Phường '+ward.name, path);
  const [office, ...otherOffices] = officesFor(ward);
  const officeLabel = office.purpose === 'cham-soc' ? 'Văn phòng chăm sóc khách hàng trong phường'
    : office.purpose === 'tu-van' ? 'Điểm tư vấn trong phường'
    : office.inWard ? 'Văn phòng PVI trong phường' : 'Văn phòng PVI tham khảo ở phường khác';
  const officeContext = office.purpose === 'cham-soc'
    ? 'Đây là đầu mối chăm sóc khách hàng. Để hỏi nơi mua hoặc nộp hồ sơ, hãy gọi trước.'
    : office.inWard ? 'Địa chỉ này nằm trong ' + name + '. Nên gọi trước khi đến.'
    : 'Chưa xác minh được văn phòng PVI ngay trong ' + name + '. Bạn có thể gọi để hỏi điểm tiếp nhận phù hợp.';
  const approved = approvedCover(ward.slug);
  if (publish && !approved) continue;
  const cover = approved || candidates[ward.slug];
  const membership = ward.number === 1
    ? 'Phường Sài Gòn được thành lập từ toàn bộ phường Bến Nghé và một phần địa bàn của mỗi phường Đa Kao, Nguyễn Thái Bình, theo khoản 1 Điều 1 Nghị quyết 1685/NQ-UBTVQH15.'
    : 'Phường ' + ward.name + ' được hình thành từ ' + ward.composition + ' theo khoản ' + ward.number + ' Điều 1 Nghị quyết 1685/NQ-UBTVQH15.';
  const desc = 'Chọn bảo hiểm PVI tại ' + name + ', tra phí TNDS ô tô và cháy nổ, xem các bước mua và đầu mối hỗ trợ tại TP.HCM.';
  const lead = 'Cá nhân và doanh nghiệp tại ' + name + ' có thể tra phí cho xe, kiểm tra bảo hiểm cho tài sản hoặc hỏi quyền lợi bảo hiểm con người trước khi mua.';
  const questions = [
    {question:'Giấy đăng ký xe còn ghi tên phường cũ thì khai thế nào?',answer:'Gửi thông tin đúng như giấy đăng ký để đối chiếu. Nếu địa chỉ hiện tại là '+name+', báo rõ địa chỉ đang dùng khi kiểm tra hồ sơ cấp đơn.'},
    {question:'Mua bảo hiểm PVI tại '+name+' liên hệ ở đâu?',answer:'Gọi 0938 072 236 để được tư vấn. ' + officeContext + ' ' + officeLabel + ' là ' + office.name + ', tại ' + office.address + '.'},
    {question:'Cần thông tin gì để nhận báo phí?',answer:'Nêu sản phẩm, địa chỉ đối tượng bảo hiểm và ngày cần hiệu lực. Với ô tô, chuẩn bị số chỗ hoặc tải trọng và mục đích sử dụng. Với cơ sở kinh doanh, gửi công năng và danh mục tài sản.'},
  ];
  const officeInfo = p(officeContext) + [office, ...otherOffices].map(officeDetails).join('') +
    (office.purpose === 'tu-van'
      ? '<p><a class="bd-link" href="/tin-tuc/mua-bao-hiem-pvi-thu-duc/#an-khanh">Xem ảnh nhận biết điểm tư vấn tại An Khánh</a></p>'
      : p('Nguồn đối chiếu: Danh bạ mạng lưới Bảo hiểm PVI.'));
  const coverState = approved ? '' : '<p class="bd-source" data-draft-status>' +
    (cover ? 'Bản nháp · Ảnh chụp thật đang chờ duyệt' : 'Bản nháp · Chờ ảnh thật được duyệt') + '</p>';
  const head = (publish ? marker : preview) + (approved ? '' : '<meta name="local-cover-status" content="pending">');
  const imageHead = cover ? '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">' +
    '<meta property="og:image:alt" content="' + esc(cover.alt) + '"><meta name="twitter:image" content="' + SITE + '/assets/' + cover.stem + '.webp">' : '';
  const area = {name:'Phường '+ward.name+', Thành phố Hồ Chí Minh',path};
  const common = {
    bodyClass:'fire bd-page ward-preview-page',
    extraCss:css+'<link rel="stylesheet" href="/binhduong/ward-preview.css">',
    localFooter:{name:'Phường '+ward.name,unit:office,addressPage:path+'#dia-chi-pvi'},
  };
  const hero = '<div class="bd"><section class="bd-hero"><div class="bd-wrap' + (cover ? ' bd-hero-grid' : '') + '"><div class="bd-intro">' +
    localBreadcrumb(trail) + '<h1>' + esc(title) + '</h1>' + p(lead) +
    '<p><a class="bd-link" href="#danh-gia-khach-hang"><span aria-hidden="true">★</span> Đánh giá PVI Thành Đô</a></p>' + coverState +
    '<div class="bd-actions"><a class="bd-button" href="#san-pham">Xem sản phẩm bảo hiểm</a><a class="bd-button bd-secondary" href="#nhan-bao-phi">Nhận báo phí</a></div>' +
    '<p class="bd-location"><strong>' + esc(officeLabel) + '</strong><br>' + esc(office.name) + '<br>' + esc(office.address) + '</p></div>' +
    coverHtml(cover) + '</div></section>';
  const main = hero + '<div class="bd-wrap bd-body">' + jump([['bieu-phi','Biểu phí'],['san-pham','Sản phẩm'],['cach-mua','Cách mua'],['dai-ly','Kiểm tra đại lý'],
    ['nhan-bao-phi','Nhận báo phí'],['su-co','Báo tổn thất'],['danh-gia-khach-hang','Đánh giá khách hàng'],['cau-hoi','Câu hỏi thường gặp'],['dia-chi-pvi','Địa chỉ PVI']], 'Nội dung trang') +
    section('bieu-phi','Biểu phí bảo hiểm PVI tại '+name,
      '<div class="bd-local-intro" data-ward-membership>' + p(membership) + p(localNotes[ward.slug]) +
      p('Chính quyền phường mới chính thức hoạt động từ ngày 01/07/2025. Khi hỏi báo phí, ghi tên phường hiện tại và giữ địa chỉ trên giấy tờ để chuyên viên đối chiếu.') +
      p('Chọn sản phẩm bên dưới để tra phí hoặc nhận báo phí theo hồ sơ. Với bảo hiểm trách nhiệm, nêu hoạt động kinh doanh, địa điểm và hạn mức cần xem xét.') + '</div>') +
    section('san-pham','Danh mục sản phẩm tại '+name,jump(productGroups.map(([id,,group])=>[id,group]),'Nhóm sản phẩm'),'') +
    productCards(path,name,!publish || publishedTnds.has(ward.slug)) +
    section('cach-mua','Ba bước mua bảo hiểm tại '+name,'<ol><li>Chọn sản phẩm, khai đối tượng cần bảo hiểm và ngày muốn bắt đầu.</li><li>Soát phí, phạm vi, loại trừ và mức khấu trừ nếu có.</li><li>Đối chiếu đơn vị cấp và thông tin trên chứng từ trước khi thanh toán. Lưu giấy chứng nhận sau khi phát hành.</li></ol>') +
    section('dai-ly','Kiểm tra đại lý bảo hiểm',p('Xác nhận người tư vấn được phân phối sản phẩm PVI bạn định mua. Soát đơn vị cấp, phạm vi và thông tin thanh toán trên báo phí trước khi chuyển tiền.')) +
    '<section class="bd-section bd-quote" aria-labelledby="nhan-bao-phi"><div><h2 id="nhan-bao-phi">Nhận báo phí và tư vấn</h2>' + p(questions[2].answer) + '</div><div class="bd-actions bd-quote-actions">' + consult + '</div></section>' +
    section('su-co','Báo tổn thất khi có sự cố','<p>Ưu tiên an toàn, báo cơ quan chức năng hoặc cấp cứu khi cần. Sau đó gọi PVI ' + claims +
      ' để được hướng dẫn giám định. Giữ ảnh hiện trường, hồ sơ và chứng từ liên quan nếu có thể làm an toàn.</p>') +
    section('danh-gia-khach-hang','Đánh giá khách hàng',reviewBlock) +
    section('cau-hoi','Câu hỏi thường gặp',faq(questions),'bd-guide bd-faq') +
    '<section class="bd-section bd-guide" aria-labelledby="dia-chi-pvi"><div class="bd-office"><div><h2 id="dia-chi-pvi">Địa chỉ PVI phục vụ ' +
    esc(name) + '</h2>' + officeInfo + '</div></div></section>' +
    section('dia-ban-phuong','Địa bàn '+name,'<p><a class="bd-link" href="#bieu-phi">Xem thông tin sắp xếp '+esc(name)+'</a></p><p><a class="bd-link" href="'+root+'">Xem đủ 112 phường TP. Hồ Chí Minh mới</a></p>','bd-industrial') + '</div></div>';
  write(path,page({...common,path,title,description:desc,image:cover ? '/assets/'+cover.stem+'.webp' : null,main,
    head:head+imageHead+localPageSchema({path,title,description:desc,trail,area,office,photo:cover,questions})}));
  if (publish && !publishedTnds.has(ward.slug)) continue;
  const [,productName,,productSummary] = productGroups[0][3][0];
  const product = ['tndsoto',productName,productSummary,'/san-pham/bao-hiem-bat-buoc/'];
  const article = {
    ...tn, lead:'Chủ xe tại '+name+' có thể tra phí TNDS theo loại xe, số chỗ hoặc tải trọng và mục đích sử dụng.',
    scope:[tn.scope[0],membership,localNotes[ward.slug]],
    questions:[tn.questions[0],[questions[0].question,questions[0].answer],tn.questions[2]],
    sources:[...tn.sources,'Nghị quyết 1685/NQ-UBTVQH15, khoản '+ward.number+' Điều 1.'],
  };
  write(path+'tndsoto/',renderLocalProduct({
    article, product, profile:{name}, route:path, catalog:path+'#san-pham', common, officeInfo, area, office,
    trail, preview:publish ? marker : preview,
    photo:{stem:'ward-product-tndsoto',alt:productPhotoAlts.tndsoto,caption:'Ảnh minh họa bảo hiểm TNDS ô tô · PVIHCM'},
    related:[['Bảo hiểm vật chất xe ô tô tại '+name,'/san-pham/bao-hiem-vat-chat-xe/']],
  }));
}
console.log(publish ? 'Xuất danh sách và '+Object.keys(covers).length+' trang phường đã duyệt.' :
  'Bản xem trước: 1 danh sách, 112 trang phường, 112 trang TNDS.');
