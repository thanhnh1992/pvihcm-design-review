const cover = 'vcx-tu-quet-vao-cot';
const scene = 'vcx-chup-hien-truong-va-cham';

export const post = {
  slug: 'tu-quet-o-to-vao-cot-pvi',
  path: '/kien-thuc/bao-hiem-o-to/tu-quet-o-to-vao-cot-pvi/',
  date: '2026-12-09',
  dateText: '09/12/2026',
  cat: 'Kiến thức · Bảo hiểm ô tô',
  title: 'Tự quẹt ô tô vào cột có được bảo hiểm vật chất xe PVI bồi thường không?',
  lead: 'Có thể được bồi thường. Va chạm với cột hoặc tường thuộc phạm vi xem xét của bảo hiểm vật chất xe PVI. Khi tự quẹt xe trong hầm, hãy ghi lại hiện trạng và báo PVI để được hướng dẫn giám định. Chi phí được duyệt và mức miễn thường quyết định số tiền chi trả.',
  image: '/assets/vcx-tu-quet-vao-cot.webp',
  imageWidth: 1536,
  imageHeight: 1024,
  alt: 'Cản sau ô tô màu bạc bị trầy cạnh cột bê tông trong hầm xe',
  readMin: 4,
};

export const seo = {
  title: 'Tự quẹt ô tô vào cột có được bảo hiểm PVI bồi thường?',
  description: 'Tự quẹt ô tô vào cột có được PVI bồi thường? Xem mức miễn thường 500.000 đồng mỗi vụ, cách gom lịch sửa và lúc cần chụp hiện trường.',
};
export const crumb = 'Bảo hiểm ô tô';
export const hero = {
  name: cover, w: post.imageWidth, h: post.imageHeight,
  caption: 'Hình ảnh minh họa: Cản sau ô tô bị trầy sau khi quẹt vào cột trong hầm xe.',
};
export const toc = [
  ['muc-mien-thuong', 'Mức miễn thường mỗi vụ'],
  ['gom-lich-sua', 'Gom các vết trầy để sửa chung'],
  ['bao-ngay', 'Khi nào cần báo và chụp hiện trường?'],
];

export function body({ pic }) {
  const sceneImage = pic(scene, {
    w: 1536, h: 1024,
    alt: 'Chủ xe đứng trên vỉa hè chụp hiện trường ba ô tô sau va chạm',
    sizes: '(max-width: 820px) 100vw, 760px',
  });
  return `
<h2 id="muc-mien-thuong">Xe chỉ bị trầy xước thì bảo hiểm trả bao nhiêu?</h2>
<p>PVI căn cứ vào chi phí sửa chữa thuộc phạm vi bảo hiểm được chấp thuận. Theo Điều 16 của Quy tắc bảo hiểm tự nguyện xe ô tô PVI hiệu lực từ 01/07/2025, mức khấu trừ, còn gọi là mức miễn thường có khấu trừ, thông thường là <strong>500.000 đồng mỗi vụ tổn thất</strong>. Hợp đồng có thể thỏa thuận mức cao hơn. Tổn thất toàn bộ và các điều khoản bổ sung đã có mức khấu trừ riêng được xử lý theo quy định tương ứng.</p>
<p>Ví dụ giả định: nếu PVI duyệt 2.000.000 đồng tiền sửa cản xe và hồ sơ đủ điều kiện, chủ xe tự chịu 500.000 đồng theo mức miễn thường đã thỏa thuận, PVI chi trả 1.500.000 đồng. Nếu phần sửa chữa được duyệt chỉ là 400.000 đồng trong cùng điều kiện, chủ xe tự thanh toán khoản đó.</p>

<h2 id="gom-lich-sua">Có thể gom nhiều vết trầy rồi đưa xe đi sửa một lần không?</h2>
<p><strong>Có thể hẹn sửa chung một đợt.</strong> Nếu xe chỉ trầy nhẹ và bạn chưa tiện đi sửa, hãy chụp ảnh và báo PVI khi sự cố xảy ra. Bạn có thể hẹn sửa ba, bốn chỗ trong cùng một đợt.</p>
<p>Khi làm hồ sơ, khai rõ diễn biến từng vụ để PVI xác định mức khấu trừ. Nếu nhiều vết trầy được xác định phát sinh từ cùng một vụ, mức khấu trừ áp dụng một lần cho vụ đó.</p>
<p>Tình huống giả định: xe máy va vào đuôi ô tô, tài xế đánh lái tránh rồi quẹt vào xe bên cạnh. Một tình huống khác là ô tô phanh gấp, bị xe sau đâm rồi va tiếp vào xe phía trước. Khi báo PVI, hãy kể theo đúng thứ tự, chỉ rõ vị trí hư hỏng và gửi video camera hành trình nếu có.</p>

<h2 id="bao-ngay">Khi nào cần báo bảo hiểm và chụp ảnh hiện trường ngay?</h2>
<p>Gọi ngay <a href="tel:1900545458">1900 54 54 58</a> khi xe bị móp méo, nứt hoặc bể vỡ bộ phận, hoặc vụ việc liên quan đến người, xe hay tài sản của bên thứ ba. Nếu ước tính chi phí sửa từ khoảng 3–4 triệu đồng trở lên, nên gọi PVI ngay tại hiện trường. Đây là mốc tham khảo thực tế cho chủ xe.</p>
<figure>${sceneImage}<figcaption>Hình ảnh minh họa: Chủ xe chụp hiện trường sau va chạm liên hoàn.</figcaption></figure>
<ol>
<li>Khi an toàn, chụp toàn cảnh, vị trí các xe hoặc vật bị va vào và từng chỗ hư hỏng. Lưu video camera hành trình nếu có.</li>
<li>Báo thời gian, địa điểm, biển số và diễn biến. Làm theo hướng dẫn về bảo vệ hiện trường, di chuyển xe và thông báo cho cơ quan có thẩm quyền.</li>
<li>Đưa xe đến gara theo hướng dẫn và chờ PVI xác nhận trước khi sửa.</li>
</ol>`;
}

