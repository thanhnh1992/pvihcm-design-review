// Bản đăng lại của thư viện Kiến thức chung tại baohiempvi-vn.com.
export const videoUrl = "https://youtu.be/MfQvfbZxe34";
const videoId = new URL(videoUrl).pathname.slice(1);
export const script = '/vcx/yt.js';

export const post = {
  "slug": "lich-su-nganh-bao-hiem",
  "path": "/kien-thuc/lich-su-nganh-bao-hiem/",
  "title": "Lịch sử ngành bảo hiểm: Từ những chuyến tàu đến bảo hiểm hiện đại",
  "lead": "Một chuyến tàu mất tích có thể cuốn theo hàng hóa và vốn liếng của cả chuyến buôn. Từ nhu cầu san sẻ tổn thất đó, bảo hiểm hàng hải dần hình thành. Trong video này, Bảo hiểm PVI Thành Đô HCM đưa bạn từ những hợp đồng hàng hải tại Ý đến các quỹ tương trợ và hội bảo hiểm của giới đi biển tại Anh.",
  "date": "2026-11-29",
  "dateText": "29/11/2026",
  "cat": "Kiến thức chung · Lịch sử bảo hiểm",
  "readMin": 3,
  "image": "/assets/lich-su-nganh-bao-hiem-bia.webp",
  "imageWidth": 1280,
  "imageHeight": 720,
  "alt": "Bìa video Lịch sử ngành bảo hiểm với minh họa thuyền buồm giữa sóng lớn và ba mốc 1343, 1688, 1838.",
  "canonical": "https://www.baohiempvi-vn.com/kien-thuc/lich-su-nganh-bao-hiem"
};

export const hero = { name: 'lich-su-nganh-bao-hiem-bia', w: post.imageWidth, h: post.imageHeight, caption: "Ảnh bìa video Lịch sử ngành bảo hiểm, minh họa những chuyến biển và ba mốc 1343, 1688, 1838." };
export const crumb = 'Lịch sử bảo hiểm';
export const seo = { title: `${post.title} | PVI Thành Đô`, description: "Bảo hiểm bắt nguồn từ đâu? Xem video PVI Thành Đô kể về hợp đồng hàng hải ở Genoa năm 1343, quán cà phê Lloyd năm 1688 và thảm kịch Clovelly năm 1838." };
export const toc = [];
export const renderHero = (pic, sizes) => `
<figure class="kb-hero kb-video-embed">
  <button type="button" class="yt-play" data-yt="${videoId}" data-title="Lịch sử ngành bảo hiểm" aria-label="Phát video lịch sử ngành bảo hiểm">
    ${pic(hero.name, { w: hero.w, h: hero.h, alt: post.alt, sizes, eager: true })}
    <span aria-hidden="true">▶</span>
  </button>
  <figcaption>${hero.caption} · <a class="kb-link" href="${videoUrl}" rel="nofollow noopener noreferrer">Xem video Lịch sử ngành bảo hiểm trên YouTube</a></figcaption>
</figure>
`;

export const body = () => `
<h2 id="1343">1343 · Một hợp đồng bảo hiểm hàng hải còn lưu ở Genoa</h2>
<p>Các nhà nghiên cứu xác định một hợp đồng hàng hải được công chứng tại Genoa, Ý, vào ngày 18/3/1343. Đây là một trong những chứng cứ sớm còn lưu về cách thương nhân thỏa thuận trước việc chia sẻ tổn thất khi vận chuyển bằng đường biển.</p>
<h2 id="1688">1688 · Quán cà phê Edward Lloyd ở Luân Đôn</h2>
<p>Năm 1688 là lần đầu quán cà phê Edward Lloyd xuất hiện trong tư liệu báo chí. Thương nhân, chủ tàu và người nhận bảo hiểm gặp nhau tại đây để trao đổi tin tàu thuyền. Thông tin về con tàu, hành trình và hàng hóa giúp họ đánh giá rủi ro trước khi nhận bảo hiểm.</p>
<h2 id="1747">1747 · Quỹ hỗ trợ thủy thủ thương mại tại Anh</h2>
<p>Một đạo luật của Anh lập quỹ trợ giúp những thủy thủ thương mại bị mất khả năng lao động. Quỹ được tài trợ bằng các khoản khấu trừ từ tiền lương của thủy thủ, một ví dụ về việc đóng góp đều đặn để hỗ trợ những người gặp nạn.</p>
<h2 id="1838">1838 · Thảm kịch của ngư dân Clovelly</h2>
<p>Một trận bão tháng 10/1838 làm 21 ngư dân làng Clovelly, Anh, thiệt mạng. Mất mát khiến nhiều gia đình mất người nuôi sống và thúc đẩy một sáng kiến tương trợ dành cho người đi biển và gia đình họ.</p>
<h2 id="1839">1839 · Hội tương trợ thủy thủ gặp nạn ra đời</h2>
<p>Shipwrecked Mariners’ Society được thành lập vào tháng 2/1839. Hội hỗ trợ những người đi biển gặp nạn và gia đình bị ảnh hưởng, đem lại một đầu mối trợ giúp sau tai nạn trên biển.</p>
<h2 id="1855">1855 · Hội bảo hiểm tương hỗ hàng hải P&I</h2>
<p>Sự ra đời của Shipowners’ Mutual Protection Society là một mốc trong lịch sử P&I (Protection and Indemnity). Chủ tàu cùng đóng góp vào một hội tương hỗ để san sẻ các nghĩa vụ đối với bên thứ ba, chẳng hạn trách nhiệm liên quan đến va chạm trong phạm vi hội bảo hiểm.</p>
<h2 id="bao-hiem-ngay-nay">Từ chuyến tàu đến quản trị rủi ro ngày nay</h2>
<p>Ngày nay, nguyên tắc san sẻ tổn thất theo thỏa thuận được áp dụng từ một lô hàng xuất nhập khẩu đến những dự án xây dựng lớn. Với một chuyến hàng, câu hỏi là ai chịu tổn thất nếu hàng hư hỏng trên đường. Với một công trình, chủ đầu tư cần tính trước hậu quả tài chính nếu tài sản bị thiệt hại trong quá trình thi công. Hợp đồng bảo hiểm giúp các bên xác định trước những rủi ro có thể chuyển giao.</p>
<h2 id="tu-van-pvi">Tư vấn bảo hiểm PVI Thành Đô HCM</h2>
<p>Bảo hiểm PVI Thành Đô HCM tư vấn bảo hiểm ô tô, cháy nổ bắt buộc, xây dựng và lắp đặt, tài sản, hàng hóa vận chuyển, sức khỏe và con người. Liên hệ <a href="tel:0938072236">0938 072 236</a> hoặc <a href="tel:0918981869">0918 981 869</a>, email <a href="mailto:giadinhpvi@gmail.com">giadinhpvi@gmail.com</a>. Bạn có thể đăng ký kênh từ video để theo dõi các nội dung về bảo hiểm, quản trị rủi ro và bảo vệ tài chính.</p>
<p><a href="/san-pham/bao-hiem-suc-khoe/">Bảo hiểm sức khỏe PVI</a> · <a href="/san-pham/bao-hiem-tai-nan/">Bảo hiểm tai nạn con người PVI</a> · <a href="/">Trang chủ PVI Thành Đô HCM</a></p>
`;

