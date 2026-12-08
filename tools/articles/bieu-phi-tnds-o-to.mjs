import { t, esc } from '../chrome.mjs';
import { feeWithVat, tndsVehicleClasses } from '../data/tnds.mjs';

export const feeGuidePath = '/baohiemoto/phibaohiemdansuchitiet/';
const asset = 'bao-hiem-tnds-o-to/bieu-phi';
const cover = asset + '-bia';
export const crumbs = [['Bảo hiểm ô tô PVI', '/san-pham/bao-hiem-o-to/']];
export const post = {
  slug: 'phi-bao-hiem-dan-su-o-to-chi-tiet', path: feeGuidePath,
  date: '2026-12-08', dateText: '08/12/2026',
  schemaType: 'Article', cat: 'Kiến thức · Bảo hiểm ô tô',
  title: 'Biểu phí bảo hiểm TNDS ô tô theo loại xe',
  lead: 'Phí bảo hiểm TNDS bắt buộc một năm theo biểu là 480.700 đồng cho xe gia đình 5 chỗ, 1.826.000 đồng cho xe tải chở hàng 3,5 tấn và 5.280.000 đồng cho đầu kéo rơ-moóc, đã gồm VAT 10%. Chủ xe tra theo số chỗ, trọng tải và mục đích sử dụng.',
  image: '/assets/' + cover + '.webp',
  imageWidth: 1200, imageHeight: 630, readMin: 8,
  alt: 'Ô tô con, xe tải thùng và xe khách tại điểm kiểm định',
};
export const seo = {
  title: 'Biểu phí bảo hiểm TNDS ô tô theo loại xe, có VAT',
  description: 'Tra phí TNDS ô tô một năm gồm VAT. Xem giá xe gia đình, taxi, xe tải, đầu kéo, xe buýt và xe chuyên dùng, kèm cách kiểm tra báo giá.',
};
export const topTools = true;
export const internalLinksOnly = true;
export const crumb = 'Biểu phí TNDS theo loại xe';
export const hero = { name: cover, w: 1200, h: 630, caption: 'Hình ảnh minh họa: Ô tô con, xe tải thùng và xe khách tại điểm kiểm định.' };
export const toc = [
  ['phi-xe-dau-keo', 'Xe đầu kéo'], ['phi-xe-ca-nhan', 'Xe cá nhân, gia đình'],
  ['phi-xe-kinh-doanh', 'Xe kinh doanh vận tải'], ['phi-xe-tai', 'Xe tải chở hàng'],
  ['phi-xe-dac-thu', 'Taxi, xe buýt, xe chuyên dùng'], ['kiem-tra-bao-gia', 'Kiểm tra báo giá'],
  ['chuan-bi-ho-so', 'Chuẩn bị thông tin xe'], ['cau-hoi', 'Câu hỏi thường gặp'], ['nguon', 'Nguồn tham chiếu'],
];
export const sources = [
  ['Nghị định 67/2023/NĐ-CP, ngày 06/09/2023, hiệu lực từ ngày 06/09/2023', '', 'Chính phủ · Điều 8 đến Điều 10 và Phụ lục I, phần A mục IV đến VII và phần B'],
  ['Văn bản hợp nhất 64/2026/VBHN-NĐ-BTC, ngày 05/11/2026', '', 'Bộ Tài chính · Hợp nhất Nghị định 67/2023/NĐ-CP với Nghị định 220/2026/NĐ-CP ngày 22/06/2026, hiệu lực từ ngày 01/07/2026. Đối chiếu ngày 08/12/2026.'],
  ['Thông tin sản phẩm bảo hiểm bắt buộc trách nhiệm dân sự của chủ xe ô tô', '', 'Bảo hiểm PVI · Thuế GTGT 10% dùng trong bảng tra.'],
];
export const related = [
  { href: '/kien-thuc/bao-hiem-o-to/', img: cover, w: 1200, h: 630, alt: post.alt, k: 'Kiến thức', title: 'Kiến thức bảo hiểm ô tô', text: 'Xem hướng dẫn về bảo hiểm xe, quyền lợi và hồ sơ.' },
  { href: '/kien-thuc/tinhphinhanhtheotenxe/', img: cover, w: 1200, h: 630, alt: post.alt, k: 'Tra cứu', title: 'Tra phí bảo hiểm theo tên và dòng xe', text: 'Xem hướng dẫn tra theo mẫu xe đang sử dụng.' },
];
export const faqs = [
  { question: 'Ô tô 5 chỗ chạy taxi dùng dòng phí nào?', answer: 'Xe đã được xác định là taxi áp dụng mức 170% phí cơ bản của xe kinh doanh cùng số chỗ. Với taxi 5 chỗ, phí năm theo biểu là 1.413.720 đồng gồm VAT 10%. Căn cứ là mục V và mục VII.2 Phụ lục I Nghị định 67/2023/NĐ-CP.' },
  { question: 'Tra phí xe tải theo trọng tải chở hàng hay khối lượng toàn bộ?', answer: 'Dùng trọng tải chở hàng trong hồ sơ xe để chọn nhóm theo mục VI Phụ lục I Nghị định 67/2023/NĐ-CP. Nếu hồ sơ có nhiều chỉ tiêu về khối lượng, hãy gửi trang ghi thông số tải trọng cho nơi cấp bảo hiểm đối chiếu trước khi chốt báo phí.' },
  { question: 'Xe đầu kéo mua TNDS có cần cộng thêm phí cho rơ-moóc không?', answer: 'Mức theo biểu một năm là 5.280.000 đồng gồm VAT 10% cho cả đầu kéo và rơ-moóc, căn cứ mục VII.4 Phụ lục I Nghị định 67/2023/NĐ-CP. Khi so báo giá, kiểm tra dòng phương tiện và kỳ hạn đang áp dụng trước khi đối chiếu tổng tiền.' },
  { question: 'So hai báo giá TNDS ô tô cần xem những khoản nào?', answer: 'So cùng loại xe, mục đích sử dụng và ngày hiệu lực. Yêu cầu tách phí TNDS, VAT và khoản tự nguyện nếu có. Nếu báo giá có điều chỉnh theo lịch sử bồi thường của xe hoặc lịch sử gây tai nạn của chủ xe, kiểm tra căn cứ tại Điều 8 Nghị định 67/2023/NĐ-CP.' },
];
const groups = tndsVehicleClasses.flatMap(vehicle => vehicle.usages);
const money = new Intl.NumberFormat('vi-VN').format;
const formulas = {
  'business-over-25': '4.813.000 + 30.000 × (số chỗ − 25)',
  'special-training': '120% phí xe cùng chủng loại theo mục IV hoặc VI',
  'special-taxi': '170% phí xe kinh doanh cùng số chỗ theo mục V',
  'special-ambulance': '120% phí pickup hoặc minivan mục V',
  'special-money': '120% phí xe dưới 6 chỗ mục IV',
  'special-other': '120% phí xe tải cùng trọng tải thiết kế. Nếu hồ sơ không quy định trọng tải thiết kế, dùng mức xe tải dưới 3 tấn.',
  'special-tractor': '150% phí xe tải trên 15 tấn, tính cho cả đầu kéo và rơ-moóc',
  'special-machine': '120% phí xe tải dưới 3 tấn, tính cho cả máy kéo và rơ-moóc',
  'special-bus': 'Mức phí xe không kinh doanh vận tải cùng số chỗ theo mục IV',
};
const feeTable = (index, heading) => {
  const rows = groups[index].rows.map(({ id, label, baseFee }) => {
    const title = id === 'special-machine' ? 'Máy kéo' : label;
    const basis = [baseFee ? money(baseFee) : '', formulas[id]].filter(Boolean).join(', ');
    const vat = baseFee ? money(feeWithVat(baseFee) - baseFee) : '10% phí cơ bản';
    const total = baseFee ? money(feeWithVat(baseFee)) : '110% phí cơ bản';
    return `<tr><th scope="row">${t(title)}</th><td>${esc(basis)}</td><td>${vat}</td><td>${total}</td></tr>`;
  }).join('');
  return `<div class="kb-table" tabindex="0" aria-label="${esc(heading)}"><table><caption>${esc(heading)} · Đồng/năm</caption><thead><tr><th scope="col">Phương tiện</th><th scope="col">Phí cơ bản</th><th scope="col">VAT 10%</th><th scope="col">Tổng phí</th></tr></thead><tbody>${rows}</tbody></table></div>`;
};
const photo = (pic, key, alt) => `<figure class="kb-photo kb-doc">${pic(asset + '-' + key, { w: 1200, h: 630, alt, sizes: '(max-width:820px) 92vw, 760px' })}<figcaption>Hình ảnh minh họa: ${esc(alt)}.</figcaption></figure>`;
export const body = ({ pic }) => `
<h2 id="phi-xe-dau-keo">Phí bảo hiểm dân sự xe đầu kéo giá bao nhiêu?</h2>
<p><strong>Phí TNDS bắt buộc xe đầu kéo rơ-moóc là 5.280.000 đồng/năm đã gồm VAT theo biểu phí.</strong> Phí cơ bản là <strong>4.800.000 đồng</strong>, bằng 150% mức phí xe chở hàng trên 15 tấn là 3.200.000 đồng. VAT 10% là <strong>480.000 đồng</strong>. Mức phí này tính cho <strong>cả đầu kéo và rơ-moóc</strong> theo Phụ lục I, mục VII.4, Nghị định 67/2023/NĐ-CP.</p>
<p>Khi xin báo phí, hãy khai loại phương tiện theo hồ sơ. Nếu giấy tờ ghi đầu kéo rơ-moóc thì chọn dòng đầu kéo, kể cả khi người trong đội xe quen gọi là “xe tải container”. Xe tải trên 15 tấn có phí cơ bản 3.200.000 đồng, tương đương 3.520.000 đồng sau VAT. Lấy khoản 3.200.000 đồng trước thuế để tính phí cơ bản của đầu kéo.</p>
<h2 id="phi-xe-ca-nhan">Phí bảo hiểm TNDS xe cá nhân và xe gia đình</h2>
<p><strong>Xe gia đình 5 chỗ có phí theo biểu 480.700 đồng/năm. Xe gia đình 7 chỗ có phí 873.400 đồng/năm.</strong> Cả hai mức đã gồm VAT 10% và áp dụng cho ô tô không kinh doanh vận tải. Với bán tải hoặc minivan, hãy kiểm tra xe được ghi nhận là xe vừa chở người vừa chở hàng hay thuộc nhóm khác.</p>
${photo(pic, "ca-nhan", "Sedan và xe bán tải hai hàng ghế")}
${feeTable(0, "Nhóm xe không kinh doanh vận tải")}
<p>Đơn vị đồng cho một năm. Nguồn Phụ lục I, mục IV, Nghị định 67/2023/NĐ-CP. Số chỗ dùng để tra là số chỗ theo hồ sơ xe. Khi đổi mục đích sử dụng, đối chiếu lại nhóm phí trước khi mua hoặc tái tục.</p>
<h2 id="phi-xe-kinh-doanh">Phí bảo hiểm TNDS xe kinh doanh vận tải theo số chỗ</h2>
<p><strong>Xe 7 chỗ kinh doanh vận tải áp dụng dòng thông thường có phí theo biểu 1.188.000 đồng/năm đã gồm VAT.</strong> Mức này cao hơn 314.600 đồng so với xe 7 chỗ không kinh doanh. Xe thuộc nhóm taxi tính theo hệ số riêng ở mục bên dưới.</p>
${photo(pic, "kinh-doanh", "Taxi, xe khách và xe buýt")}
${feeTable(1, "Nhóm xe kinh doanh vận tải")}
<p>Đơn vị đồng cho một năm. Nguồn Phụ lục I, mục V, Nghị định 67/2023/NĐ-CP.</p>
<p><strong>Tình huống giả định: xe khách 29 chỗ kinh doanh vận tải.</strong> Phí cơ bản là 4.813.000 + 30.000 × (29 − 25) = <strong>4.933.000 đồng</strong>. Cộng VAT 493.300 đồng, tổng phí theo biểu là <strong>5.426.300 đồng/năm</strong>. Với xe 16 và 17 chỗ, hãy tra đúng từng dòng vì biểu quy định hai mức cụ thể.</p>
<h2 id="phi-xe-tai">Phí bảo hiểm TNDS xe tải theo trọng tải</h2>
<p><strong>Xe tải chở hàng 3,5 tấn có phí cơ bản 1.660.000 đồng và tổng phí 1.826.000 đồng/năm đã gồm VAT.</strong> Hãy dựa vào trọng tải chở hàng ghi trong hồ sơ xe khi chọn dòng. Một xe đúng 3 tấn hoặc 8 tấn thuộc nhóm từ 3 đến 8 tấn. Xe đúng 15 tấn thuộc nhóm trên 8 đến 15 tấn.</p>
${photo(pic, "xe-tai", "Xe tải thùng và đầu kéo sơ-mi rơ-moóc")}
${feeTable(2, "Trọng tải xe chở hàng")}
<p>Đơn vị đồng cho một năm. Nguồn Phụ lục I, mục VI, Nghị định 67/2023/NĐ-CP.</p>
<h2 id="phi-xe-dac-thu">Taxi, xe buýt và xe chuyên dùng tính phí thế nào?</h2>
<p><strong>Taxi tính bằng 170% phí cơ bản của xe kinh doanh cùng số chỗ. Xe buýt áp mức của xe không kinh doanh vận tải cùng số chỗ theo biểu.</strong> Xe tập lái và ô tô chuyên dùng cũng có dòng riêng. Hãy xác định loại xe trước khi áp hệ số.</p>
${photo(pic, "dac-thu", "Xe cứu thương, xe quét đường và máy kéo")}
${feeTable(3, "Loại xe")}
<p>Đơn vị đồng. Nguồn Phụ lục I, mục VII, Nghị định 67/2023/NĐ-CP.</p>
<p>Các tình huống giả định dưới đây dùng kỳ hạn một năm và biểu phí tại mục VII của Phụ lục I.</p><p>Các tình huống giả định dưới đây dùng kỳ hạn một năm và biểu phí tại mục VII Phụ lục I.</p><ul><li><strong>Taxi 5 chỗ:</strong> 756.000 × 170% = <strong>1.285.200 đồng</strong> phí cơ bản. Cộng VAT 128.520 đồng, tổng <strong>1.413.720 đồng/năm</strong>.</li><li><strong>Xe tập lái dưới 6 chỗ lấy xe chở người cùng loại làm căn cứ:</strong> 437.000 × 120% = <strong>524.400 đồng</strong> phí cơ bản. Cộng VAT 52.440 đồng, tổng <strong>576.840 đồng/năm</strong>.</li><li><strong>Ô tô chuyên dùng khác có trọng tải thiết kế 5 tấn:</strong> 1.660.000 × 120% = <strong>1.992.000 đồng</strong> phí cơ bản. Cộng VAT 199.200 đồng, tổng <strong>2.191.200 đồng/năm</strong>. Nếu nhóm xe này không quy định trọng tải thiết kế, tổng theo biểu là <strong>1.125.960 đồng/năm</strong>.</li><li><strong>Xe buýt 29 chỗ:</strong> dùng dòng xe không kinh doanh vận tải trên 24 chỗ. Phí cơ bản <strong>1.825.000 đồng</strong>, VAT <strong>182.500 đồng</strong>, tổng <strong>2.007.500 đồng/năm</strong>.</li></ul>
<h2 id="kiem-tra-bao-gia">Vì sao số tiền báo giá khác biểu phí?</h2>
<p>Hãy yêu cầu tách riêng phí TNDS, VAT và từng khoản bổ sung trên báo giá. Nếu báo giá khác mức một năm trong bảng, kiểm tra lần lượt <strong>loại xe, số chỗ hoặc trọng tải, mục đích sử dụng và ngày bắt đầu/kết thúc bảo hiểm</strong>. Một báo giá có thể gồm cả bảo hiểm tai nạn người ngồi trên xe hoặc vật chất xe nếu chủ xe chọn thêm.</p>
<p>Khoản 2 Điều 8 Nghị định 67/2023/NĐ-CP cho phép doanh nghiệp bảo hiểm xem xét tăng hoặc giảm phí tối đa <strong>15% trên mức phí theo biểu</strong>, căn cứ vào lịch sử bồi thường bảo hiểm của xe hoặc lịch sử gây tai nạn của chủ xe. Mức điều chỉnh cụ thể, nếu áp dụng, cần thể hiện rõ trong báo giá. Trường hợp được phép mua thời hạn khác một năm áp dụng cách tính tương ứng ở Phụ lục I, mục B.</p>
<h2 id="chuan-bi-ho-so">Chuẩn bị gì để tra phí và kiểm tra giấy chứng nhận?</h2>
<p>Chuẩn bị giấy đăng ký xe và giấy chứng nhận bảo hiểm cũ nếu đang tái tục. Ba thông tin để tra bảng là loại phương tiện, số chỗ hoặc trọng tải chở hàng, và mục đích sử dụng thực tế.</p>
<ol><li>Mở giấy đăng ký hoặc hồ sơ xe để kiểm tra loại xe và số chỗ. Xe chở hàng hoặc xe chuyên dùng nên có thông tin trọng tải ghi trên giấy tờ.</li><li>Xác định mục đích đang sử dụng xe, chẳng hạn đi gia đình, kinh doanh vận tải, taxi hoặc tập lái. Đối với bán tải, đối chiếu phân loại xe trên giấy tờ.</li><li>Nếu tái tục, kiểm tra thời điểm hết hiệu lực trên giấy chứng nhận cũ và đối chiếu với thời điểm bắt đầu trên đơn mới.</li>
<li>Khi nhận giấy chứng nhận, kiểm tra biển số, số khung, số máy, loại xe, số chỗ hoặc trọng tải, mục đích sử dụng và thời hạn. Nếu phát hiện sai, liên hệ nơi cấp để xác nhận cách chỉnh trước khi sử dụng. Các trường này được quy định tại Điều 10 Nghị định 67/2023/NĐ-CP.</li></ol>
<p><a class="fire-btn fire-btn-red" href="/san-pham/bao-hiem-o-to/#tnds-tra-cuu">Tính phí TNDS theo thông tin xe</a></p>
`;