export const related = [{
  href: '/san-pham/bao-hiem-vat-chat-xe/',
  img: cover, w: 1536, h: 1024, alt: post.alt,
  k: 'Bảo hiểm ô tô', title: 'Xem quyền lợi và nhận báo phí bảo hiểm vật chất xe PVI',
}];

export const faqs = [
  {
    question: 'Va quẹt nhẹ rồi vài hôm mới đi sửa được không?',
    answer: 'Bạn có thể hẹn ngày giám định và sửa xe phù hợp sau khi đã báo PVI. Khi sự cố xảy ra, hãy chụp ảnh, lưu thời gian và địa điểm rồi liên hệ tổng đài để hỏi cách ghi nhận hồ sơ. Chờ PVI thống nhất phương án trước khi sửa.',
  },
  {
    question: 'Một lần quẹt làm trầy cả cản và tai xe thì trừ bao nhiêu lần?',
    answer: 'Nếu PVI giám định và xác định cả hai vị trí hư hỏng do cùng một vụ va chạm, mức miễn thường thông thường được áp dụng một lần cho vụ đó. Hãy chụp cả hai vị trí và mô tả diễn biến để PVI có căn cứ đối chiếu.',
  },
  {
    question: 'Đã tự sơn lại vết trầy rồi mới báo PVI thì sao?',
    answer: 'Hãy báo rõ thời điểm sửa và gửi ảnh trước khi sửa, chứng từ còn giữ. PVI sẽ xem xét khả năng xác minh nguyên nhân, thiệt hại và điều kiện bảo hiểm. Tự sửa khi chưa có ý kiến chấp thuận của PVI có thể làm giảm số tiền bồi thường.',
  },
];

export const sources = [
  ['Quy tắc bảo hiểm tự nguyện xe ô tô, hiệu lực 01/07/2025, Điều 6, 12, 16 và 17', '', 'Tổng công ty Bảo hiểm PVI'],
  ['Hướng dẫn bồi thường bảo hiểm vật chất xe ô tô', '', 'PVI Online'],
];

export const endMatter = () => '<p>Kiểm duyệt nội dung · Phụ trách website PVI Thành Đô, 09/12/2026</p>';
