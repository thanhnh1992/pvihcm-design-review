import { carFeeBands } from '../car-fee-rates.mjs';

const source = 'Mercedes-Benz Việt Nam, danh mục xe mới, đối chiếu 30/11/2026';
const startingRate = carFeeBands.at(-1).rate;
export const mercedesWorkshop = [
  'Bảo hiểm PVI liên kết với hệ thống xưởng dịch vụ Mercedes-Benz chính hãng theo thông tin của PVI Thành Đô. Khách có thể đề nghị xưởng Mercedes-Benz thuận tiện cho mình. Khi lấy báo giá, gửi tên cơ sở để PVI xác nhận quyền chọn xưởng, phạm vi sửa chữa và điều kiện bảo lãnh theo hợp đồng. Haxaco Võ Văn Kiệt tại TP.HCM là một ví dụ trong danh sách xưởng PVI công bố.',
  'PVI Thành Đô, thông tin liên kết hệ thống Mercedes-Benz và danh sách gara, showroom hợp tác do Bảo hiểm PVI công bố',
];

function mercedes(model, slug, price, context, heading, advice, question, answer, profile) {
  return {
    brand: 'Mercedes-Benz', model, logo: 'mercedesbenz', slug: 'mercedes-benz-' + slug,
    fullName: model.startsWith('Maybach') ? 'Mercedes-' + model : 'Mercedes-Benz ' + model,
    variants: [['Giá khởi điểm hãng công bố', price, startingRate]],
    source, context, heading, advice, question, answer, profile,
    editorial: true, market2020: true, published: '2026-11-30',
    cover: 'tu-van-xe-o-to', genericCover: true,
  };
}

