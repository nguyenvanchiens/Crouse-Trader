// Cấu trúc khóa học: 8 module, 43 bài. Thứ tự trong file là thứ tự học.
// id bài (c6-b1…) giữ nguyên từ bản đầu để không mất tiến độ và liên kết cũ; số hiển thị (3.1…) tính từ vị trí.
// `can`: việc người học làm được sau bài, được bài tập của chính bài đó kiểm tra.
// Phạm vi biên soạn từng bài: research/LESSON-BRIEFS.md
const CURRICULUM = [
  {
    id: 'm1',
    no: 1,
    name: 'Nền móng',
    title: 'Hiểu thị trường trước khi bấm lệnh',
    desc: 'Giá được tạo ra ở đâu, sàn và sổ lệnh vận hành ra sao, phí và trượt giá lấy đi bao nhiêu, pháp lý Việt Nam, và vì sao đa số người giao dịch nhỏ lẻ thua lỗ.',
    outcome: 'Tự lập được hồ sơ trước khi nạp tiền: chọn sàn, chi phí mỗi lệnh, cách giữ tài khoản an toàn và ranh giới pháp lý.',
    lessons: [
      { id: 'c1-b1', title: 'Sự thật về trader nhỏ lẻ: vì sao đa số thua', can: 'Tính được phí và chuỗi thua lấy đi bao nhiêu vốn' },
      { id: 'c1-b2', title: 'Crypto, blockchain và cách giá được hình thành', can: 'Đọc vốn hóa, FDV và phần cung chưa ra thị trường' },
      { id: 'c1-b3', title: 'Sàn giao dịch, sổ lệnh và thanh khoản', can: 'Tính giá khớp trung bình và trượt giá từ một sổ lệnh' },
      { id: 'c1-b4', title: 'Các loại lệnh và phí giao dịch', can: 'Chọn đúng loại lệnh cho từng tình huống và tính phí thật' },
      { id: 'c1-b5', title: 'Bảo mật tài khoản, ví và các chiêu lừa đảo', can: 'Nhận ra kịch bản lừa đảo và xử lý đúng thứ tự khi bị lộ thông tin' },
      { id: 'c1-b6', title: 'Pháp lý và thuế crypto tại Việt Nam', can: 'Xác định mốc 6 tháng, mức thuế và rủi ro pháp lý của chính mình' }
    ]
  },
  {
    id: 'm2',
    no: 2,
    name: 'Đọc biểu đồ',
    title: 'Đọc cấu trúc giá bằng quy tắc',
    desc: 'Nến, đỉnh đáy, xu hướng, vùng giá, khối lượng và vài chỉ báo đủ dùng. Mỗi nhãn "tăng", "giảm", "không rõ" đều có định nghĩa để hai người đọc ra cùng một kết quả.',
    outcome: 'Nhìn một biểu đồ chưa từng thấy và nói được: cấu trúc gì, vùng nào quan trọng, mức giá nào làm nhận định đó sai.',
    lessons: [
      { id: 'c2-b1', title: 'Nến Nhật và khung thời gian', can: 'Đọc một cây nến bằng số và biết lúc nào nó thật sự đóng' },
      { id: 'c2-b2', title: 'Xu hướng và cấu trúc thị trường', can: 'Gắn nhãn tăng, giảm, không rõ và chỉ ra mức làm nhãn đó sai' },
      { id: 'c2-b3', title: 'Hỗ trợ, kháng cự và vùng giá', can: 'Vẽ một vùng có căn cứ và phân biệt phá vỡ thật với phá vỡ giả' },
      { id: 'c2-b4', title: 'Khối lượng giao dịch', can: 'Dùng khối lượng tương đối để xác nhận hoặc nghi ngờ một cú phá vỡ' },
      { id: 'c2-b5', title: 'Đường trung bình động', can: 'Dùng EMA 50 làm bộ lọc và biết khi nào nó vô dụng' },
      { id: 'c2-b6', title: 'RSI, MACD và giới hạn của chỉ báo', can: 'Đọc RSI đúng nghĩa và không vào lệnh chỉ vì "quá mua"' },
      { id: 'c2-b7', title: 'Fibonacci, mô hình giá và phân tích đa khung', can: 'Ghép khung lớn với khung nhỏ và đếm điểm hội tụ' }
    ]
  },
  {
    id: 'm3',
    no: 3,
    name: 'Toán rủi ro',
    title: 'Mỗi lệnh được phép mất bao nhiêu',
    desc: 'Ba bài ngắn nhưng quyết định bạn còn ở lại thị trường hay không: khối lượng từ khoảng dừng lỗ, kỳ vọng từ tỷ lệ thắng và R, và cái giá của mỗi mức sụt giảm.',
    outcome: 'Tính khối lượng một lệnh trong một phút, và biết trước chuỗi thua dài nhất mà tài khoản phải chịu được.',
    lessons: [
      { id: 'c6-b1', title: 'Quy tắc 1% và tính khối lượng lệnh', can: 'Tính khối lượng từ vốn, % rủi ro và khoảng dừng lỗ, có phí' },
      { id: 'c6-b2', title: 'Tỷ lệ R:R, tỷ lệ thắng và kỳ vọng', can: 'Tính kỳ vọng và tỷ lệ thắng hòa vốn của một cách đánh' },
      { id: 'c6-b3', title: 'Drawdown và toán học của thua lỗ', can: 'Chọn mức rủi ro mỗi lệnh từ mức sụt giảm bạn chịu được' }
    ]
  },
  {
    id: 'm4',
    no: 4,
    name: 'Spot',
    title: 'Giao dịch Spot bài bản',
    desc: 'Mua bán tài sản thật, không đòn bẩy. Nơi tốt nhất để tập lập kế hoạch và giữ dừng lỗ trước khi chạm vào futures.',
    outcome: 'Viết được một kế hoạch spot đủ số: mua gì, ở đâu, sai ở đâu, chốt ở đâu, bao nhiêu tiền.',
    lessons: [
      { id: 'c4-b1', title: 'DCA và đầu tư định kỳ', can: 'Tính giá vốn trung bình và đặt điều kiện dừng cho một kế hoạch DCA' },
      { id: 'c4-b2', title: 'Chiến lược swing theo xu hướng', can: 'Lập trọn một lệnh spot từ bối cảnh tới hai mục tiêu' },
      { id: 'c4-b3', title: 'Kế hoạch giao dịch: vào, dừng lỗ, chốt lời', can: 'Đặt dừng lỗ ở nơi ý tưởng sai và viết kế hoạch người khác làm theo được' },
      { id: 'c4-b4', title: 'Quản lý danh mục và phân bổ vốn', can: 'Phân bổ, đo tổng rủi ro khi các coin rơi cùng lúc, và tái cân bằng' }
    ]
  },
  {
    id: 'm5',
    no: 5,
    name: 'Cơ chế futures',
    title: 'Hợp đồng, đòn bẩy, thanh lý, funding',
    desc: 'Cỗ máy bên dưới nút Long và Short. Phần lớn tài khoản cháy vì người giao dịch không tính được bốn con số trong module này.',
    outcome: 'Nhìn một vị thế bất kỳ và tính được đòn bẩy thật, giá thanh lý, chi phí giữ lệnh, và nói nó có sống nổi một cú quét râu nến không.',
    lessons: [
      { id: 'c5-b1', title: 'Futures là gì: perpetual, long và short', can: 'Tính lãi lỗ ròng của lệnh long và short sau phí' },
      { id: 'c5-b2', title: 'Đòn bẩy và ký quỹ: cross và isolated', can: 'Tách đòn bẩy thật khỏi con số trên thanh trượt' },
      { id: 'c5-b3', title: 'Giá đánh dấu, thanh lý và ADL', can: 'Tính giá thanh lý và đòn bẩy tối đa cho một khoảng dừng lỗ' },
      { id: 'c5-b4', title: 'Funding rate, open interest và dữ liệu phái sinh', can: 'Quy chi phí funding ra R trước khi giữ lệnh nhiều ngày' }
    ]
  },
  {
    id: 'm6',
    no: 6,
    name: 'Lệnh futures',
    title: 'Một lệnh futures từ A đến Z',
    desc: 'Trọng tâm của khóa học: khi nào có lý do vào, vào lúc nào, dừng lỗ ở đâu, làm gì khi giá chạy, và bộ quy tắc giữ bạn lại khi cảm xúc lên.',
    outcome: 'Đi trọn một lệnh trên biểu đồ lạ trong phòng luyện: quyết định, tính số, đặt dừng lỗ, quản lý từng nến và không phá quy tắc nào.',
    lessons: [
      { id: 'c5-b5', title: 'Nhận diện setup: khi nào có lý do để vào lệnh', can: 'Chấm điểm một setup và từ chối những cái không đủ điểm' },
      { id: 'c5-b6', title: 'Thời điểm vào lệnh và cách khớp lệnh', can: 'Chọn lúc vào, loại lệnh, và bỏ qua khi đã lỡ' },
      { id: 'c5-b7', title: 'Đặt dừng lỗ đúng chỗ', can: 'Đặt dừng lỗ trên biểu đồ rồi suy ra khối lượng, ký quỹ, thanh lý' },
      { id: 'c5-b8', title: 'Chốt lời và quản lý lệnh đang chạy', can: 'Tính kết quả chốt từng phần và quyết định ở mỗi nến đóng' },
      { id: 'c5-b9', title: 'Bộ quy tắc kỷ luật và quy trình mở lệnh', can: 'Mở lệnh đúng 10 bước và dừng đúng lúc trong một ngày xấu' },
      { id: 'c5-b10', title: 'Những cách cháy tài khoản futures nhanh nhất', can: 'Chỉ ra lỗi trong lịch sử lệnh của người khác và quy tắc chặn nó' },
      { id: 'c5-b11', title: 'Short, phòng hộ và các chiến lược futures khác', can: 'Lập lệnh short có kế hoạch và tính một khoản phòng hộ' },
      { id: 'c5-b12', title: 'Futures vốn nhỏ: đánh lệnh 10–20 USDT mà không cháy tài khoản', can: 'Lập lệnh nhỏ qua được mức tối thiểu của sàn, hoặc biết khi nào phải bỏ' },
      { id: 'c5-b13', title: 'Lệnh vừa và lệnh lớn: từ 100 đến trên 1.000 USDT', can: 'Giới hạn tổng rủi ro của các lệnh tương quan và chia lệnh theo độ sâu' }
    ]
  },
  {
    id: 'm7',
    no: 7,
    name: 'Bối cảnh và con người',
    title: 'Tin tức, dòng tiền, tâm lý và nhật ký',
    desc: 'Những thứ nằm ngoài biểu đồ nhưng quyết định kết quả: dự án phía sau đồng coin, lịch vĩ mô, đám đông, và bộ não của chính bạn khi có tiền trên bàn.',
    outcome: 'Biết khi nào phải đứng ngoài, và đọc một cuốn nhật ký để tìm ra lỗi đắt nhất của người viết nó.',
    lessons: [
      { id: 'c3-b1', title: 'Đánh giá dự án và tokenomics', can: 'Tính áp lực pha loãng và loại dự án rác trong 10 phút' },
      { id: 'c3-b2', title: 'Chu kỳ Bitcoin, halving và vĩ mô', can: 'Chọn chế độ rủi ro theo bối cảnh vĩ mô bằng quy tắc' },
      { id: 'c3-b3', title: 'Dữ liệu on-chain và dòng tiền', can: 'Đọc dữ liệu dòng tiền mà không biến nó thành tín hiệu mua bán' },
      { id: 'c3-b4', title: 'Tin tức, sự kiện và cách không bị FOMO', can: 'Đổi giờ tin ra giờ Việt Nam và xử lý lệnh quanh tin' },
      { id: 'c6-b4', title: 'Tâm lý giao dịch: FOMO, trả thù và thiên kiến', can: 'Nhận ra thiên kiến trong một nhật ký và áp đúng lệnh nghỉ' },
      { id: 'c6-b5', title: 'Nhật ký giao dịch và đánh giá hiệu suất', can: 'Tính kỳ vọng, profit factor, sụt giảm và tìm lỗi đắt nhất' }
    ]
  },
  {
    id: 'm8',
    no: 8,
    name: 'Hệ thống',
    title: 'Xây và kiểm chứng hệ thống của bạn',
    desc: 'Gộp mọi thứ thành quy tắc người khác làm theo được, đem thử trên sáu năm dữ liệu thật, và chỉ dùng tiền thật khi con số cho phép.',
    outcome: 'Có một hệ thống viết ra giấy, đã kiểm chứng bằng dữ liệu chưa từng nhìn, và kết luận giữ hay bỏ dựa trên con số.',
    lessons: [
      { id: 'c7-b1', title: 'Thiết kế một hệ thống giao dịch có quy tắc', can: 'Viết hệ thống mà người lạ đọc sẽ vào cùng một nến' },
      { id: 'c7-b2', title: 'Backtest, forward test và giao dịch giấy', can: 'Kiểm chứng hệ thống ngoài mẫu và so với vào lệnh ngẫu nhiên' },
      { id: 'c7-b3', title: 'Quy trình một phiên giao dịch và checklist trước lệnh', can: 'Đi trọn một phiên từ lịch tin tới nhật ký mà không bỏ bước' },
      { id: 'c7-b4', title: 'Lộ trình tối thiểu 90 ngày và con đường tiếp theo', can: 'Biết mình đủ điều kiện sang giai đoạn nào, hay phải lùi lại' }
    ]
  }
];

export default CURRICULUM;
