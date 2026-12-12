import { customizeLimoGreen } from './bao-hiem-limo-green.mjs';
import { existsSync } from 'node:fs';
import { esc } from '../chrome.mjs';
import { feeWithVat, tndsVehicleClasses, VAT_RATE } from '../data/tnds.mjs';
import { moreModelFeeData } from '../data/car-fee-models-batch3.mjs';
import { additionalModelFeeData } from '../data/car-fee-models-batch4.mjs';
import { remainingModelFeeData } from '../data/car-fee-models-batch5.mjs';
import { individualModelFeeData } from '../data/car-fee-models-batch6.mjs';
import { mainstreamModelFeeData, mainstreamWorkshopEvidence } from '../data/car-fee-models-batch7.mjs';
import { vinfastBusinessArticles, vinfastBusinessRelated } from '../data/car-fee-vinfast-business.mjs';
import { toyotaHyundaiModels } from '../data/car-fee-toyota-hyundai.mjs';
import { bmwAudiModels } from '../data/car-fee-bmw-audi.mjs';
import { mercedesNewModels, mercedesWorkshop } from '../data/car-fee-mercedes-benz.mjs';
import photoCredits from '../data/car-fee-photo-credits.json' with { type: 'json' };
import { evFeePath } from './bao-hiem-o-to-dien-pvi.mjs';
import { carFeeAtRate, carFeeBands, carFeeRows, carFeeText, formatCarMoney as money, carElectricTerms,
  isVinfastBusinessDefault, isVinfastElectric, vinfastBusinessLabel, vinfastBusinessProfile, vinfastBusinessRate, vinfastBusinessTerms } from '../car-fee-rates.mjs';