export const related = [
  {
    "title": "Bảo hiểm hàng hóa vận chuyển",
    "href": "/san-pham/hang-hoa-xuat-nhap-khau/",
    "img": "section-hang-hoa",
    "k": "Bảo hiểm PVI",
    "text": "Xem thông tin và nhận tư vấn"
  },
  {
    "title": "Bảo hiểm ô tô",
    "href": "/san-pham/bao-hiem-o-to/",
    "img": "vfw-bac-tong-quan",
    "k": "Bảo hiểm PVI",
    "text": "Xem thông tin và nhận tư vấn"
  },
  {
    "title": "Bảo hiểm cháy nổ bắt buộc",
    "href": "/san-pham/chay-no-bat-buoc/",
    "img": "section-chay-no",
    "k": "Bảo hiểm PVI",
    "text": "Xem thông tin và nhận tư vấn"
  },
  {
    "title": "Bảo hiểm xây dựng và lắp đặt",
    "href": "/san-pham/bao-hiem-cong-trinh/",
    "img": "bai-nghi-dinh-220-2026",
    "k": "Bảo hiểm PVI",
    "text": "Xem thông tin và nhận tư vấn"
  },
  {
    "title": "Bảo hiểm tài sản",
    "href": "/tin-tuc/bao-hiem-tai-san-nha-xuong-binh-duong/",
    "img": "binh-duong-tai-san",
    "k": "Bảo hiểm PVI",
    "text": "Xem thông tin và nhận tư vấn"
  }
];
export const faqs = [
  {
    "question": "Ngành bảo hiểm ra đời từ khi nào?",
    "answer": "Các hình thức san sẻ tổn thất xuất hiện qua nhiều thời kỳ. Một trong những hợp đồng bảo hiểm hàng hải sớm còn lưu được công chứng ở Genoa năm 1343."
  },
  {
    "question": "Vì sao bảo hiểm hàng hải quan trọng trong lịch sử?",
    "answer": "Các chuyến biển tập trung nhiều vốn vào tàu và hàng hóa. Việc thỏa thuận trước cách san sẻ tổn thất giúp thương nhân và chủ tàu dự tính hậu quả tài chính nếu gặp tai nạn."
  }
];
export const sources = [
  [
    "nghiên cứu tư liệu bảo hiểm hàng hải ở Genoa",
    "",
    "Journal of the European Economic Association"
  ],
  [
    "Edward Lloyd và ghi chép năm 1688",
    "",
    "Lloyd’s"
  ],
  [
    "quỹ tương trợ thủy thủ thương mại năm 1747",
    "",
    "The National Archives (Anh)"
  ],
  [
    "Clovelly năm 1838 và sự thành lập hội năm 1839",
    "",
    "Shipwrecked Mariners’ Society"
  ],
  [
    "lịch sử bảo hiểm tương hỗ P&I",
    "",
    "The Shipowners’ Club"
  ]
];
export const disclaimer = 'Nội dung tóm tắt các mốc lịch sử đã đối chiếu nguồn ngày 29/11/2026.';
