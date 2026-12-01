import { carFeeAtRate, formatCarMoney, vinfastBusinessPath, vinfastBusinessRate } from '../car-fee-rates.mjs';

export const evFeePath = '/kien-thuc/bao-hiem-o-to/phi-bao-hiem-xe-dien-pvi/';
const ioniqPath = '/kien-thuc/bao-hiem-o-to/bao-hiem-vat-chat-hyundai-ioniq-5/';
const cover = 'phi-bao-hiem-vinfast-kinh-doanh-minh-hoa';

export const post = {
  slug: 'phi-bao-hiem-xe-dien-pvi', path: evFeePath,
  date: '2026-11-30', dateText: '30/11/2026',
  title: 'Phí bảo hiểm ô tô điện PVI bao nhiêu? Pin có được bồi thường?',
  lead: 'VinFast chạy dịch vụ có thể dự trù 6.440.000 đồng/năm với số tiền bảo hiểm 460 triệu đồng và mức phí tham khảo 1,4%. PVI có thể bồi thường pin cao áp nếu pin được bảo hiểm, hỏng do sự kiện thuộc phạm vi hợp đồng và đáp ứng điều kiện áp dụng.',
  cat: 'Kiến thức · Bảo hiểm vật chất xe', image: '/assets/' + cover + '.webp',
  imageWidth: 1200, imageHeight: 630, readMin: 5, alt: 'Ô tô điện VinFast dùng kinh doanh dịch vụ',
};
export const seo = {
  title: 'Phí bảo hiểm ô tô điện PVI và quyền lợi bảo hiểm pin',
  description: 'Tính thử phí bảo hiểm ô tô điện PVI. Xem khi nào pin được bồi thường, loại trừ khi pin tự cháy và cách kiểm tra quyền lợi mô-tơ điện do nước.',
};
export const internalLinksOnly = true;
export const crumb = 'Bảo hiểm xe điện';
export const hero = { name: cover, w: 1200, h: 630, besideTitle: true, caption: 'Hình ảnh minh họa: ô tô điện VinFast dùng kinh doanh dịch vụ.' };
export const tocOptions = { startOpen: false, label: 'Tóm tắt nội dung' };
export const toc = [['phi-xe-dien', 'Bảng phí dự tính'], ['bao-hiem-pin', 'Khi nào bồi thường pin'], ['loai-tru-pin', 'Các trường hợp loại trừ'], ['khi-xe-ngap', 'Xe ngập nước'], ['muc-tu-tra', 'Mức khấu trừ và trần chi trả']];
export const sources = [
  ['Quy tắc Bảo hiểm tự nguyện xe ô tô, Điều 11–15', '', 'Tổng công ty Bảo hiểm PVI · Quyết định 500/QĐ-PVIBH ngày 27/06/2025'],
  ['Các điều khoản bổ sung, ĐKBS 008 và 019, trang 3 và 7–8', '', 'Tài liệu công khai kèm Quyết định 114/QĐ-PVIBH · áp dụng theo phiên bản được ghi trên hợp đồng'],
  ['Tỷ lệ phí tham khảo VinFast điện kinh doanh', '', 'Công ty Bảo hiểm PVI Thành Đô'],
];
export const related = [
  { href: vinfastBusinessPath, img: cover, w: 1200, h: 630, k: 'VinFast', title: 'Phí bảo hiểm VinFast chạy dịch vụ', text: 'Xem ví dụ phí theo từng mẫu xe kinh doanh.' },
  { href: ioniqPath, img: 'phi-bao-hiem-hyundai-ioniq-5-minh-hoa', w: 1200, h: 630, k: 'Hyundai', title: 'Tính phí bảo hiểm Hyundai IONIQ 5', text: 'So giá tham chiếu của Exclusive và Prestige, kiểm tra quyền lợi pin cao áp.' },
];
export const disclaimer = 'Phí dự tính và ví dụ bồi thường dùng để tham khảo. Mức phí, phạm vi và khấu trừ áp dụng theo báo giá và hợp đồng được PVI chấp thuận.';
export const faqs = [
  {question:'Mua bảo hiểm thân vỏ xe điện thì pin đã được bảo hiểm chưa?', answer:'Kiểm tra giấy chứng nhận hoặc hợp đồng có ghi nhận bộ pin, giá trị bảo hiểm và điều khoản áp dụng hay chưa. Một báo giá chỉ ghi tổng phí chưa đủ để xác định quyền lợi pin. Bạn có thể yêu cầu chuyên viên xác nhận cả mức khấu trừ mỗi vụ.'},
  {question:'Xe điện chỉ báo lỗi pin sau va gầm thì có được bồi thường không?', answer:'PVI cần giám định nguyên nhân và các hạng mục hư hỏng. Theo bản ĐKBS 019 công khai kèm Quyết định 114, thiệt hại pin phải đồng thời và cùng nguyên nhân với thiệt hại bộ phận khác trong cùng vụ tai nạn. Hãy kiểm tra phụ lục áp dụng cho xe.'},
  {question:'Pin chai hoặc lỗi sản xuất thì hỏi bảo hiểm hay hỏi hãng?', answer:'Pin chai do hao mòn và lỗi nhà sản xuất thuộc nhóm loại trừ của quy tắc vật chất PVI. Nếu nghi ngờ lỗi sản phẩm, hãy nhờ hãng hoặc xưởng chính hãng kiểm tra theo điều kiện bảo hành của bộ pin. Lưu hồ sơ chẩn đoán để đối chiếu nguyên nhân.'},
  {question:'Pin mua riêng hoặc pin thuê cần khai thế nào?', answer:'Gửi giấy tờ về quyền sở hữu hoặc sử dụng pin kèm hồ sơ xe. Hỏi số tiền bảo hiểm của pin, quyền nhận bồi thường nếu phát sinh thiệt hại và mức khấu trừ áp dụng. Đề nghị xác nhận bằng văn bản trước khi nhận hợp đồng.'},
];