const models = [
  {
    brand: 'Volvo', model: 'XC60', logo: 'volvo', slug: 'volvo-xc60',
    variants: [['B5 AWD Mild hybrid', 2299, 85], ['T8 AWD Plug-in hybrid', 2750, 85]],
    source: 'Volvo Cars Việt Nam · Giá khởi điểm XC60 B5 và XC60 T8, đời 2026',
    context: 'B5 và T8 có giá và hệ truyền động khác nhau. Nếu đang tái tục, hãy gửi số tiền bảo hiểm trên hợp đồng cũ cùng phiên bản để chuyên viên xem lại giá trị xe hiện tại.',
    heading: 'XC60 B5 và T8 cần kiểm tra điều khoản gì?',
    advice: 'Với bản T8 sạc ngoài, hỏi riêng phạm vi của bộ pin cao áp và hệ truyền động hybrid. Gửi đúng phiên bản để PVI kiểm tra điều khoản có thể áp dụng. Nếu muốn sửa tại Volvo, ghi rõ xưởng bạn thường dùng và hỏi điều kiện thay phụ tùng mới.',
    question: 'Có thể dùng phí của XC60 B5 để dự trù cho bản T8 không?',
    answer: 'Hãy tính từ giá trị bảo hiểm của bản T8. Phạm vi pin cao áp và hệ truyền động hybrid cũng cần xác nhận riêng trên chào phí.',
    banner: ['SO PHÍ XC60 B5 VÀ T8', 'KIỂM ĐIỀU KHOẢN PIN CAO ÁP'],
  },
  {
    brand: 'Mercedes-Benz', model: 'GLC', logo: 'mercedesbenz', slug: 'mercedes-benz-glc',
    aliases: ['GLC 200', 'GLC 300'],
    variants: [['GLC 200 4MATIC', 1999, 85], ['GLC 300 4MATIC', 2499, 85], ['GLC 350e 4MATIC', 2999, 85]],
    source: 'Mercedes-Benz Việt Nam · Bảng giá bán lẻ đề xuất tháng 10/2026',
    context: 'Bảng giá tháng 10/2026 gồm GLC 200, GLC 300 và GLC 350e 4MATIC. GLC 350e là bản hybrid cắm sạc. Xe có tùy chọn thêm hoặc đã qua sử dụng cần định giá lại theo chính chiếc xe.',
    heading: 'GLC 350e hybrid cắm sạc cần xác nhận quyền lợi gì?',
    advice: 'Khai rõ bản 350e và hỏi riêng về phạm vi pin cao áp, mô-tơ, cổng sạc và bộ điều khiển. Bản ĐKBS 019 công khai kèm Quyết định 114 dành cho xe thuần điện. Muốn sửa tại xưởng Mercedes-Benz, hỏi quyền chọn xưởng và mức khấu trừ trên chào phí.',
    question: 'GLC 200 và GLC 300 cùng tỷ lệ thì phí có giống nhau không?',
    answer: 'Phí tính trên số tiền bảo hiểm của từng bản. Nếu hai mức giá trị chênh 500 triệu đồng và cùng đủ điều kiện tính 0,85%, phần chênh phí minh họa là 4.250.000 đồng/năm.',
    banner: ['SO PHÍ GLC 200 VÀ GLC 300', 'XEM ĐIỀU KIỆN SỬA CHỮA CHÍNH HÃNG'],
  },
  {
    brand: 'Subaru', model: 'Forester', logo: 'subaru', slug: 'subaru-forester',
    variants: [['2.5i-L EyeSight, VIN 2026', 1299, 85], ['2.5 Boxer', 1399, 85]],
    source: 'Subaru Việt Nam · Bảng giá Forester 2.5i-L EyeSight và chương trình Forester 2.5 Boxer tháng 11/2026',
    context: 'Tra đúng tên phiên bản và VIN trên hồ sơ. Các mốc trên lấy từ giá hãng công bố. Quà tặng, ưu đãi tín dụng hoặc chi phí lăn bánh được xem riêng.',
    heading: 'Forester có EyeSight cần hỏi gì trước khi chọn xưởng?',
    advice: 'Nếu chào phí có quyền lợi sửa kính hoặc sửa chữa chính hãng, hỏi cả phương án kiểm tra và hiệu chỉnh hệ thống hỗ trợ lái sau sửa chữa khi cần. Nhờ PVI xác nhận chi phí nào thuộc phạm vi và mức khấu trừ áp dụng.',
    question: 'Xe Forester bản cũ có dùng giá của bản 2.5 mới không?',
    answer: 'Gửi đúng năm sản xuất, phiên bản và tình trạng của xe để định giá ở kỳ bảo hiểm hiện tại. Xe trên ba năm hoặc có tỷ lệ bồi thường cao cần chuyên viên xem riêng.',
    banner: ['SO PHÍ HAI BẢN FORESTER 2.5', 'HỎI PHẠM VI SỬA KÍNH VÀ HỆ THỐNG EYESIGHT'],
  },
  {
    brand: 'VinFast', model: 'VF 5', logo: 'vinfast', slug: 'vinfast-vf-5',
    variants: [['VF 5 Plus', 496, 153], ['VF 5 mới Premium', 540, 128], ['VF 5 mới Green', 460]],
    source: 'VinFast · Chính sách giá bán kèm pin từ 12/11/2026',
    context: 'Mốc 496 triệu và 540 triệu nằm hai phía của ngưỡng 500 triệu, vì vậy hai ví dụ dùng hai tỷ lệ khác nhau. Bản Green được VinFast định hướng cho kinh doanh dịch vụ. Cột kinh doanh áp dụng tỷ lệ 1,4% có bảo hiểm pin. Xem bài riêng VF 5 Green trong danh mục tra phí.',
    heading: 'Bảo hiểm VF 5 có quyền lợi pin và động cơ điện thế nào?',
    advice: carElectricTerms,
    question: 'Chạy dịch vụ bằng VF 5 Green thì phí dự tính bao nhiêu?',
    answer: 'Mốc giá tham khảo 460 triệu đồng nhân 1,4% cho phí 6.440.000 đồng/năm có bảo hiểm pin khi số tiền bảo hiểm được duyệt bằng giá tham khảo.',
    banner: ['SO PHÍ VF 5 Ở HAI MỐC GIÁ', 'XEM ĐIỀU KHOẢN PIN VÀ ĐỘNG CƠ ĐIỆN'],
  },
  {
    brand: 'Volvo', model: 'XC90', logo: 'volvo', slug: 'volvo-xc90',
    variants: [['XC90 Mild hybrid', 3289, 85]],
    source: 'Volvo Cars Việt Nam · Giá khởi điểm XC90 Mild hybrid',
    context: 'Volvo công bố mức khởi điểm 3,289 tỷ đồng cho XC90 Mild hybrid. Nếu xe của bạn là bản plug-in hybrid hoặc có trang bị tùy chọn, hãy dùng giá trị của đúng phiên bản khi tính.',
    heading: 'XC90 có trang bị thêm thì kê giá trị thế nào?',
    advice: 'Gửi cấu hình xe và hóa đơn của các tùy chọn có giá trị đáng kể. Khi chọn xưởng Volvo, hỏi trước cách giám định, mức khấu trừ và điều kiện thay phụ tùng cần ghi trên hợp đồng.',
    question: 'XC90 Mild hybrid và XC90 plug-in hybrid có dùng chung một báo giá không?',
    answer: 'Hãy gửi riêng thông tin hệ truyền động và giá trị của xe. Nếu là bản sạc ngoài, hỏi thêm điều khoản dành cho bộ pin trước khi chốt.',
    banner: ['TÍNH THỬ PHÍ VOLVO XC90', 'KIỂM GIÁ TRỊ TÙY CHỌN VÀ ĐIỀU KIỆN SỬA CHỮA'],
  },
  {
    brand: 'Mercedes-Benz', model: 'E class', logo: 'mercedesbenz', slug: 'mercedes-benz-e-class',
    aliases: ['E 200', 'E 300'], displayModel: 'E-Class',
    variants: [['E 200 Avantgarde', 2189, 85], ['E 200 Exclusive', 2689, 85], ['E 300 AMG', 3259, 85]],
    source: 'Mercedes-Benz Việt Nam · Bảng giá bán lẻ đề xuất tháng 10/2026',
    context: 'Hai bản E 200 cũng có giá khác nhau. Nếu chỉ gửi tên E 200 khi báo phí, bạn có thể nhận một ví dụ tính trên giá trị của phiên bản khác.',
    heading: 'E-Class sửa ở đại lý Mercedes-Benz cần đối chiếu khoản nào?',
    advice: 'Hỏi rõ quyền lựa chọn xưởng và việc tính khấu hao khi thay phụ tùng. Nếu xe có gói AMG, mâm hoặc trang bị thêm, ghi đúng cấu hình và gửi hồ sơ để kiểm giá trị được ghi trên đơn.',
    question: 'Phí chênh bao nhiêu giữa hai bản E 200 nếu cùng dùng 0,85%?',
    answer: 'Theo hai mốc giá tham khảo trong bảng, chênh 500 triệu đồng số tiền bảo hiểm thì phí dự tính chênh 4.250.000 đồng/năm.',
    banner: ['SO PHÍ E 200 VÀ E 300', 'KIỂM ĐIỀU KIỆN CHỌN XƯỞNG VÀ PHỤ TÙNG'],
  },
  {
    brand: 'Subaru', model: 'Crosstrek', logo: 'subaru', slug: 'subaru-crosstrek',
    variants: [['2.0 i-S EyeSight MY24', 1098, 85], ['2.0 i-S EyeSight e-Boxer Hybrid MY24', 1268, 85]],
    source: 'Subaru Việt Nam · Giá niêm yết MY24 trong bảng Crosstrek tháng 09/2026',
    context: 'Ví dụ dùng giá niêm yết của hai bản MY24 được hãng công bố trong tháng 09/2026. Nếu mua lại hoặc nhận báo giá có ưu đãi khác, hãy thay bằng số tiền bảo hiểm được đề xuất cho xe của mình.',
    heading: 'Crosstrek e-Boxer cần kê khai gì khi nhận báo giá?',
    advice: 'Ghi rõ bản xăng hay e-Boxer và nhờ tư vấn viên xác nhận phạm vi bộ pin hybrid. Nếu thường đi đường ngập, kiểm tra điều khoản hư hỏng động cơ do nước và mức khấu trừ tương ứng.',
    question: 'Có nên lấy giá ưu đãi của đại lý làm số tiền bảo hiểm Crosstrek?',
    answer: 'Bạn có thể gửi báo giá hoặc hóa đơn của đại lý cho PVI cùng năm sản xuất và phiên bản. Phép tính dùng số tiền bảo hiểm được chấp thuận trên chào phí.',
    banner: ['SO PHÍ CROSSTREK XĂNG VÀ E-BOXER', 'HỎI PHẠM VI BẢO HIỂM PIN HYBRID'],
  },
  {
    brand: 'VinFast', model: 'VF 6', logo: 'vinfast', slug: 'vinfast-vf-6',
    variants: [['VF 6 mới Comfort', 646, 128], ['VF 6 mới Premium', 715, 119]],
    source: 'VinFast · Giá bán đề xuất kèm pin cho VF 6 mới từ 12/11/2026',
    context: 'Comfort ở mốc 646 triệu và Premium ở 715 triệu nên đi qua ngưỡng 700 triệu. Thử từng phiên bản để thấy vì sao tỷ lệ thấp hơn vẫn có thể cho tổng phí cao hơn.',
    heading: 'VF 6 cần hỏi gì về pin và động cơ điện?',
    advice: carElectricTerms,
    question: 'VF 6 Premium có tỷ lệ thấp hơn Comfort thì phí có thấp hơn không?',
    answer: 'Ở hai giá hãng trong ví dụ, Comfort tính 8.268.800 đồng còn Premium tính 8.508.500 đồng mỗi năm, vì Premium có số tiền bảo hiểm cao hơn.',
    banner: ['SO PHÍ VF 6 COMFORT VÀ PREMIUM', 'KIỂM KÊ KHAI PIN VÀ ĐỘNG CƠ ĐIỆN'],
  },
  ...moreModelFeeData,
  ...additionalModelFeeData,
  ...remainingModelFeeData,
  ...individualModelFeeData,
  ...mainstreamModelFeeData,
  ...vinfastBusinessArticles,
  ...toyotaHyundaiModels,
  ...mercedesNewModels,
  ...bmwAudiModels,
];