export const mercedesNewModels = [
  mercedes('CLA thuần điện', 'cla-dien', 1590,
    'Danh mục Mercedes-Benz Việt Nam ghi CLA Saloon thuần điện từ 1,59 tỷ đồng. Đây là mốc giá xe mới để tính thử. Khi báo giá, gửi đúng cấu hình và hóa đơn của xe đang mua.',
    'CLA thuần điện cần kê khai gì về pin và cổng sạc?',
    'Ghi thông tin cụm pin cao áp, giá trị cần bảo hiểm và điều khoản áp dụng. Nếu cần bảo hiểm cho bộ sạc rời, hỏi PVI bằng văn bản và kê riêng thiết bị kèm chứng từ.',
    'CLA thuần điện va gầm rồi hiện cảnh báo pin cần làm gì?',
    'Ưu tiên an toàn và liên hệ PVI để phối hợp cứu hộ, giám định. Khi an toàn, lưu ảnh vết va và cảnh báo trên xe. Hỏi xưởng Mercedes-Benz có khả năng kiểm tra pin cao áp.', 'electric'),
  mercedes('G 580 EQ', 'g-580-eq', 7999,
    'Danh mục hãng công bố G-Class thuần điện từ 7,999 tỷ đồng. Báo đúng G 580 EQ và liệt kê phụ kiện đi kèm khi xác định số tiền bảo hiểm.',
    'G 580 EQ dùng ngoài đường nhựa nên xác nhận quyền lợi nào?',
    'Nêu địa bàn vận hành và phụ kiện gắn ngoài. Hỏi phạm vi thiệt hại gầm, cụm pin và mô-tơ điện, cũng như cách gọi cứu hộ và xưởng có khả năng tiếp nhận chiếc xe.',
    'G 580 EQ qua nước sâu có được bồi thường pin không?',
    'PVI cần xác định nguyên nhân, bộ phận hư hỏng và điều khoản. Hỏi riêng quyền lợi mô-tơ do nước và phần bảo hiểm pin. Thông số lội nước của xe không quyết định quyền chi trả.', 'electric'),
  mercedes('Maybach EQS 680 SUV', 'maybach-eqs-680-suv', 7740,
    'Danh mục Mercedes-Benz Việt Nam đưa mốc 7,74 tỷ đồng cho Mercedes-Maybach EQS SUV. Khi khai giá trị, kiểm tra cấu hình xe và tùy chọn ghi trên hóa đơn.',
    'Maybach EQS 680 SUV phải xác nhận gì khi chọn xưởng?',
    'Gửi tên xưởng và hỏi khả năng giám định bộ pin, linh kiện điện áp cao cùng các hạng mục nội thất của đúng phiên bản. Xin xác nhận hạn mức pin và mức khấu trừ mỗi vụ.',
    'Maybach EQS 680 bị va hông gần sàn có nên mở pin để kiểm tra ngay?',
    'Báo PVI trước và theo hướng dẫn của xưởng cùng giám định viên. Lưu ảnh hiện trường nếu an toàn. Việc tháo kiểm tra bộ pin cần được cơ sở đủ năng lực thực hiện.', 'electric'),
  mercedes('Maybach GLS', 'maybach-gls', 8999,
    'Mercedes-Benz Việt Nam công bố giá khởi điểm 8,999 tỷ đồng cho Mercedes-Maybach GLS. Khi so báo giá, thống nhất số tiền bảo hiểm và danh mục tùy chọn có giá trị lớn.',
    'Maybach GLS có trang bị cá nhân hóa cần kê khai gì?',
    'Nộp hóa đơn hoặc cấu hình theo số VIN. Hỏi bộ phận nào được tính trong giá trị xe, hạng mục nào cần kê riêng và điều kiện thay mới phụ tùng của xưởng.',
    'Maybach GLS va chạm phải đặt phụ tùng thì cần xác nhận gì?',
    'Hỏi xưởng về hạng mục sửa chữa, thời gian đặt phụ tùng và quy trình phê duyệt chi phí của PVI. Đối chiếu điều khoản lựa chọn cơ sở sửa chữa và khấu hao khi thay mới.'),
  mercedes('Maybach S-Class', 'maybach-s-class', 8279,
    'Danh mục hãng công bố Mercedes-Maybach S-Class từ 8,279 tỷ đồng. Dùng tên phiên bản và cấu hình theo hóa đơn khi lấy báo giá cho xe cụ thể.',
    'Maybach S-Class PHEV cần hỏi gì về hệ truyền động?',
    'Nếu xe là S 580 e, khai rõ bản hybrid cắm sạc và hỏi riêng quyền lợi của pin cao áp, mô-tơ cùng bộ điều khiển. Yêu cầu chuyên viên ghi điều khoản phù hợp trên báo giá.',
    'Maybach S-Class có thể lấy phí S-Class bản thường để dự trù không?',
    'Hãy tính trên giá trị được ghi nhận của đúng phiên bản Mercedes-Maybach. So thêm quyền chọn xưởng, điều kiện thay mới và phạm vi trang bị cá nhân hóa.'),
  mercedes('AMG SL Roadster', 'amg-sl-roadster', 5899,
    'Danh mục chính hãng ghi Mercedes-AMG SL Roadster từ 5,899 tỷ đồng. Số tiền bảo hiểm của từng xe cần theo cấu hình, đời xe và giá trị được chấp thuận.',
    'AMG SL có cần xác nhận phạm vi bảo hiểm mui xếp?',
    'Hỏi về phạm vi hư hỏng mui và cơ cấu vận hành do tai nạn, chi phí phụ tùng và cơ sở được nhận xe. Nếu mui hỏng do hao mòn hoặc lỗi kỹ thuật, xưởng cần xác định nguyên nhân trước.',
    'Khi báo phí AMG SL có cần ghi gói tùy chọn được đặt riêng?',
    'Có. Gửi cấu hình trên hóa đơn, nhất là các trang bị ảnh hưởng đáng kể đến giá trị xe và chi phí sửa chữa. Yêu cầu ghi rõ phần được nhận bảo hiểm.'),
];
