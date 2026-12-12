import { carFeeAtRate, formatCarMoney } from '../car-fee-rates.mjs';

const value = 699;
const rates = [
  { name: 'PTI', rate: 180, label: '1,8%', terms: 'Xác nhận phạm vi pin và mức khấu trừ cho xe chạy dịch vụ.' },
  { name: 'Bảo Việt', rate: 200, label: '2%', terms: 'Xác nhận phạm vi pin và cách tính chi phí khi phải thay pin.' },
];
const renewalFee = 9_000_000;
const renewalTerms = 'PVI chỉ xem xét tái tục Limo Green chạy kinh doanh có lịch sử tổn thất tốt và được PVI chấp thuận.';
const money = (amount) => formatCarMoney(amount) + ' đồng/xe';
const calculate = (rate) => carFeeAtRate(value * 1_000_000, rate);
const feeNote = 'Ba mức phí là thông tin tham khảo do PVI Thành Đô cung cấp. Hãy đối chiếu kỳ hạn, VAT, quyền lợi pin và mức khấu trừ trên từng báo giá.';

export function customizeLimoGreen(article) {
  const title = 'Phí bảo hiểm Limo Green chạy dịch vụ và quyền lợi pin';
  const lead = `Với số tiền bảo hiểm giả định 699 triệu đồng, phí vật chất VinFast Limo Green chạy dịch vụ tham khảo là ${money(calculate(rates[0].rate))} ở PTI và ${money(calculate(rates[1].rate))} ở Bảo Việt. ${renewalTerms} Mức phí tái tục tham khảo là ${money(renewalFee)}. Quyền lợi pin cần được ghi rõ trong hợp đồng.`;
  return {
    ...article,
    script: '/santa-fe-fee.js?v=20261212',
    post: { ...article.post, title, lead, updated: '2026-12-12', updatedText: '12/12/2026', readMin: 6 },
    seo: {
      title,
      description: 'So sánh phí bảo hiểm VinFast Limo Green chạy dịch vụ. Xem cách kiểm tra hợp đồng có bảo hiểm pin, mức khấu trừ và giới hạn chi trả.',
    },
    faqs: [
      { question: 'Xe Limo Green mới có áp dụng mức PVI 9 triệu đồng không?', answer: renewalTerms + ' Chuẩn bị giấy chứng nhận kỳ trước và lịch sử bồi thường để PVI xem xét.' },
      { question: 'Pin bị chai hoặc tự cháy khi sạc có được bồi thường không?', answer: 'Quy tắc PVI 2025 loại trừ hao mòn, lỗi nhà sản xuất và sự cố tự phát của pin. Khi xe cháy lúc sạc, nguyên nhân do giám định xác định sẽ quyết định điều khoản áp dụng.' },
      { question: 'Đội xe cần gửi thông tin gì để báo phí?', answer: 'Chuẩn bị bảng kê theo số khung, mục đích sử dụng, thông tin pin, ảnh hiện trạng, giấy chứng nhận cũ và lịch sử bồi thường của từng xe.' },
    ],
    sources: [
      ['VinFast, chính sách giá bán và trang bị tùy chọn tháng 11/2026', '', 'Limo Green kèm pin 699 triệu đồng'],
      ['Phí vật chất Limo Green chạy dịch vụ', '', 'Thông tin báo phí tham khảo do PVI Thành Đô cung cấp'],
      ['Quy tắc bảo hiểm tự nguyện xe ô tô, Điều 12, 13 và 15', '', 'Tổng công ty Bảo hiểm PVI, Quyết định 500/QĐ-PVIBH năm 2025'],
      ['ĐKBS 008 và 019', '', 'Tài liệu công khai kèm Quyết định 114/QĐ-PVIBH, đối chiếu phiên bản ghi trong hợp đồng'],
    ],
    disclaimer: 'Phí, quyền lợi pin và điều kiện bồi thường áp dụng theo báo giá được chấp thuận và hồ sơ bảo hiểm phát hành.',
    body({ pic }) {
      return `
<h2 id="bang-tinh-phi">Phí bảo hiểm vật chất Limo Green chạy dịch vụ</h2>
<p>Giá VinFast công bố cho Limo Green kèm pin là 699 triệu đồng theo thông báo tháng 11/2026. Bảng dưới dùng giá này làm số tiền bảo hiểm giả định.</p>
<div class="kb-table" tabindex="0" aria-label="So sánh phí Limo Green"><table>
<caption>Phí bảo hiểm vật chất Limo Green chạy kinh doanh tại mốc 699 triệu đồng</caption>
<thead><tr><th scope="col">Doanh nghiệp</th><th scope="col">Mức phí</th><th scope="col">Phí tham khảo</th><th scope="col">Điều kiện cần kiểm tra</th></tr></thead>
<tbody>${rates.map(({name, rate, label, terms}) => `<tr><th scope="row">${name}</th><td>${label} số tiền bảo hiểm</td><td>${money(calculate(rate))}</td><td>${terms}</td></tr>`).join('')}
<tr><th scope="row">PVI Thành Đô</th><td>Phí tái tục theo hồ sơ</td><td>${money(renewalFee)}</td><td>${renewalTerms} Quyền lợi pin theo hợp đồng được duyệt.</td></tr></tbody>
</table></div>
<p>${feeNote} <a class="kb-link" href="/baohiemoto/phibaohiemdansuchitiet/">Tra phí TNDS bắt buộc theo công năng xe</a>.</p>
<div class="santa-fe-fee" data-car-fee-calculator data-limo-green>
<label for="model-fee-profile">Phương án bảo hiểm</label>
<select id="model-fee-profile">
${rates.map(({name, rate, label}) => `<option value="estimate-${rate}" data-estimate-rate="${rate}">${name} · ${label}</option>`).join('')}
<option value="pvi-renewal" data-flat-fee="${renewalFee}">PVI · Tái tục, lịch sử tổn thất tốt</option>
<option value="review">PVI · Cấp mới hoặc hồ sơ chưa đủ điều kiện</option>
</select>
<label for="model-fee-value">Số tiền bảo hiểm (triệu đồng)</label>
<input id="model-fee-value" type="number" inputmode="decimal" min="1" step="any" required value="${value}">
<p class="santa-fe-estimate"><strong>Phí dự tính:</strong> <output for="model-fee-profile model-fee-value">${money(calculate(rates[0].rate))}</output></p>
<p>${renewalTerms}</p>
</div>
<h2 id="dieu-khoan">Làm sao biết hợp đồng Limo Green có bảo hiểm pin?</h2>
<p>Mở giấy chứng nhận và phụ lục, tìm quyền lợi dành cho bộ pin cao áp đang gắn trên xe. Với PVI, tìm ĐKBS 019/XCG-PVI hoặc nội dung bảo hiểm pin được dẫn chiếu trong hợp đồng.</p>
<ol>
<li>Đối chiếu biển số, số khung và mục đích chạy kinh doanh, kể cả taxi hoặc chạy ứng dụng.</li>
<li>Kiểm thông tin bộ pin và yêu cầu xác nhận bằng văn bản nếu báo giá ghi có pin nhưng bộ hợp đồng chưa thể hiện quyền lợi.</li>
<li>Hỏi giá trị hoặc giới hạn bảo hiểm pin, khấu trừ từng vụ và cách tính khấu hao nếu phải thay pin.</li>
<li>Yêu cầu chỉ rõ điều khoản cho từng tình huống va gầm, ngập nước và sự cố khi sạc.</li>
</ol>
<p>Bạn có thể hỏi: “Xe tôi chạy kinh doanh. Nếu va gầm và chỉ hỏng pin, hợp đồng có chi trả không? Điều khoản nào ghi và tôi tự trả bao nhiêu?”</p>
<h2 id="pin-cao-ap">Khi nào pin Limo Green có thể được bồi thường?</h2>
<p>Ví dụ, xe va vào vật cản làm hư gầm và pin. PVI có thể xem xét bồi thường nếu hợp đồng đã nhận bảo hiểm pin, vụ va chạm thuộc phạm vi và giám định xác định được thiệt hại đủ điều kiện.</p>
<p>Bản ĐKBS 019 công khai kèm Quyết định 114 yêu cầu pin đang gắn để vận hành xe, còn trong thời gian bảo hành theo điều kiện của nhà sản xuất và hư cùng lúc, cùng nguyên nhân với bộ phận khác trong cùng vụ tai nạn. Theo bản này, va gầm chỉ làm hỏng pin không đáp ứng điều kiện thiệt hại đồng thời. Đối chiếu phiên bản đính kèm hợp đồng để biết điều kiện áp dụng cho xe của bạn.</p>
<h2 id="pin-loai-tru">Trường hợp nào pin không được bảo hiểm?</h2>
<p>Quy tắc PVI 2025 liệt kê pin tự phát cháy, nổ, đoản mạch hoặc quá tải, hư do hao mòn hay lỗi nhà sản xuất, dùng thiết bị không tương thích, thao tác sai hướng dẫn kỹ thuật, pin đã tháo khỏi xe và hồ sơ khai báo pin thiếu thông tin trong các trường hợp loại trừ liên quan.</p>
<h2 id="pin-va-mo-to-do-nuoc">Xe ngập nước thì kiểm tra điều khoản nào?</h2>
<p>ĐKBS 008 của PVI đề cập thiệt hại động cơ do nước. Với bộ pin, giám định cần xác định nguyên nhân và đối chiếu điều khoản pin của hợp đồng. Sau khi bảo đảm an toàn, báo đơn vị bảo hiểm trước khi tháo pin hoặc sửa xe. <a class="kb-link" href="/kien-thuc/bao-hiem-o-to/phi-bao-hiem-xe-dien-pvi/">Xem hướng dẫn về bảo hiểm pin ô tô điện</a>.</p>
<figure class="kb-photo">${pic(article.cover, { w: 1200, h: 630, alt: article.hero.caption, sizes: '(max-width:820px) 92vw, 760px' })}<figcaption>${article.hero.caption}</figcaption></figure>
<h2 id="xuong-lien-ket">Cần hỏi gì về xưởng VinFast trước khi mua?</h2>
<p>Gửi tên xưởng dự kiến để bên bảo hiểm xác nhận khả năng tiếp nhận, giám định pin, duyệt phương án sửa hoặc thay và điều kiện bảo lãnh. Hồ sơ tái tục cần kèm bảo hiểm kỳ trước và lịch sử bồi thường.</p>
<p><a class="kb-link" href="/san-pham/bao-hiem-vat-chat-xe/">Xem quyền lợi và gửi hồ sơ bảo hiểm vật chất xe PVI</a>.</p>`;
    },
  };
}