const feeText = (rate, value) => `${rate === carFeeBands.at(-1).rate ? 'Chỉ từ ' : ''}${money(carFeeAtRate(value * 1_000_000, rate))} đồng/năm`;
export const carFeeModelAnchor = (label) => label.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');

const passenger = tndsVehicleClasses.find(({ id }) => id === 'passenger');
const privateRows = passenger.usages.find(({ id }) => id === 'private').rows;
const tndsExamples = privateRows.slice(0, 2);
const tndsLink = '/baohiemoto/phibaohiemdansuchitiet/';
const tndsSource = 'Phụ lục I mục IV, Nghị định 67/2023/NĐ-CP, hợp nhất tại Văn bản 64/2026/VBHN-NĐ-BTC ngày 05/11/2026';
const tndsVatPercent = Math.round(VAT_RATE * 100);

function renderModelTnds(name, variant, pic, illustration) {
  const [belowSix, sixToEleven] = tndsExamples;
  const [label, value, rate] = variant || [];
  const physicalFee = rate ? carFeeAtRate(value * 1_000_000, rate) : null;
  const photoAlt = 'Ngoại thất ' + illustration.model;
  const photo = pic(illustration.asset, { w: 1200, h: 630, alt: photoAlt, sizes: '(max-width:820px) 92vw, 760px' });
  const rows = tndsExamples.map(({ label, baseFee }) => `<tr><th scope="row">${esc(label)}</th><td>${money(baseFee)}</td><td>${money(feeWithVat(baseFee) - baseFee)}</td><td>${money(feeWithVat(baseFee))}</td></tr>`).join('');
  const totals = physicalFee ? `<p><strong>Tình huống tính thử cho ${esc(name)}.</strong> Nếu dùng mốc ${money(value)} triệu đồng ở dòng “${esc(label)}” trong bảng vật chất và hồ sơ áp dụng ${carFeeText(rate)}, phí vật chất dự tính là ${money(physicalFee)} đồng. Cộng TNDS theo biểu nếu xe đăng ký dưới 6 chỗ, không kinh doanh vận tải, hai khoản dự tính là <strong>${money(physicalFee + feeWithVat(belowSix.baseFee))} đồng cho 12 tháng</strong>. VAT đã tính trong phần TNDS. Thuế và phụ phí của phần vật chất đối chiếu trên chào phí.</p>`
    : '<p>Để dự trù tổng tiền cho một năm, cộng khoản TNDS theo số chỗ và công năng với phí vật chất được PVI báo riêng. Kiểm tra thuế và quyền lợi mua thêm trước khi so tổng tiền.</p>';
  return `<h2 id="phi-tnds-bat-buoc">Bảo hiểm TNDS bắt buộc cho ${esc(name)} bao nhiêu?</h2>
<p>Nếu đăng ký dưới 6 chỗ và không kinh doanh vận tải, phí TNDS theo biểu là <strong>${money(feeWithVat(belowSix.baseFee))} đồng/năm</strong>. Nếu đăng ký từ 6 đến 11 chỗ, cùng công năng, mức theo biểu là <strong>${money(feeWithVat(sixToEleven.baseFee))} đồng/năm</strong>. Hai mức đã gồm VAT ${tndsVatPercent}%.</p>
<div class="kb-table" tabindex="0" aria-label="Phí TNDS bắt buộc một năm"><table><caption>Xe không kinh doanh vận tải · đồng/năm</caption><thead><tr><th scope="col">Số chỗ theo đăng ký</th><th scope="col">Phí cơ bản</th><th scope="col">VAT ${tndsVatPercent}%</th><th scope="col">Tổng phí</th></tr></thead><tbody>${rows}</tbody></table></div>
<p>Căn cứ ${tndsSource}. Khi so giá, dùng số chỗ và mục đích sử dụng ghi trong hồ sơ xe. Xe kinh doanh vận tải hoặc taxi có nhóm tra riêng. Điều 8 quy định trường hợp điều chỉnh phí theo lịch sử bồi thường của xe hoặc lịch sử gây tai nạn của chủ xe.</p>
${totals}
<p><a class="kb-link" href="${tndsLink}">Tra biểu phí TNDS theo loại xe và công năng</a>.</p>
<figure class="kb-photo kb-doc">${photo}<figcaption>Hình ảnh minh họa: ${esc(illustration.model)}.</figcaption></figure>`;
}
export const modelFeeArticles = models.map((data) => {
  const { brand, model, logo, aliases = [], variants, slug, source, context, heading, advice, question, answer } = data;
  const name = data.fullName || brand + ' ' + (data.displayModel || model);
  const mercedes = brand === 'Mercedes-Benz';
  const workshop = mercedes ? mercedesWorkshop : data.workshop || (data.market2020 ? mainstreamWorkshopEvidence[brand] : null);
  const id = 'bao-hiem-vat-chat-' + slug;
  const title = `Phí bảo hiểm vật chất ${name} bao nhiêu?`;
  const mercedesSeoTitle = `Bảo hiểm ${name} | Phí và xưởng PVI`;
  const business = isVinfastElectric(brand, model) && !data.archiveFromListing;
  const businessDefault = business && isVinfastBusinessDefault(brand, model);
  const [, firstValue, firstRate] = variants[0] || [];
  const reviewOnly = Boolean(data.reviewOnly || data.commercial || data.profile?.startsWith('used') || data.profile === 'service');
  const electric = isVinfastElectric(brand, model) || data.profile?.includes('electric');
  const reviewLabel = data.commercial ? 'Xe cần báo phí theo phân loại và công năng' : data.profile === 'service'
    ? 'Xe cần báo phí theo mục đích sử dụng' : reviewOnly ? 'Hồ sơ cần thẩm định riêng' : 'Xe kinh doanh, trên 3 năm hoặc tỷ lệ bồi thường cao';
  const example = businessDefault && firstValue ? feeText(vinfastBusinessRate, firstValue) : firstRate ? feeText(firstRate, firstValue) : 'Liên hệ chuyên viên để được báo phí';
  const feeLead = businessDefault
    ? `Phí bảo hiểm vật chất ${name} dùng kinh doanh là 1,4% số tiền bảo hiểm cho 12 tháng, có bảo hiểm pin. ${data.overview ? 'Bảng dưới có mức riêng cho Limo Green.' : `Với số tiền bảo hiểm ${money(firstValue)} triệu đồng, phí dự tính là ${example}.`}`
    : business ? `Tra phí bảo hiểm ${name} theo phiên bản và mục đích sử dụng. Xe chạy kinh doanh tính 1,4% số tiền bảo hiểm cho 12 tháng, có bảo hiểm pin. Bảng dưới cho phép nhập giá trị thực tế của xe.`
    : data.verifiedOn && firstRate
    ? `Nếu số tiền bảo hiểm ${name} được chấp thuận là ${money(firstValue)} triệu đồng và hồ sơ áp dụng ${carFeeText(firstRate)} cho 12 tháng, phí vật chất tính thử là ${money(carFeeAtRate(firstValue * 1_000_000, firstRate))} đồng. Xem bảng theo phiên bản, quyền lợi cần hỏi, điều kiện chọn xưởng và cách so báo giá.`
    : firstRate
    ? `Xem phí dự tính cho ${name} theo giá trị bảo hiểm và phiên bản. Với mốc ${money(firstValue)} triệu đồng, phí tham khảo là ${example.toLowerCase()} nếu hồ sơ đủ điều kiện.`
    : data.editorial ? context : `Xem giá hãng, điều khoản và hồ sơ cần gửi để được báo phí bảo hiểm ${name}. Mốc ${money(firstValue)} triệu đồng trong bài cần được báo phí riêng.`;
  const lead = mercedes
    ? `PVI liên kết với hệ thống xưởng Mercedes-Benz chính hãng. ${firstRate ? `Với số tiền bảo hiểm ${money(firstValue)} triệu đồng, phí ${name} tham khảo ${example.toLowerCase()} nếu hồ sơ đủ điều kiện.` : 'Gửi hồ sơ xe để tra phí theo phiên bản và xác nhận quyền chọn xưởng, phạm vi bảo lãnh theo hợp đồng.'}`
    : feeLead;
  const mercedesDescription = electric
    ? `Tính phí bảo hiểm ${name} và xem khi nào PVI bồi thường pin cao áp, loại trừ nào áp dụng và cách xác nhận xưởng liên kết.`
    : `Tra phí bảo hiểm ${name} theo phiên bản. Xem xưởng Mercedes-Benz liên kết với PVI và cách xác nhận bảo lãnh trước khi sửa xe.`;
  const cover = 'phi-bao-hiem-' + slug + '-minh-hoa';
  const [coverWidth, coverHeight] = [1200, 630];
  const illustration = data.illustrationModel ? { model: data.illustrationModel, asset: `phi-bao-hiem-${slug}-ngoai-that` } : null;
  if (data.includeTnds && !illustration) throw new Error(`Thiếu ảnh riêng đúng mẫu cho ${name}`);
  if (illustration) {
    for (const asset of [cover, illustration.asset]) {
      for (const size of ['', '-480', '-800']) {
        const file = new URL(`../../dist/assets/${asset}${size}.webp`, import.meta.url);
        if (!existsSync(file)) throw new Error(`Thiếu ảnh ${asset}${size}.webp của ${name}`);
      }
    }
  }
  const photoCredit = photoCredits[slug];
  const alt = illustration ? `Hình ảnh minh họa ${illustration.model}`  : photoCredit ? `${name} trên ảnh bìa bài phí bảo hiểm PVI` : `Ảnh minh họa ${name} tại khu tiếp nhận dịch vụ`;
  const caption = illustration ? `Hình ảnh minh họa: ${illustration.model}.`  : `Hình ảnh minh họa: ${name}.${photoCredit ? ' Nguồn ảnh: ' + photoCredit + '.' : ''}`;
  const post = {
    slug: id, path: '/kien-thuc/bao-hiem-o-to/' + id + '/', date: data.published || data.updated || data.verifiedOn || '2026-11-27',
    dateText: data.published ? data.published.split('-').reverse().join('/') : data.updated ? '28/11/2026' : data.verifiedOn ? data.verifiedOn.split('-').reverse().join('/') : '27/11/2026',
    ...(business && !data.updated ? {updated:'2026-11-28'} : {}),
    cat: 'Kiến thức · Bảo hiểm vật chất xe', title, lead, image: '/assets/' + cover + '.webp',
    imageWidth: coverWidth, imageHeight: coverHeight, alt, readMin: electric ? 5 : 4,
    noindex: Boolean(data.archiveFromListing),
  };
  const article = {
    data, brand, model, aliases, post, cover, internalLinksOnly: true,
    crumb: 'Bảo hiểm vật chất xe',
    ...(data.includeTnds ? { crumbs: [['Kiến thức', '/kien-thuc/'], ['Bảo hiểm ô tô', '/kien-thuc/bao-hiem-o-to/']] } : {}),
    hero: { name: cover, w: coverWidth, h: coverHeight, besideTitle: true, download: !illustration && !photoCredit, caption },
    seo: {
      title: mercedes ? (mercedesSeoTitle.length <= 60 ? mercedesSeoTitle : `Phí bảo hiểm ${name} PVI`) : title,
      description: data.includeTnds ? `Tra phí vật chất và TNDS bắt buộc cho ${name}. Xem phí theo giá trị xe, số chỗ và cách kiểm tra báo giá, điều kiện chọn xưởng.` : mercedes ? mercedesDescription : business ? `Tính phí bảo hiểm ${name}. Xe điện VinFast kinh doanh áp dụng mức 1,4% có bảo hiểm pin theo điều khoản PVI.` : electric ? `Tính phí bảo hiểm ${name}. Xem khi nào pin cao áp được bồi thường, các loại trừ và quyền lợi mô-tơ do nước.` : data.workshop ? `Tra phí bảo hiểm ${name} theo giá trị xe và xem cách xác nhận điều khoản, xưởng sửa chữa với PVI.` : `Tra phí bảo hiểm ${name} theo giá trị xe, xem các điều khoản và cách xác nhận xưởng ${brand} trong chương trình liên kết PVI.`,
    },
    leadHighlight: mercedes ? 'PVI liên kết với hệ thống xưởng Mercedes-Benz chính hãng' : undefined,
    stylesheet: '/santa-fe-fee.css',
    script: '/santa-fe-fee.js',
    tocOptions: { startOpen: false, label: 'Tóm tắt nội dung' },
    toc: [['bang-tinh-phi', 'Bảng tính phí'], ...(data.includeTnds ? [['phi-tnds-bat-buoc', 'Phí TNDS bắt buộc']] : []), ['dieu-khoan', 'Điều khoản cần kiểm tra'], ['pin-cao-ap', 'Khi nào bồi thường pin'], ['pin-loai-tru', 'Các loại trừ về pin'], ['pin-va-mo-to-do-nuoc', 'Pin và mô-tơ khi ngập nước'], ['xuong-lien-ket', 'Kiểm tra xưởng']],
    faqs: [...(data.verifiedOn ? [] : [{ question, answer }]), ...(data.verifiedOn ? [{ question: `Mức tính thử cho ${name} đã là số tiền phải thanh toán chưa?`, answer: 'Mức trong bảng dùng để dự trù theo số tiền bảo hiểm và tỷ lệ minh họa. Hãy dùng chào phí theo đúng xe để kiểm tra số tiền thanh toán, thuế GTGT, các quyền lợi mua thêm và mức khấu trừ. Phí phát hành theo hồ sơ được PVI chấp thuận.' }] : []), ...(mercedes ? [
      { question: 'Mua bảo hiểm PVI có được đưa xe vào xưởng Mercedes-Benz không?', answer: mercedesWorkshop[0] },
    ] : []), ...(business ? [
      { question: `Mức 1,4% có bảo hiểm pin ${name} không?`, answer: vinfastBusinessTerms },
    ] : []), ...(electric ? [
      { question: `Pin ${name} tự cháy khi đang sạc có được bảo hiểm không?`, answer: 'Pin tự phát sự cố thuộc nhóm loại trừ. Nếu xe cháy khi đang sạc, cần giám định để biết nguồn cháy và đối chiếu điều khoản pin đang áp dụng trên hồ sơ.' },
    ] : []), ...(data.editorial ? [
      { question: `Cần gửi thông tin nào để nhận báo phí bảo hiểm ${name}?`, answer: `Gửi đăng ký, năm sản xuất, phiên bản, mục đích sử dụng và ảnh hiện trạng. ${electric ? 'Với xe điện, gửi giấy tờ ghi nhận bộ pin cùng hồ sơ xe. ' : ''}Nếu đã có hợp đồng trước đó, bổ sung lịch sử bồi thường và tên xưởng muốn chọn để PVI kiểm tra.` },
      { question: `Khi nào cần xác nhận xưởng cho ${name}?`, answer: `Hỏi trước khi mua nếu bạn có xưởng muốn chọn. Gửi tên cơ sở, địa chỉ và phiên bản xe để đối chiếu việc tiếp nhận, khả năng sửa chữa và các điều kiện bảo lãnh trên báo giá.` },
    ] : [])],
    sources: [
      ...(data.includeTnds ? [[tndsSource, '', 'Chính phủ và Bộ Tài chính · đối chiếu ngày 09/12/2026']] : []),
      [source, '', data.verifiedOn ? 'Đối chiếu ' + data.verifiedOn.split('-').reverse().join('/') : data.published ? (mercedes ? 'Đối chiếu 30/11/2026' : 'Đối chiếu 29/11/2026') : 'Đối chiếu 27/11/2026'],
      [workshop ? 'Tỷ lệ phí tham khảo' : 'Tỷ lệ phí tham khảo và chương trình liên kết', '', 'Thông tin do PVI Thành Đô cung cấp'],
      ...(workshop ? [[workshop[1], '', mercedes ? 'Đối chiếu 30/11/2026' : data.published ? 'Đối chiếu 29/11/2026' : 'Đối chiếu 27/11/2026']] : []),
      ...(electric ? [['Quy tắc Bảo hiểm tự nguyện xe ô tô, Điều 12–13', '', 'Tổng công ty Bảo hiểm PVI, Quyết định 500/QĐ-PVIBH năm 2025'], ['Các điều khoản bổ sung ĐKBS 008 và 019', '', 'Bản tham chiếu kèm Quyết định 114/QĐ-PVIBH']] : []),
    ],
    disclaimer: 'Phép tính dùng để dự trù phí 12 tháng. Thuế, phí bổ sung, quyền lợi và điều kiện bảo lãnh theo báo giá và hợp đồng được PVI chấp thuận.',
    body({ pic }) {
      return `
<h2 id="bang-tinh-phi">Tính thử phí cho ${esc(name)}</h2>
<p>${esc(context)}</p>
<!-- Thông tin giá được hiển thị khi có nguồn cho đúng phiên bản. -->
${variants.length ? `<div class="kb-table"><table aria-label="Ví dụ phí theo phiên bản">
<thead><tr><th scope="col">Phiên bản</th><th scope="col">Giá tham khảo</th>${businessDefault ? '' : '<th scope="col">Phí 12 tháng</th>'}${business ? '<th scope="col">Kinh doanh · 1,4% có pin</th>' : ''}</tr></thead>
<tbody>${variants.map(([label, value, rateOrSlug]) => {
  const rate = data.overview ? null : rateOrSlug;
  const labelHtml = data.overview ? `<a class="kb-link" href="/kien-thuc/bao-hiem-o-to/bao-hiem-vat-chat-${esc(rateOrSlug)}/">${esc(label)}</a>` : esc(label);
  const personalFee = rate ? `${carFeeText(rate)} · ${feeText(rate, value)}` : label.includes('Green') && business ? 'Xem cột kinh doanh' : 'Hỏi báo phí theo hồ sơ';
  return `<tr><th scope="row">${labelHtml}</th><td>${money(value)} triệu</td>${businessDefault ? '' : `<td>${personalFee}${rate === 153 ? ' · 3 điều khoản' : ''}</td>`}${business ? `<td>${rateOrSlug === "vinfast-limo-green" ? 'Xem mức phí riêng trong bài Limo Green' : feeText(vinfastBusinessRate, value)}</td>` : ''}</tr>`;
}).join('')}</tbody>
</table></div>` : '<p>Nhập số tiền muốn tham gia bảo hiểm nếu đã có giá trị tham chiếu. PVI sẽ xem giá trị, ảnh hiện trạng và giấy tờ xe trước khi gửi báo phí.</p>'}
${data.checks ? `<div class="kb-table"><table aria-label="Thông tin cần chuẩn bị theo mẫu xe"><thead><tr><th scope="col">Mẫu xe</th><th scope="col">Kiểm trước khi hỏi phí</th></tr></thead><tbody>${Object.entries(data.checks).map(([label, note]) => `<tr id="xe-${carFeeModelAnchor(label)}"><th scope="row">${esc(label)}</th><td>${esc(note)}</td></tr>`).join('')}</tbody></table></div>` : ''}
${data.market2020 ? `<p>Nguồn giá tham khảo: ${esc(source)}.</p>` : ''}
<p>${business ? esc(vinfastBusinessTerms) : 'Giá xe là mốc để tính thử. Khi có số tiền bảo hiểm được chấp thuận, dùng số đó nhân tỷ lệ. Bảng áp dụng tham khảo cho xe mới hoặc sử dụng đến 3 năm, hồ sơ đủ điều kiện.'}</p>
${data.verifiedOn ? `<p>Mức trong bảng là phép tính theo mốc tham khảo của công cụ PVI Thành Đô. Giá hãng công bố là dữ liệu để thử số tiền bảo hiểm. Khi chốt hợp đồng, yêu cầu tách phí vật chất, thuế GTGT, phụ phí điều khoản bổ sung và mức khấu trừ. Xe trên 3 năm, xe kinh doanh hoặc từng có bồi thường cần gửi hồ sơ để nhận phương án riêng.</p>` : ''}
${business && !businessDefault ? '<p>Cột phí xe cá nhân áp dụng tham khảo cho xe mới hoặc sử dụng đến ba năm, hồ sơ đủ điều kiện. Khai đúng mục đích để chọn biểu phí.</p>' : ''}
<div class="santa-fe-fee" data-car-fee-calculator>
  <label for="model-fee-profile">Hồ sơ xe</label>
  <select id="model-fee-profile">${reviewOnly || businessDefault ? '' : '<option value="standard">Xe mới hoặc sử dụng đến 3 năm</option>'}<option value="review"${reviewOnly && business && !businessDefault ? ' selected' : ''}>${business ? 'Xe cần thẩm định riêng' : reviewLabel}</option>${business ? `<option value="${vinfastBusinessProfile}" data-rate="${vinfastBusinessRate}"${businessDefault ? ' selected' : ''}>${vinfastBusinessLabel}</option>` : ''}</select>
  <label for="model-fee-value">Số tiền bảo hiểm (triệu đồng)</label>
  <input id="model-fee-value" type="number" inputmode="decimal" min="1" step="any" required${firstValue ? ` value="${firstValue}"` : ''}>
  <p class="santa-fe-estimate"><strong>Phí dự tính:</strong> <output for="model-fee-value model-fee-profile">${example}</output></p>
${businessDefault ? '' : `<details><summary>Xem bốn mốc tỷ lệ phí${business ? ' xe cá nhân' : ''}</summary><div class="kb-table"><table><thead><tr><th scope="col">Số tiền bảo hiểm</th><th scope="col">Tỷ lệ phí</th></tr></thead><tbody>${carFeeRows()}</tbody></table></div></details>`}
</div>
${data.includeTnds ? renderModelTnds(name, variants[0], pic, illustration) : ''}
<h2 id="dieu-khoan">${esc(data.verifiedOn ? question : heading)}</h2>
<p>${esc(advice)}</p>
${electric && !business ? `<p>${esc(carElectricTerms)}</p>` : ''}
${electric ? `
<h2 id="pin-cao-ap">Khi nào PVI xem xét bồi thường pin ${esc(name)}?</h2>
<p>PVI có thể bồi thường pin cao áp nếu đã nhận bảo hiểm cho pin và thiệt hại do sự kiện thuộc phạm vi hợp đồng. Ví dụ, một cú va chạm làm hỏng gầm và bộ pin cùng lúc. Bản ĐKBS 019 công khai kèm Quyết định 114 yêu cầu pin đang lắp trên xe và hư cùng lúc, cùng nguyên nhân với bộ phận khác trong cùng vụ tai nạn.</p>
<h2 id="pin-loai-tru">Những trường hợp hỏng pin nào bị loại trừ?</h2>
<p>Pin tự cháy, tự nổ, quá tải hoặc đoản mạch thuộc nhóm loại trừ. Các trường hợp khác gồm hao mòn tự nhiên, lỗi sản xuất, thiết bị không tương thích, thao tác sai hướng dẫn kỹ thuật, pin đã tháo khỏi xe hoặc hồ sơ khai báo pin thiếu thông tin. Kiểm tra nguyên nhân ghi nhận sau giám định và điều khoản áp dụng.</p>
<h2 id="pin-va-mo-to-do-nuoc">Xe điện ngập nước thì xem điều khoản nào?</h2>
<p>ĐKBS 008 trong tài liệu của PVI đề cập đến thiệt hại mô-tơ do nước khi người lái vô ý đi vào vùng ngập. Nếu pin cũng hỏng, giám định riêng nguyên nhân phần pin. Hỏi rõ giá trị được bảo hiểm, mức khấu trừ pin từng vụ và cách tính nếu phải thay mới.</p>
<p><a class="kb-link" href="${evFeePath}">Xem bảng phí xe điện và điều kiện bồi thường bộ pin cao áp</a>.</p>` : ''}
${business && !data.overview ? `<p><a class="kb-link" href="${vinfastBusinessRelated.href}">${vinfastBusinessRelated.text}</a>.</p>` : ''}
${data.editorial && !illustration && !photoCredit ? `<figure><img src="/assets/${cover}-800.webp" width="800" height="420" alt="${esc(alt)}" loading="lazy" decoding="async"><figcaption>Hình ảnh minh họa: ${esc(name)} tại khu tiếp nhận dịch vụ.</figcaption></figure>` : ''}
${data.verifiedOn ? `<h2 id="so-bao-gia">So hai báo giá bảo hiểm ${esc(name)} thế nào?</h2>
<p>Đối chiếu cùng số tiền bảo hiểm, điều khoản, thời hạn và mức khấu trừ. Nếu gói rẻ hơn đi kèm mức tự trả cao hơn, so riêng chi phí có thể phải trả khi sửa. Với xe đang tái tục, gửi giấy chứng nhận cũ và ghi rõ các thay đổi về người sử dụng, công năng, trang bị và địa điểm sửa dự kiến.</p>
<ol><li>Kiểm phiên bản trên đăng ký hoặc hóa đơn và ghi năm sản xuất. Xe mua lại cần ảnh hiện trạng và số km để chuyên viên xem xét.</li><li>Yêu cầu tách phí vật chất khỏi các khoản như bảo hiểm TNDS và quyền lợi bổ sung. Ghi cụ thể thời hạn, thuế và mức tự trả từng trường hợp.</li><li>Giữ báo giá và điều khoản. Khi nhận giấy chứng nhận, đối chiếu lại số tiền bảo hiểm, biển số hoặc số khung, thời gian hiệu lực, xưởng và quyền lợi đã chọn.</li></ol>` : ''}
<h2 id="xuong-lien-ket">${mercedes ? 'Bảo hiểm PVI có liên kết với xưởng Mercedes-Benz nào?' : data.workshop ? `Cách xác nhận xưởng sửa chữa ${esc(brand)} với PVI` : `Kiểm tra xưởng ${esc(brand)} liên kết với PVI`}</h2>
<p>${workshop ? esc(workshop[0]) : `PVI đã ký hợp tác với ${esc(brand)} theo thông tin từ PVI Thành Đô. Nếu muốn sửa tại một cơ sở cụ thể, gửi tên và địa chỉ xưởng để chuyên viên kiểm tra cơ sở tiếp nhận, điều kiện bảo lãnh và quyền lợi sửa chữa trên báo giá.`}</p>
${workshop ? '<p><a class="kb-link" href="/tin-tuc/gara-lien-ket-bao-hiem-pvi/">Tra cứu danh sách gara liên kết PVI</a>.</p>' : ''}
<p>Để nhận báo phí, chuẩn bị phiên bản, năm sản xuất, mục đích sử dụng, hồ sơ bồi thường kỳ trước nếu có và tên xưởng muốn chọn. Xem <a class="kb-link" href="/san-pham/bao-hiem-vat-chat-xe/">quyền lợi bảo hiểm vật chất xe PVI</a>.</p>`;
    },
  };
  return slug === 'vinfast-limo-green' ? customizeLimoGreen(article) : article;
});