export const body = ({ pic }) => `
<h2 id="phi-xe-dien">Phí bảo hiểm vật chất ô tô điện tính thế nào?</h2>
<p>Phí dự tính bằng <strong>số tiền bảo hiểm được chấp thuận × tỷ lệ phí năm</strong>. Ví dụ dưới đây dùng mức tham khảo của PVI Thành Đô cho VinFast chạy kinh doanh có quyền lợi pin theo hồ sơ được duyệt. Các số tiền bảo hiểm trong bảng là giá trị giả định.</p>
<div class="kb-table"><table aria-label="Ví dụ phí bảo hiểm VinFast chạy dịch vụ"><thead><tr><th scope="col">Số tiền bảo hiểm</th><th scope="col">Tỷ lệ</th><th scope="col">Phí 12 tháng dự tính</th></tr></thead><tbody>
${[400,460,600,699].map((value) => `<tr><th scope="row">${value} triệu đồng</th><td>1,4%</td><td>${formatCarMoney(carFeeAtRate(value * 1_000_000, vinfastBusinessRate))} đồng</td></tr>`).join('')}
</tbody></table></div>
<p>Xe dùng cá nhân, xe chạy dịch vụ và xe trong đội cho thuê cần khai đúng mục đích sử dụng. Khi báo giá xe cũ, đối chiếu cùng mẫu, phiên bản, năm sản xuất và tình trạng xe. Nếu xe và pin được định giá riêng, hãy yêu cầu ghi từng giá trị trên báo giá.</p>
<p><a class="kb-link" href="${vinfastBusinessPath}">So phí VinFast chạy dịch vụ theo mẫu</a> · <a class="kb-link" href="${ioniqPath}">Xem phí Hyundai IONIQ 5</a></p>
<h2 id="bao-hiem-pin">Khi nào PVI xem xét bồi thường bộ pin cao áp?</h2>
<p>PVI có thể bồi thường pin nếu đã nhận bảo hiểm cho pin, pin hư hỏng do một sự kiện thuộc phạm vi đơn và đáp ứng điều kiện áp dụng. Bộ pin cao áp cấp điện cho xe, còn mô-tơ điện tạo lực kéo. Giám định xác định nguyên nhân và thiệt hại của từng hạng mục.</p>
<div class="kb-table"><table aria-label="Ví dụ bảo hiểm pin xe điện"><thead><tr><th scope="col">Tình huống</th><th scope="col">Cách xem xét</th></tr></thead><tbody>
<tr><th scope="row">Va dải phân cách, gầm và vỏ pin cùng hỏng</th><td>Đối chiếu nguyên nhân va chạm, kết quả giám định và hồ sơ ghi nhận pin.</td></tr>
<tr><th scope="row">Cháy lan từ công trình bên cạnh</th><td>Xác định nguồn cháy, phần xe và pin bị hỏng, sau đó đối chiếu phạm vi và loại trừ.</td></tr>
<tr><th scope="row">Nước lũ làm hỏng xe đang đỗ</th><td>Thiên tai là nhóm rủi ro nêu trong quy tắc. Thiệt hại pin cần giám định và kiểm tra theo hợp đồng.</td></tr>
</tbody></table></div>
<p>Bản ĐKBS 019 kèm Quyết định 114 áp dụng cho xe thuần điện đủ điều kiện. Bản này yêu cầu pin đang được lắp để cấp điện cho xe, còn trong thời gian bảo hành theo quy định và thiệt hại pin xảy ra đồng thời, cùng nguyên nhân với thiệt hại của bộ phận khác trong cùng vụ tai nạn.</p>
<figure>${pic('tu-van-xe-o-to', { w:1280, h:853, alt:'Tư vấn hồ sơ bảo hiểm ô tô', sizes:'(max-width:820px) 100vw, 700px' })}<figcaption>Hình ảnh minh họa: tư vấn hồ sơ bảo hiểm ô tô.</figcaption></figure>
<h2 id="loai-tru-pin">Pin tự cháy hoặc chai pin có được bồi thường không?</h2>
<p>Pin tự cháy, tự nổ, quá tải, đoản mạch và hư hỏng do lỗi nhà sản xuất thuộc nhóm loại trừ của quy tắc PVI. Giảm dung lượng do hao mòn cũng thuộc nhóm loại trừ. Các trường hợp khác cần chú ý gồm thiết bị sạc không tương thích, thao tác sai hướng dẫn, thiệt hại liên quan thao tác tại cơ sở không chính hãng, pin đã tháo khỏi xe và hồ sơ khai báo thiếu thông tin bộ pin.</p>
<p>Bản ĐKBS 019 công khai còn loại trừ thiệt hại đối với chiếc xe và tài sản liên quan do pin tự phát sự cố trong phạm vi điều khoản này. Nếu xe cháy khi đang sạc, cần kết luận nguyên nhân để xác định pin tự phát sự cố hay có yếu tố khác thuộc phạm vi hợp đồng.</p>
<h2 id="khi-xe-ngap">Xe điện đi qua đường ngập thì pin và mô-tơ được xem xét thế nào?</h2>
<p>ĐKBS 008 trong tài liệu PVI đề cập đến <strong>thiệt hại mô-tơ do nước</strong> khi người lái vô ý đi vào vùng ngập. Nếu cùng sự việc có hư hỏng bộ pin, phần pin cần được giám định theo nguyên nhân và điều khoản pin ghi trên đơn.</p>
<h2 id="muc-tu-tra">Mức khấu trừ bảo hiểm pin là bao nhiêu?</h2>
<p>Bản ĐKBS 019 công khai kèm Quyết định 114 quy định tối đa <strong>2 lần/năm</strong>, khấu trừ tối thiểu lấy mức cao hơn giữa <strong>10% số tiền bồi thường và 1 triệu đồng mỗi vụ</strong>. Trần chi trả căn cứ vào giá trị thực tế của bộ pin tương đương trước tổn thất và số tiền bảo hiểm pin được ghi nhận. Hỏi thêm cách tính khấu hao nếu phải thay mới và đối chiếu mức áp dụng trên phụ lục của chính xe bạn.</p>
<p>Để nhận báo giá, gửi đời xe, phiên bản, số tiền dự kiến, thông tin pin, mục đích sử dụng và lịch sử bồi thường. Nếu muốn sửa ở xưởng cụ thể, hỏi cơ sở đó có khả năng kiểm tra pin cao áp và được tiếp nhận theo hồ sơ hay không. <a class="kb-link" href="/san-pham/bao-hiem-vat-chat-xe/">Xem bảo hiểm vật chất xe PVI</a>.</p>`;
