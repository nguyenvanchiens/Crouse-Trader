// Chương 3: Cơ bản, on-chain và vĩ mô
const lessons = {
  'c3-b1': {
    duration: 10,
    level: 'Trung cấp',
    summary: 'Đọc tokenomics như đọc bảng cân đối: cung, lạm phát token, lịch mở khóa, FDV so với vốn hóa và doanh thu thật, để tránh những đồng coin sinh ra để xả.',
    goals: [
      'Dùng tỷ lệ FDV ÷ Vốn hóa và lịch mở khóa để tính mức pha loãng của một token',
      'Ước lượng áp lực bán từ một đợt mở khóa (unlock) trước khi nó xảy ra',
      'Nhận diện các dấu hiệu dự án rác và bài học từ LUNA/UST 5/2022'
    ],
    blocks: [
      { type: 'p', text: 'Biểu đồ cho bạn biết giá đang làm gì. Tokenomics cho bạn biết <strong>ai đang cầm token, bao nhiêu token sắp ra thị trường, và ai có động cơ bán</strong>. Nhiều token mất phần lớn giá trị khi nguồn cung mới liên tục ra thị trường mà người mua thật không tăng theo. Bài này giúp bạn tự kiểm tra một token trong 10 phút bằng bảy điều kiện có con số.' },

      { type: 'h', text: 'Cung token: lưu hành, tổng cung và cung tối đa' },
      { type: 'p', text: 'Mỗi token có ba con số cung bạn cần phân biệt. Các trang dữ liệu như CoinGecko hay CoinMarketCap đều hiển thị cả ba, nhưng người mới thường chỉ nhìn giá.' },
      { type: 'table', head: ['Chỉ số', 'Ý nghĩa', 'Vì sao quan trọng'], rows: [
        ['Cung lưu hành (circulating supply)', 'Số token đang thực sự giao dịch được trên thị trường', 'Dùng để tính vốn hóa hiện tại'],
        ['Tổng cung (total supply)', 'Số token đã được tạo ra, gồm cả phần đang bị khóa', 'Phần chênh với cung lưu hành là nguồn cung sẽ ra sau'],
        ['Cung tối đa (max supply)', 'Giới hạn số token có thể tồn tại', 'Bitcoin có trần 21 triệu. Nhiều token không có trần, có thể phát hành thêm mãi']
      ] },
      { type: 'p', text: '<strong>Lạm phát token</strong> là tốc độ nguồn cung lưu hành tăng lên mỗi năm, do phần thưởng staking (khóa coin vào mạng để nhận thêm coin), phần thưởng khai thác, quỹ hệ sinh thái chi ra, hay các đợt mở khóa. Nếu cung tăng 30%/năm mà nhu cầu không tăng tương ứng, giá mỗi token bị kéo xuống dù dự án không có tin xấu nào.' },
      { type: 'example', title: 'Lợi suất staking không phải lợi nhuận thật (số giả định)', text: 'Token ABC trả lợi suất staking 8%/năm, nhưng nguồn cung tăng 10%/năm. Sau một năm, số token của bạn nhân 1,08, còn tổng cung nhân 1,10. Tỷ trọng sở hữu của bạn = 1,08 ÷ 1,10 ≈ 0,982, tức <strong>giảm khoảng 1,8%</strong> dù bạn thấy số token tăng lên. Người không stake còn bị pha loãng nhiều hơn: tỷ trọng giảm khoảng 9,1% (1 ÷ 1,10 ≈ 0,909).' },

      { type: 'h', text: 'FDV và vốn hóa: khoảng cách là áp lực bán tiềm ẩn' },
      { type: 'p', text: 'Nhắc nhanh (xem bài [[c1-b2]]): Vốn hóa = Giá × Cung lưu hành; FDV = Giá × Cung tối đa (hoặc tổng cung nếu token không có trần). Ở bài này ta đi xa hơn: dùng <strong>tỷ lệ FDV ÷ Vốn hóa</strong> để đo mức pha loãng còn chờ phía trước, và dùng lịch mở khóa để biết pha loãng đó đến nhanh hay chậm.' },
      { type: 'table', head: ['FDV ÷ Vốn hóa', 'Tỷ lệ đang lưu hành', 'Cách đọc (ngưỡng thực hành của khóa)'], rows: [
        ['Dưới 1,5 lần', 'Trên khoảng 67%', 'Phần lớn cung đã ra thị trường; vẫn kiểm tra lạm phát phát hành hằng năm'],
        ['1,5–5 lần', 'Khoảng 20–67%', 'Bắt buộc đọc lịch mở khóa 12 tháng tới trước khi giao dịch'],
        ['Trên 5 lần', 'Dưới 20%', '<strong>Cờ đỏ</strong>: phần lớn cung chưa ra, áp lực bán tiềm ẩn rất lớn (không đạt điều kiện đầu tiên của checklist cuối bài)']
      ] },
      { type: 'calc', title: 'Pha loãng theo lịch mở khóa 12 tháng: token XYZ (toàn bộ số liệu là giả định)', rows: [
        ['Hiện tại', 'Giá 2 USDT, cung lưu hành 100 triệu, cung tối đa 1 tỷ token'],
        ['Vốn hóa và FDV', '2 × 100 triệu = 200 triệu USDT; 2 × 1 tỷ = 2 tỷ USDT'],
        ['FDV ÷ Vốn hóa', '2 tỷ ÷ 200 triệu = 10 lần (chỉ 10% đang lưu hành: cờ đỏ)'],
        ['Lịch vesting 12 tháng tới', 'Thêm 300 triệu token ra thị trường'],
        ['Cung lưu hành sau 12 tháng', '100 triệu + 300 triệu = 400 triệu (gấp 4 lần)'],
        ['Lạm phát cung trong năm', '300 triệu ÷ 100 triệu = 300%'],
        ['Nếu vốn hóa đứng yên 200 triệu USDT', 'Giá = 200 triệu ÷ 400 triệu = 0,5 USDT (giảm 75%)'],
        ['Để giữ giá 2 USDT', 'Vốn hóa phải lên 2 × 400 triệu = 800 triệu USDT, tức cần thêm 600 triệu USDT tiền mua mới trong 12 tháng']
      ], result: 'FDV ÷ Vốn hóa cho biết còn bao nhiêu pha loãng; lịch vesting cho biết nó đến nhanh thế nào. Token XYZ phải hút thêm 600 triệu USDT trong một năm chỉ để đứng giá.' },
      { type: 'callout', tone: 'warn', title: 'Token không có trần cung', text: 'Với token không có cung tối đa, FDV thường được tính theo tổng cung hiện tại. Con số này có thể thấp hơn mức pha loãng thật, vì token vẫn được phát hành thêm hằng năm. Khi đó hãy nhìn tốc độ phát hành (lạm phát token) thay vì chỉ nhìn FDV.' },

      { type: 'h', text: 'Lịch mở khóa (unlock) và phân bổ token' },
      { type: 'p', text: 'Phần lớn token mới đều khóa một phần nguồn cung cho đội ngũ, quỹ đầu tư, cố vấn. Theo Binance Academy, giai đoạn khóa thường kéo dài 1–2 năm hoặc hơn, thường có một <strong>cliff</strong> (giai đoạn đầu không mở token nào, phổ biến khoảng 12 tháng), sau đó mở dần theo lịch (vesting). Token bị khóa không tính vào cung lưu hành. Khi mở khóa, chúng có thể được bán ngay.' },
      { type: 'p', text: 'Hãy đọc bảng phân bổ (allocation) trong tài liệu dự án. Câu hỏi quan trọng nhất: <strong>ai đã mua token với giá bao nhiêu, và bao giờ họ được bán?</strong> Quỹ đầu tư mua vòng hạt giống ở giá rất thấp có động cơ chốt lời mạnh khi token mở khóa, bất kể dự án tốt hay xấu.' },
      { type: 'calc', title: 'Tác động của một đợt unlock (tiếp ví dụ XYZ, số giả định)', rows: [
        ['Lượng mở khóa sắp tới', '50 triệu token cho quỹ đầu tư (5% cung tối đa)'],
        ['Cung lưu hành sau unlock', '100 triệu + 50 triệu = 150 triệu (tăng 50%)'],
        ['Giá trị đợt unlock ở giá 2 USDT', '50 triệu × 2 = 100 triệu USDT'],
        ['Khối lượng giao dịch trung bình ngày (giả định)', '20 triệu USDT'],
        ['So với thanh khoản', '100 triệu ÷ 20 triệu = gấp 5 lần khối lượng một ngày'],
        ['Giá vốn của quỹ (giả định)', '0,1 USDT; giá hiện tại gấp 2 ÷ 0,1 = 20 lần giá vốn, tức lãi 1.900%'],
        ['Nếu vốn hóa đứng yên 200 triệu USDT', 'Giá tương ứng = 200 triệu ÷ 150 triệu ≈ 1,33 USDT (giảm khoảng 33%)']
      ], result: 'Đợt unlock bằng 50% cung lưu hành và gấp 5 lần khối lượng ngày, lại rơi vào tay người mua ở giá bằng 1/20 giá hiện tại. Lỗi hay gặp là so 50 triệu với cung tối đa (5%) rồi thấy nhỏ; con số cần nhìn là 50% cung lưu hành.' },
      { type: 'p', text: 'Phép tính "vốn hóa đứng yên" chỉ là minh họa đơn giản hóa. Thực tế không phải mọi token mở khóa đều bị bán ngay, và thị trường thường đã phản ánh một phần từ trước. Công ty tạo lập thị trường Keyrock thống kê hơn 16.000 đợt mở khóa (12/2024): khoảng 90% đi kèm áp lực giảm giá, thường bắt đầu từ 30 ngày trước và ổn định lại sau khoảng 14 ngày. Đây là số do chính công ty trong ngành công bố, nên dùng để thận trọng, không dùng để short.' },
      { type: 'callout', tone: 'risk', title: 'Đừng mở vị thế lớn ngay trước unlock lớn', text: 'Quy tắc gợi ý của khóa: đợt mở khóa từ 2% cung lưu hành trở lên, hoặc từ 3 ngày khối lượng giao dịch trở lên, thì không mua mới từ 30 ngày trước đến 14 ngày sau. Với futures, biến động quanh ngày unlock có thể kích hoạt thanh lý hàng loạt ở cả hai chiều.' },

      { type: 'h', text: 'Doanh thu thật và nhu cầu thật' },
      { type: 'p', text: 'Một giao thức có giá trị bền khi có người <strong>trả tiền thật</strong> để dùng nó: phí giao dịch, phí vay, phí dịch vụ. Hãy tách hai thứ hay bị trộn lẫn:' },
      { type: 'list', items: [
        '<strong>Doanh thu từ người dùng</strong>: phí người dùng trả vì cần dịch vụ. Đây là nhu cầu thật.',
        '<strong>Phần thưởng in thêm token</strong>: dự án phát token mới để trả lợi suất. Đây là chi phí, không phải doanh thu, vì nó pha loãng người nắm giữ.'
      ] },
      { type: 'more', title: 'TVL và so FDV với doanh thu', blocks: [
        { type: 'p', text: '<strong>Tổng giá trị khóa (TVL)</strong> là tiền gửi vào giao thức. TVL cao nhờ lợi suất trả bằng token in thêm có thể rút đi rất nhanh khi lợi suất giảm.' },
        { type: 'example', title: 'So FDV với doanh thu (số giả định)', text: 'Giao thức XYZ thu 10 triệu USDT phí mỗi năm, FDV 2 tỷ USDT. Tỷ lệ = 2 tỷ ÷ 10 triệu = <strong>200 lần</strong>, tức thị trường đang trả giá bằng 200 năm doanh thu hiện tại. Không có con số "đúng" chung; tỷ lệ này chỉ có ích khi so hai giao thức cùng loại.' }
      ] },

      { type: 'h', text: 'Dấu hiệu dự án rác và bài học LUNA/UST' },
      { type: 'checklist', key: 122, title: 'Bảy điều kiện trước khi mua một token', doneText: 'Token qua vòng lọc cơ bản. Vẫn cần setup hạng A, dừng lỗ và khối lượng đã tính.', waitText: 'Còn điều kiện chưa đạt. Chưa mua token này.', items: [
        'Cung lưu hành từ 20% cung tối đa trở lên (FDV không quá 5 lần vốn hóa)',
        'Đội ngũ và quỹ nắm không quá 40% nguồn cung; 3 tháng tới không có đợt mở khóa nào từ 2% cung lưu hành trở lên',
        'Viết được một câu lợi suất đến từ đâu, và nguồn đó không phải token in thêm (token không trả lợi suất thì đạt)',
        'Có phí do người dùng trả, tra được trên trang dữ liệu',
        'Đội ngũ công khai, mã nguồn mở, có báo cáo kiểm toán hợp đồng thông minh',
        'Không biết đến token này qua nhóm kèo hoặc người nổi tiếng được trả tiền quảng bá',
        'Lệnh dự kiến không quá 5% lượng chờ trong 0,1% quanh giá (bài [[c5-b13]]), trên ít nhất hai sàn lớn'
      ] },
      { type: 'p', text: 'Thiếu một điều kiện chưa chứng minh dự án lừa đảo, nhưng đủ để bạn chưa mua. Các ngưỡng 20%, 40%, 2% là quy tắc gợi ý của khóa, chưa qua kiểm chứng thống kê.' },
      { type: 'example', title: 'LUNA và UST (tháng 5/2022)', text: 'UST là stablecoin thuật toán, không được bảo chứng bằng USD trong ngân hàng mà dựa vào cơ chế đổi 1 UST lấy lượng LUNA trị giá 1 USD. Theo đơn kiện của SEC Mỹ (2/2023), Terraform Labs và CEO Do Kwon quảng bá UST có thể mang lại lợi suất tới 20%. Tháng 5/2022 UST mất neo 1 USD. Người nắm UST đổ xô đổi sang LUNA rồi bán, cơ chế phải in thêm LUNA với số lượng khổng lồ, cung LUNA phình to, giá LUNA và UST cùng rơi về gần 0 chỉ trong vài ngày. Do Kwon nhận tội và lĩnh 15 năm tù tại Mỹ ngày 11/12/2025. Bài học tokenomics: <strong>lợi suất cao không có nguồn doanh thu thật + nguồn cung có thể in vô hạn = rủi ro sụp đổ dây chuyền</strong>.' },
      { type: 'scenario', title: 'Token mới niêm yết đang tăng 60% trong tuần', setup: 'Token XYZ vừa lên sàn, cung lưu hành 10%, FDV 2 tỷ USDT. Nhóm Telegram báo "sắp có đối tác lớn". Lịch mở khóa cho thấy 3 tuần nữa có đợt unlock 50 triệu token. Bảo và Yến cùng thấy tin này.', bad: 'Bảo thấy nến xanh liên tục, sợ lỡ nên mua bằng 40% tài khoản ở đỉnh, không xem lịch unlock. Ba tuần sau giá giảm 45%, tài khoản mất 18%. Bảo tự nhủ "giữ dài hạn" rồi tiếp tục giữ khi giá giảm thêm.', good: 'Yến mở trang dữ liệu xem cung, FDV và lịch mở khóa. FDV gấp 10 lần vốn hóa và đợt unlock bằng 50% cung lưu hành: hai điều kiện không đạt, nên Yến không mua. Nếu 14 ngày sau unlock token vẫn đáng xem, Yến kiểm lại đủ bảy điều kiện rồi mới tìm setup, và tính khối lượng theo bài [[c6-b1]].' }
    ],
    keyPoints: [
      'FDV ÷ Vốn hóa trên 5 lần (dưới 20% cung đang lưu hành) là cờ đỏ; lịch vesting cho biết pha loãng đến nhanh hay chậm.',
      'So đợt mở khóa với cung lưu hành, không so với cung tối đa.',
      'Unlock từ 2% cung lưu hành hoặc từ 3 ngày khối lượng: không mua mới từ 30 ngày trước đến 14 ngày sau.',
      'Lợi suất trả bằng token in thêm là chi phí pha loãng, không phải doanh thu.',
      'LUNA/UST 5/2022: lợi suất cao không có doanh thu thật và cung in vô hạn dẫn tới sụp đổ về gần 0.'
    ],
    practice: [
      'Chọn một token bạn đang quan tâm, ghi vốn hóa, FDV và tính FDV ÷ Vốn hóa. Xong khi bạn nói được nó thuộc hàng nào trong bảng ba mức của bài.',
      'Tìm đợt mở khóa gần nhất của token đó trên <a href="https://tokenomist.ai/">Tokenomist</a> hoặc tài liệu dự án. Tính nó bằng bao nhiêu % cung lưu hành và bao nhiêu ngày khối lượng, rồi ghi khoảng ngày không mua mới.',
      'Chấm bảy điều kiện cho một token được quảng bá trong nhóm chat bạn tham gia. Xong khi ghi được các điều kiện chưa đạt và một câu lý do bỏ qua.'
    ],
    quiz: [
      { q: 'Token A giá 1 USDT, cung lưu hành 200 triệu. Lịch vesting đưa thêm 100 triệu token ra thị trường trong 12 tháng tới. Nếu vốn hóa đứng yên, giá sau 12 tháng khoảng bao nhiêu?', options: ['1,5 USDT', 'Khoảng 0,67 USDT', '0,5 USDT', 'Vẫn 1 USDT, vì vốn hóa giữ nguyên'], answer: 1, explain: 'Cung mới = 200 + 100 = 300 triệu. Giá = 200 triệu USDT ÷ 300 triệu ≈ 0,67 USDT, giảm khoảng 33%. 1,5 USDT là nhân 1,5 thay vì chia; 0,5 USDT là tính như thể cung tăng gấp đôi (mở khóa 200 triệu); "vẫn 1 USDT" là quên rằng vốn hóa giữ nguyên nhưng phải chia cho nhiều token hơn.' },
      { q: 'Token B có cung lưu hành 200 triệu. Tuần tới mở khóa 60 triệu token cho quỹ đầu tư, khối lượng ngày khoảng 5 triệu USDT, giá 1 USDT. Nhận định nào hợp lý nhất?', options: ['Unlock không ảnh hưởng vì lịch đã công bố từ trước, thị trường đã phản ánh hết vào giá', 'Unlock chỉ đáng lo nếu đội ngũ công bố sẽ bán; quỹ đầu tư thường giữ dài hạn sau mở khóa', 'Unlock bằng 30% cung lưu hành, gấp 12 lần khối lượng ngày: rủi ro lớn, không mua mới trước đó', 'Nên mua trước unlock vì cung lưu hành tăng 30% giúp thanh khoản tốt hơn, giá ổn định hơn'], answer: 2, explain: '60 ÷ 200 = 30% cung lưu hành; 60 triệu USDT ÷ 5 triệu = 12 lần khối lượng ngày. Công bố trước không xóa bỏ áp lực bán thật, chỉ phản ánh một phần. Quỹ mua giá thấp có động cơ chốt lời khi mở khóa và không cần thông báo trước khi bán. Thanh khoản tốt hơn không đồng nghĩa giá ổn định hay tăng.' },
      { q: 'Một token trả lợi suất staking 12%/năm, trong khi nguồn cung tăng 15%/năm. Nếu bạn stake, tỷ trọng sở hữu của bạn thay đổi thế nào sau một năm?', options: ['Giảm khoảng 2,6%', 'Tăng 12%, đúng bằng lợi suất staking', 'Không đổi', 'Tăng khoảng 3% (15% − 12%)'], answer: 0, explain: '1,12 ÷ 1,15 ≈ 0,974, tức tỷ trọng giảm khoảng 2,6%. Lợi suất 12% chỉ là số token tăng, không phải phần sở hữu tăng. "Không đổi" bỏ qua pha loãng; "tăng 3%" vừa lấy hiệu thay vì chia, vừa lấy ngược chiều (cung tăng nhanh hơn số token của bạn thì tỷ trọng giảm).' },
      { q: 'Điểm yếu cốt lõi về tokenomics của UST/LUNA trước khi sụp đổ 5/2022 là gì?', options: ['Cung tối đa của LUNA bị giới hạn quá thấp nên không đủ token để giữ neo', 'Thiếu sàn niêm yết lớn nên UST không đủ thanh khoản để đổi về 1 USD', 'Đội ngũ phát triển quá chậm nên hệ sinh thái không kịp tạo nhu cầu dùng UST', 'Neo giá dựa vào in thêm LUNA, lợi suất cao không đến từ doanh thu thật'], answer: 3, explain: 'Khi UST mất neo, cơ chế đổi UST lấy LUNA buộc in thêm LUNA hàng loạt, cung phình to và giá cả hai về gần 0. LUNA không bị giới hạn cung thấp (ngược lại, cung có thể in vô hạn), UST được niêm yết rộng rãi, và tốc độ phát triển không phải nguyên nhân sụp đổ.' }
    ],
    sources: [
      { title: 'Fully Diluted Value (FDV) Definition', url: 'https://coinmarketcap.com/academy/glossary/fully-diluted-value-fdv', note: 'CoinMarketCap Academy, tiếng Anh' },
      { title: 'Token Lockup', url: 'https://www.binance.com/en/academy/glossary/token-lockup', note: 'Binance Academy, tiếng Anh' },
      { title: 'SEC Charges Terraform and CEO Do Kwon with Defrauding Investors in Crypto Schemes', url: 'https://www.sec.gov/newsroom/press-releases/2023-32', note: 'SEC Mỹ, 16/02/2023, tiếng Anh' },
      { title: 'Crypto founder Do Kwon sentenced to 15 years in prison', url: 'https://www.nbcnews.com/world/asia/crypto-founder-kwon-sentenced-15-years-prison-40-billion-collapse-rcna248790', note: 'NBC News, 11/12/2025, tiếng Anh' },
      { title: 'From Locked to Liquidity: What 16,000+ Token Unlocks Teach Us', url: 'https://keyrock.com/from-locked-to-liquidity-what-16000-token-unlocks-teach-us/', note: 'Keyrock (công ty tạo lập thị trường), 05/12/2024, tiếng Anh' }
    ],
    updated: '2026-12'
  },

  'c3-b2': {
    duration: 9,
    level: 'Cơ bản',
    summary: 'Halving, lãi suất Fed và dòng tiền ETF: ba lực lớn phía sau chu kỳ bitcoin, và ba câu có/không để chọn mức rủi ro thay vì đoán đỉnh đáy.',
    goals: [
      'Giải thích halving làm thay đổi nguồn cung mới của bitcoin như thế nào, bằng số',
      'Biết lãi suất Fed và dòng tiền ETF tác động lên crypto ra sao, và giá phản ứng với phần bất ngờ',
      'Chấm ba câu bối cảnh để chọn mức rủi ro đủ hay một nửa'
    ],
    blocks: [
      { type: 'p', text: 'Trong chu kỳ 2021–2022, khi Fed tăng lãi suất nhanh, BTC mất 77% từ đỉnh. Bài này không dạy bạn dự đoán giá. Nó giúp bạn trả lời câu hỏi: <strong>môi trường hiện tại đang thuận hay nghịch, và mình nên chấp nhận bao nhiêu rủi ro?</strong>' },

      { type: 'h', text: 'Halving: nguồn cung mới bị cắt một nửa' },
      { type: 'p', text: 'Bitcoin có cung tối đa 21 triệu. BTC mới chỉ sinh ra qua phần thưởng khối cho thợ đào. Cứ mỗi 210.000 khối (khoảng 4 năm), phần thưởng này giảm một nửa. Đó là <strong>halving</strong>.' },
      { type: 'table', head: ['Lần', 'Thời gian', 'Khối', 'Phần thưởng sau halving'], rows: [
        ['1', '28/11/2012', '210.000', '25 BTC'],
        ['2', '09/07/2016', '420.000', '12,5 BTC'],
        ['3', '11/05/2020', '630.000', '6,25 BTC'],
        ['4', '19–20/04/2024', '840.000', '3,125 BTC'],
        ['5 (ước tính)', 'khoảng 2028', '1.050.000', '1,5625 BTC']
      ] },
      { type: 'calc', title: 'Halving 2024 làm lượng BTC mới giảm bao nhiêu (ước tính gần đúng)', rows: [
        ['Số khối mỗi ngày (khoảng 10 phút/khối)', '24 × 60 ÷ 10 = 144 khối'],
        ['BTC mới mỗi ngày trước halving', '144 × 6,25 = 900 BTC'],
        ['BTC mới mỗi ngày sau halving', '144 × 3,125 = 450 BTC'],
        ['BTC mới mỗi năm sau halving', '450 × 365 = 164.250 BTC'],
        ['So với cung lưu hành khoảng 20,12 triệu', '164.250 ÷ 20.120.000 ≈ 0,82%/năm'],
        ['Ở giá 49.000 USD (26/12/2026)', '450 × 49.000 ≈ 22 triệu USD BTC mới mỗi ngày cần người mua']
      ], result: 'Sau halving 2024, lạm phát nguồn cung bitcoin chỉ còn khoảng 0,8%/năm. Lỗi hay gặp là lấy phần thưởng cũ 6,25 rồi ra 900 BTC. Nguồn cung mới giảm, nhưng giá vẫn do cầu quyết định.' },
      { type: 'callout', tone: 'warn', title: 'Halving không phải nút bấm tăng giá', text: 'Lịch halving được biết trước nhiều năm, nên thị trường có thể đã phản ánh một phần từ trước. Halving chỉ cắt nguồn cung mới. Nếu cầu giảm mạnh (lãi suất tăng, tiền rút khỏi tài sản rủi ro), giá vẫn có thể giảm sâu sau halving.' },

      { type: 'h', text: 'Chu kỳ lịch sử và vì sao không đảm bảo lặp lại' },
      { type: 'figure', name: 'market-cycle', caption: 'Bốn pha của một chu kỳ: tích lũy, tăng giá, phân phối, giảm giá. Chỉ nhìn rõ được sau khi đã xảy ra.' },
      { type: 'p', text: 'Nhìn lại lịch sử, bitcoin từng lập đỉnh chu kỳ trong khoảng 12–18 tháng sau các lần halving 2012, 2016, 2020, rồi giảm sâu 75–85% từ đỉnh trong năm tiếp theo. Chu kỳ gần nhất cũng có nét tương tự: đỉnh lịch sử khoảng <strong>126.080 USD vào tháng 10/2025</strong> (theo CoinGecko), khoảng 18 tháng sau halving 4/2024. Đến đáy ngày 05/12/2026, 14 tháng sau đỉnh, giá đã giảm 68%.' },
      { type: 'p', text: 'Nhưng chu kỳ này cũng khác các lần trước. BTC vượt đỉnh cũ của năm 2021 ngay từ tháng 3/2024, <strong>trước cả halving</strong>, điều chưa từng xảy ra, phần lớn nhờ dòng tiền vào ETF giao ngay (quỹ niêm yết trên sàn chứng khoán, nắm bitcoin thật thay cho nhà đầu tư). Cấu trúc người mua đã đổi: quỹ, công ty niêm yết, cố vấn tài chính tham gia nhiều hơn. Khi người chơi thay đổi, nhịp điệu cũ có thể không còn đúng.' },
      { type: 'list', items: [
        '<strong>Mẫu quá nhỏ</strong>: mới có 4 lần halving. Bốn điểm dữ liệu không đủ để khẳng định quy luật thống kê.',
        '<strong>Ai cũng biết chu kỳ</strong>: khi đám đông cùng chờ "đỉnh 18 tháng sau halving", họ bán sớm hơn, làm chu kỳ lệch đi.',
        '<strong>Vĩ mô chiếm ưu thế</strong>: năm 2022 giá giảm mạnh cùng lúc Fed tăng lãi suất nhanh, không chỉ vì "đến lịch giảm".'
      ] },
      { type: 'callout', tone: 'risk', title: 'Không đặt cược tài khoản vào một ngày trong lịch', text: 'Chu kỳ lịch sử <strong>không đảm bảo lặp lại</strong>. Ba chu kỳ trước tạo đáy khoảng 12–13 tháng sau đỉnh. Ai mua hết vốn ngày 06/10/2026, đúng 12 tháng sau đỉnh, ở khoảng 85.500 USD thì ngày 05/12/2026 lỗ khoảng 52%. Mua đòn bẩy vì "sắp đến mùa tăng" hay short toàn bộ vì "đã đến đỉnh chu kỳ" là đánh bạc với lịch. Hãy dùng chu kỳ như một lớp bối cảnh để điều chỉnh mức rủi ro, còn điểm vào và dừng lỗ vẫn phải dựa vào cấu trúc giá.' },

      { type: 'h', text: 'Lãi suất Fed và phần bất ngờ' },
      { type: 'p', text: 'Lãi suất điều hành của Mỹ do FOMC, ủy ban của Cục Dự trữ Liên bang (Fed), quyết định. Lãi suất cao thì gửi tiền không rủi ro đã có lãi, nên tiền có xu hướng rời tài sản rủi ro như crypto. Lãi suất giảm thì ngược lại.' },
      { type: 'more', title: 'DXY và thanh khoản toàn cầu', blocks: [
        { type: 'p', text: '<strong>DXY</strong> đo sức mạnh của USD so với rổ ngoại tệ chính. USD mạnh thường đi cùng điều kiện tài chính thắt chặt, bất lợi cho tài sản rủi ro. <strong>Thanh khoản toàn cầu</strong> là lượng tiền và tín dụng trong hệ thống; mỗi nơi đo một kiểu, nên khóa không dùng nó làm quy tắc.' }
      ] },
      { type: 'p', text: 'Đây là xu hướng thường thấy, không phải quy luật cơ học. Có giai đoạn crypto đi ngược vĩ mô vì câu chuyện riêng (ETF, sự cố sàn, luật mới). Điều quan trọng là bạn biết <strong>kỳ vọng thị trường</strong> đang ở đâu, vì giá phản ứng với phần bất ngờ so với kỳ vọng, không phải với bản thân quyết định.' },
      { type: 'example', title: 'FOMC ngày 09/12/2026', text: 'Ngày 09/12/2026, FOMC <strong>tăng</strong> lãi suất 0,25 điểm phần trăm lên 4–4,25%, bỏ phiếu 12–0, nêu lý do lạm phát vẫn cao. Đây là lần tăng thứ hai kể từ tháng 9: ngày 16/09 lên 3,75–4%, ngày 28/10 giữ nguyên với tỷ lệ 10–2. Môi trường tiền tệ đang thắt chặt, nhưng điều đó không cho biết giá ngày mai đi đâu. Lỗi hay gặp là suy thẳng "Fed tăng lãi suất nên short". Giờ công bố theo giờ Việt Nam xem ở bài [[c3-b4]].' },

      { type: 'h', text: 'ETF bitcoin giao ngay và tương quan với chứng khoán' },
      { type: 'p', text: 'Ngày 10/01/2024, SEC Mỹ chấp thuận các quỹ ETF bitcoin giao ngay. Nhà đầu tư có thể mua bitcoin qua tài khoản chứng khoán thông thường. Chủ tịch SEC khi đó, Gary Gensler, nhấn mạnh SEC <em>không</em> chấp thuận hay bảo chứng cho bitcoin, và gọi bitcoin là tài sản đầu cơ, biến động mạnh.' },
      { type: 'list', items: [
        '<strong>Hệ quả 1</strong>: dòng tiền vào/ra ETF mỗi ngày trở thành một lực cung cầu lớn, được công bố công khai. Tháng 11/2026 các quỹ này bị rút ròng khoảng 6,2 tỷ USD, tháng nặng nhất từ khi ra đời.',
        '<strong>Hệ quả 2</strong>: bitcoin nằm trong danh mục cùng cổ phiếu, nên khi các quỹ giảm rủi ro, họ bán cả hai. Theo một ghi chú của IMF (1/2022), tương quan giữa bitcoin và các chỉ số chứng khoán Mỹ như S&P 500, Nasdaq tăng rõ trong giai đoạn 2020–2021 so với 2017–2019.',
        '<strong>Hệ quả 3</strong>: giờ mở cửa chứng khoán Mỹ (20:30 giờ Việt Nam khi Mỹ theo giờ mùa hè, 21:30 khi theo giờ mùa đông) thường là lúc biến động bitcoin tăng.'
      ] },
      { type: 'p', text: 'Tương quan thay đổi theo thời gian. Có lúc rất cao, có lúc gần bằng 0. Đừng giả định bitcoin là "vàng kỹ thuật số" chống khủng hoảng: trong nhiều đợt bán tháo tài sản rủi ro, nó giảm cùng chứng khoán.' },

      { type: 'h', text: 'Ba câu hỏi để chọn mức rủi ro' },
      { type: 'p', text: 'Sau đỉnh 126.080 USD ngày 06/10/2025, thị trường trải qua cú sập ngày 10/10/2025 (khoảng 19 tỷ USD vị thế đòn bẩy bị thanh lý trong 24 giờ) và các nhịp giảm tiếp theo. Ngày 05/12/2026 giá xuống 40.833 USD trên Binance, thấp nhất kể từ tháng 1/2024. Ngày 26/12/2026 giá quanh 49.000 USD.' },
      { type: 'calc', title: 'Khoảng cách từ đỉnh (đỉnh theo CoinGecko, đáy theo Binance)', rows: [
        ['Đỉnh 06/10/2025', '126.080 USD'],
        ['Đáy 05/12/2026', '40.833 USD: 40.833 ÷ 126.080 − 1 ≈ −67,6%'],
        ['Giá 26/12/2026', 'khoảng 49.000 USD: 49.000 ÷ 126.080 − 1 ≈ −61,1%'],
        ['Mức tăng cần để về lại đỉnh', '126.080 ÷ 49.000 − 1 ≈ +157,3%']
      ], result: 'Giảm khoảng 61% từ đỉnh cần tăng khoảng 157% để hòa. Toán học của thua lỗ (bài [[c6-b3]]) áp dụng cho cả thị trường.' },
      { type: 'p', text: 'Thay vì đoán đáy, bạn trả lời ba câu có/không, mỗi câu tra được trong một phút:' },
      { type: 'steps', items: [
        { title: 'Giá', text: 'BTC đóng cửa ngày gần nhất có nằm trên đường trung bình 200 ngày (MA200) không? Xem trên biểu đồ D1 (bài [[c2-b5]]).' },
        { title: 'Lãi suất', text: 'Cuộc họp FOMC gần nhất có kết thúc mà không tăng lãi suất không? Xem thông cáo trên trang Fed.' },
        { title: 'Dòng tiền', text: 'Các quỹ ETF bitcoin giao ngay ở Mỹ có vào ròng (tiền vào nhiều hơn tiền ra) trong 30 ngày qua không?' },
        { title: 'Chọn mức rủi ro', text: 'Từ hai câu "có" trở lên: 1% vốn mỗi lệnh. Còn lại: 0,5%, ít lệnh hơn, ưu tiên spot. Vốn từ 10.000 USDT thì dùng 0,5% và 0,25%.' },
        { title: 'Xem lại mỗi tháng', text: 'Không đổi quan điểm mỗi ngày theo tin tức. Ghi bối cảnh vào nhật ký giao dịch và xem lại sau mỗi cuộc họp FOMC.' }
      ] },
      { type: 'example', title: 'Chấm ba câu cho ngày 26/12/2026', text: 'Câu 1: không, giá khoảng 49.000 trong khi MA200 ngày khoảng 68.500. Câu 2: không, Fed vừa tăng ngày 09/12. Hai câu "không" là đủ để kết luận mà chưa cần tra câu 3: dùng 0,5% vốn mỗi lệnh.' },
      { type: 'p', text: 'Ba câu này chỉ chỉnh độ lớn của lệnh. Chúng không cho bạn hướng vào, và khóa chưa backtest chúng. Hướng vẫn theo nhãn cấu trúc D1 và EMA 50.' },
      { type: 'scenario', title: 'Đã 18 tháng sau halving', setup: 'Quân và Linh cùng đọc được "lịch sử cho thấy đỉnh chu kỳ đến 12–18 tháng sau halving". Giá vừa lập đỉnh mới, mạng xã hội hưng phấn.', bad: 'Quân tin chắc đỉnh đã đến, mở short đòn bẩy 20x với 50% tài khoản, không đặt dừng lỗ vì "chu kỳ luôn lặp lại". Giá tăng thêm 12% trước khi đảo chiều. Quân đoán đúng hướng nhưng đã bị thanh lý trước đó.', good: 'Linh coi chu kỳ là lý do để thận trọng: chấm lại ba câu bối cảnh, giữ mức rủi ro theo kết quả đó, và chỉ short khi cấu trúc D1 chuyển sang giảm, giá đóng dưới EMA 50, có dừng lỗ trên đỉnh gần nhất.' }
    ],
    keyPoints: [
      'Halving 4/2024 (khối 840.000) cắt phần thưởng còn 3,125 BTC; BTC mới khoảng 450 BTC/ngày, tức khoảng 0,8%/năm.',
      'Chu kỳ lịch sử chỉ có 4 điểm dữ liệu và không đảm bảo lặp lại; dùng nó để điều chỉnh rủi ro, không để đoán ngày.',
      'Ngày 09/12/2026 Fed tăng lãi suất lên 4–4,25%, lần thứ hai kể từ tháng 9. Giá phản ứng với phần bất ngờ, không phải với bản thân quyết định.',
      'ETF giao ngay (10/01/2024) đưa bitcoin vào danh mục của quỹ, làm tương quan với chứng khoán Mỹ rõ hơn.',
      'Ba câu: BTC trên MA200 ngày? FOMC gần nhất không tăng? ETF vào ròng 30 ngày? Từ hai câu "có" dùng 1%, còn lại 0,5%.'
    ],
    practice: [
      'Chấm ba câu bối cảnh cho hôm nay. Xong khi mỗi câu có ngày tra và nguồn, và bạn ghi mức rủi ro vào <a href="/nhat-ky">nhật ký</a>. Đáp án mẫu ngày 26/12/2026: hai câu đầu là "không", nên 0,5%.',
      'Mở biểu đồ BTC khung tuần, đánh dấu 4 lần halving và đỉnh sau mỗi lần, đếm số tháng. Với ba lần đầu và lần 2024, bạn sẽ thấy khoảng 12–18 tháng; ghi thêm một điều khác nhau giữa các lần.'
    ],
    quiz: [
      { q: 'Sau halving 2024, mỗi ngày có khoảng 144 khối được tạo. Lượng BTC mới mỗi ngày là khoảng bao nhiêu?', options: ['450 BTC', '1.800 BTC', '900 BTC', '225 BTC'], answer: 0, explain: '144 × 3,125 = 450 BTC. 900 BTC là mức trước halving 2024 (phần thưởng 6,25). 1.800 BTC tương ứng phần thưởng 12,5 (sau halving 2016). 225 BTC là mức sau halving 2028.' },
      { q: 'Một người nhẩm "ba chu kỳ trước tạo đáy khoảng 12 tháng sau đỉnh" rồi mua BTC bằng toàn bộ vốn ngày 06/10/2026 ở khoảng 85.500 USD. Ngày 05/12/2026 giá xuống 40.833 USD, lỗ khoảng 52%. Sai lầm chính là gì?', options: ['Nhớ nhầm số tháng từ đỉnh đến đáy của ba chu kỳ trước', 'Không dùng đòn bẩy để mua thêm khi giá giảm sâu hơn', 'Chọn BTC thay vì altcoin, nhóm thường giảm ít hơn BTC', 'Dồn hết vốn vào một mốc thời gian chỉ dựa trên ba lần lặp lại'], answer: 3, explain: 'Số tháng nhớ gần đúng, nhưng ba lần lặp lại không đủ để thành quy luật. Đòn bẩy sẽ làm lỗ nặng hơn hoặc bị thanh lý. Altcoin thường giảm sâu hơn BTC, không phải ít hơn.' },
      { q: 'Chấm bối cảnh bằng ba câu của bài: BTC đóng cửa dưới MA200 ngày, FOMC vừa tăng lãi suất, các quỹ ETF bitcoin Mỹ vào ròng trong 30 ngày qua. Tài khoản 2.000 USDT thì rủi ro mỗi lệnh là bao nhiêu?', options: ['10 USDT, vì chỉ có một câu thuận', '20 USDT, vì dòng tiền ETF dương', '40 USDT, để bù cho lãi suất tăng', '20 USDT, vì vĩ mô không tính điểm'], answer: 0, explain: 'Chỉ câu về ETF là "có", chưa đủ hai câu nên dùng 0,5%: 2.000 × 0,5% = 10 USDT. 20 USDT là 1%, cần ít nhất hai câu "có". 40 USDT là 2%, vượt trần 1% của khóa. Lãi suất là một trong ba câu nên có tính điểm.' },
      { q: 'Trước cuộc họp FOMC, thị trường gần như chắc chắn Fed sẽ giữ nguyên lãi suất. Fed giữ nguyên đúng như vậy. Cách hiểu nào hợp lý nhất?', options: ['Giá chắc chắn tăng mạnh vì Fed không tăng lãi suất, tiền tệ bớt thắt chặt', 'Đúng kỳ vọng nên tự nó ít gây biến động; bất ngờ nếu có nằm ở thông cáo, họp báo', 'Nên mở lệnh lớn ngay khi tin ra vì đã biết kết quả, không còn rủi ro bất ngờ', 'Giá chắc chắn giảm mạnh vì Fed không giảm lãi suất để hỗ trợ tài sản rủi ro'], answer: 1, explain: 'Giá phản ứng với phần bất ngờ so với kỳ vọng, không phải với bản thân quyết định. Kết quả đúng kỳ vọng đã được phản ánh vào giá, nên không có gì chắc chắn tăng hay giảm. Vào lệnh lớn ngay khi tin ra là bỏ qua cú giật hai chiều (thông cáo và họp báo vẫn có thể gây bất ngờ) và quy tắc không mở lệnh mới quanh giờ tin (bài [[c3-b4]]).' }
    ],
    sources: [
      { title: 'Bitcoin Halving', url: 'https://bitcoin.org/en/halving', note: 'Bitcoin.org, tiếng Anh' },
      { title: 'Statement on the Approval of Spot Bitcoin Exchange-Traded Products', url: 'https://www.sec.gov/newsroom/speeches-statements/gensler-statement-spot-bitcoin-011023', note: 'SEC Mỹ, Chủ tịch Gary Gensler, 10/01/2024, tiếng Anh' },
      { title: 'Global Financial Stability Notes 2022/01: Cryptic Connections: Spillovers between Crypto and Equity Markets', url: 'https://www.imf.org/-/media/files/publications/gfs-notes/2022/english/gfsnea2022001.pdf', note: 'IMF, Tara Iyer, 1/2022, tiếng Anh' },
      { title: 'Federal Reserve issues FOMC statement (09/12/2026)', url: 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm', note: 'Cục Dự trữ Liên bang Mỹ, 2026, tiếng Anh' },
      { title: 'Federal Reserve issues FOMC statement (28/10/2026)', url: 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm', note: 'Cục Dự trữ Liên bang Mỹ, 2026, tiếng Anh' },
      { title: 'Bitcoin four-year cycle: where is the bottom', url: 'https://www.galaxy.com/insights/research/bitcoin-four-year-cycle-where-is-the-bottom', note: 'Galaxy Research, 12/06/2026, tiếng Anh' },
      { title: 'Spot bitcoin ETFs report worst month in November', url: 'https://www.theblock.co/news/markets/2026-12-01-spot-bitcoin-etfs-report-worst-month-november-447656', note: 'The Block, 01/12/2026, số liệu SoSoValue, tiếng Anh' },
      { title: 'Bitcoin giảm mạnh sau cảnh báo về rủi ro lượng tử', url: 'https://www.cnbc.com/2026/12/05/bitcoin-ai-encryption-quantum-risk.html', note: 'CNBC, 05/12/2026, tiếng Anh' },
      { title: 'Bitcoin price, market cap and supply', url: 'https://www.coingecko.com/en/coins/bitcoin', note: 'CoinGecko, dữ liệu tra cứu 26/12/2026, tiếng Anh' }
    ],
    updated: '2026-12'
  },

  'c3-b3': {
    duration: 9,
    level: 'Trung cấp',
    summary: 'Dòng tiền vào ra sàn, nguồn cung stablecoin, ví cá voi, funding và open interest: đọc như bối cảnh, với đúng một ngưỡng được phép đổi quyết định của bạn.',
    goals: [
      'Tính được netflow của sàn và nói nó không chứng minh điều gì',
      'Áp ngưỡng funding ±0,05% và so một con số với chính lịch sử của nó',
      'Tránh 5 lỗi diễn giải dữ liệu on-chain phổ biến'
    ],
    blocks: [
      { type: 'p', text: 'Blockchain là sổ cái công khai. Bất kỳ ai cũng xem được lượng coin chuyển vào sàn, rút khỏi sàn, hay ví lớn di chuyển. Dữ liệu phái sinh (open interest, funding) thì do sàn công bố. Dữ liệu chuyển coin trên blockchain là thứ thị trường chứng khoán không có; open interest thì các sàn phái sinh truyền thống cũng công bố. Cả hai đều dễ bị diễn giải sai. Bài này dạy bạn đọc dữ liệu như <strong>bối cảnh</strong>, không phải nút mua bán.' },

      { type: 'h', text: 'Dòng tiền vào và ra sàn (exchange flows)' },
      { type: 'p', text: '<strong>Inflow</strong> là lượng coin chuyển từ ví cá nhân vào sàn. <strong>Outflow</strong> là lượng rút từ sàn ra ví. <strong>Netflow</strong> (dòng ròng) là chênh lệch giữa hai con số. Cách hiểu phổ biến:' },
      { type: 'list', items: [
        'Coin đổ vào sàn nhiều: tăng nguồn cung sẵn sàng bán, có thể có áp lực chốt lời.',
        'Coin rút khỏi sàn nhiều: người nắm giữ mang về tự lưu ký, áp lực bán ngắn hạn giảm.',
        'Stablecoin đổ vào sàn: sức mua tiềm năng đang chờ sẵn.'
      ] },
      { type: 'formula', title: 'Dòng ròng của sàn', expr: 'Netflow = Inflow − Outflow', vars: [['Netflow > 0', 'Coin vào sàn nhiều hơn ra'], ['Netflow < 0', 'Coin ra khỏi sàn nhiều hơn vào']] },
      { type: 'calc', title: 'Ví dụ netflow trong một ngày (số giả định)', rows: [
        ['BTC chuyển vào các sàn', '12.000 BTC'],
        ['BTC rút khỏi các sàn', '9.500 BTC'],
        ['Netflow', '12.000 − 9.500 = +2.500 BTC'],
        ['Giá trị ở giá giả định 80.000 USD', '2.500 × 80.000 = 200 triệu USD']
      ], result: 'Netflow +2.500 BTC cho thấy lượng coin sẵn sàng bán tăng trong ngày. Nó chưa nói gì chắc chắn về hướng giá ngày mai. Lỗi hay gặp là trừ ngược (rút ra − nạp vào) nên sai dấu.' },
      { type: 'callout', tone: 'warn', title: 'Dữ liệu dòng tiền có sai số', text: 'Binance tự nêu một nguồn sai phổ biến: giao dịch chuyển nội bộ giữa các ví của cùng một sàn có thể bị đếm nhầm thành rút tiền, nhất là với bitcoin do cơ chế địa chỉ trả lại tiền thừa (change address). Nhãn ví sàn của các nhà cung cấp dữ liệu cũng không hoàn hảo. Hãy so sánh nhiều nguồn trước khi kết luận.' },

      { type: 'h', text: 'Stablecoin và ví cá voi' },
      { type: 'p', text: '<strong>Tổng cung stablecoin</strong> (USDT, USDC...) phản ánh lượng "đô la" nằm trong hệ sinh thái crypto. Tổng cung tăng đều trong nhiều tháng thường cho thấy tiền mới đang vào. Tổng cung co lại cho thấy tiền đang rút ra. Đây là chỉ báo chậm, dùng để đọc xu hướng vài tuần đến vài tháng, không dùng cho một lệnh trong ngày.' },
      { type: 'p', text: '<strong>Cá voi (whale)</strong> là ví nắm lượng coin rất lớn. Các công cụ cảnh báo có thể báo khi một ví chuyển hàng nghìn BTC. Nhưng một giao dịch lớn có thể là sàn tự chuyển từ ví lạnh (cất ngoại tuyến) sang ví nóng (dùng để trả lệnh rút hằng ngày), quỹ ETF nhận hàng từ đơn vị lưu ký, hay giao dịch thỏa thuận ngoài sàn (OTC). Không phải mọi lần cá voi chuyển coin vào sàn đều là "sắp xả".' },
      { type: 'analogy', text: 'Đọc dữ liệu on-chain giống nhìn xe tải ra vào một kho hàng. Bạn thấy hàng đang dồn vào kho, nhưng không biết chắc chủ kho định bán ngay, trữ lại hay chỉ chuyển sang kho khác. Muốn chắc hơn, bạn phải nhìn thêm giá ngoài chợ.' },

      { type: 'h', text: 'Dữ liệu phái sinh: open interest và funding như bức tranh tâm lý' },
      { type: 'p', text: '<strong>Open interest (OI)</strong> là tổng số hợp đồng futures đang mở, chưa đóng. <strong>Funding rate</strong> là khoản thanh toán định kỳ giữa bên long và bên short của hợp đồng vĩnh cửu: dương thì long trả short, âm thì short trả long. Cơ chế và cách đọc OI cùng giá đã có ở bài [[c5-b4]]. Ở đây bạn dùng chúng để trả lời một câu: <strong>phía nào đang đông và dùng nhiều đòn bẩy?</strong>' },
      { type: 'more', title: 'Nhắc lại: bốn tổ hợp giá và open interest', blocks: [
        { type: 'table', head: ['Giá', 'Open interest', 'Cách đọc thường gặp'], rows: [
          ['Tăng', 'Tăng', 'Có tiền mới mở vị thế theo chiều tăng; nếu funding cũng cao, phía long có thể đang đông'],
          ['Tăng', 'Giảm', 'Chủ yếu là short đóng lệnh (short squeeze), lực mua mới yếu hơn'],
          ['Giảm', 'Tăng', 'Áp lực short mới tăng; nếu funding âm sâu, phía short có thể đang đông'],
          ['Giảm', 'Giảm', 'Long đóng lệnh hoặc bị thanh lý, thị trường đang xả đòn bẩy']
        ] }
      ] },
      { type: 'figure', name: 'funding-mechanism', caption: 'Funding dương: giá perpetual cao hơn giá chỉ số, long trả short. Funding âm: ngược lại.' },
      { type: 'calc', title: 'Funding cực đoan tốn bao nhiêu (số giả định)', rows: [
        ['Vị thế long, giá trị danh nghĩa', '10.000 USDT'],
        ['Funding rate', '+0,05% mỗi 8 giờ (gấp 5 lần mức cơ sở 0,01%)'],
        ['Số lần thanh toán mỗi ngày', '3 lần'],
        ['Chi phí mỗi ngày', '10.000 × 0,05% × 3 = 15 USDT'],
        ['Chi phí 30 ngày', '15 × 30 = 450 USDT (4,5% giá trị vị thế)'],
        ['Quy ra R, nếu 1R = 50 USDT', '450 ÷ 50 = 9R']
      ], result: 'Lỗi hay gặp là tính funding một lần mỗi ngày (5 USDT) thay vì ba lần (15 USDT). Mức này hiếm: BTCUSDT chạm 0,05% lần cuối ngày 05/12/2024; suốt 2025–2026 cao nhất chỉ 0,01%, trung vị khoảng 0,004%.' },
      { type: 'tool', name: 'funding', note: 'Thử thay funding rate và số ngày giữ lệnh để thấy chi phí tăng nhanh thế nào.' },
      { type: 'callout', tone: 'risk', title: 'OI và funding không phải tín hiệu vào lệnh', text: 'Binance Academy nhấn mạnh OI tự nó không dự đoán hướng giá. Funding có thể cực đoan nhiều ngày trước khi đảo chiều. Short chỉ vì "funding quá cao" là cách nhanh để bị squeeze. Dữ liệu này chỉ được phép <strong>chặn</strong> một lệnh (khi funding vượt ngưỡng), không được phép tạo ra lệnh.' },

      { type: 'more', title: 'BTC dominance (tỷ lệ thống trị của bitcoin)', blocks: [
        { type: 'formula', title: 'Tỷ lệ thống trị của bitcoin', expr: 'BTC dominance = Vốn hóa BTC ÷ Tổng vốn hóa thị trường crypto × 100%', vars: [['Vốn hóa BTC', 'Giá BTC × cung lưu hành'], ['Tổng vốn hóa', 'Gồm cả altcoin và stablecoin']] },
        { type: 'calc', title: 'Dominance tăng dù BTC đứng giá (số giả định)', rows: [
          ['Ban đầu', '1.680 tỷ ÷ 2.800 tỷ USD = 60%'],
          ['Altcoin giảm, tổng vốn hóa mất 100 tỷ, BTC đứng giá', '1.680 ÷ 2.700 ≈ 62,2%']
        ], result: 'Dominance tăng có thể chỉ vì altcoin giảm mạnh hơn. Luôn đọc cùng giá BTC.' },
        { type: 'p', text: 'Stablecoin cũng nằm trong tổng vốn hóa, nên khi tiền rút về stablecoin, dominance có thể giảm mà altcoin không hề tăng. Khóa không dùng dominance trong quy tắc nào.' }
      ] },

      { type: 'h', text: 'Công cụ miễn phí và nguyên tắc diễn giải' },
      { type: 'table', head: ['Loại dữ liệu', 'Nơi xem miễn phí (tham khảo)'], rows: [
        ['Giá, vốn hóa, cung, dominance', 'CoinGecko, CoinMarketCap, TradingView (mã BTC.D)'],
        ['OI, funding, tỷ lệ long/short', 'Binance Futures → Data → Trading Data; CoinGlass (tổng hợp OI, funding, thanh lý từ nhiều sàn)'],
        ['Tổng cung stablecoin', 'DefiLlama (mục Stablecoins); trang minh bạch của đơn vị phát hành'],
        ['Tra một địa chỉ, một giao dịch', 'Trình duyệt blockchain (block explorer) như mempool.space cho BTC, Etherscan cho ETH'],
        ['Dòng tiền sàn, ví lớn', 'Glassnode, CryptoQuant: có gói miễn phí nhưng giới hạn chỉ số và độ phân giải dữ liệu']
      ] },
      { type: 'p', text: 'Các công cụ trên chỉ là ví dụ để bạn biết bắt đầu từ đâu, không phải khuyến nghị. Mỗi nơi dùng nhãn ví và phương pháp tổng hợp riêng, nên cùng một chỉ số có thể lệch nhau giữa hai trang. Gói miễn phí thường chỉ có dữ liệu theo ngày hoặc bị trễ. Hãy ghi rõ nguồn và khung thời gian mỗi khi chép số vào nhật ký, và so ít nhất hai nguồn trước khi kết luận.' },
      { type: 'steps', items: [
        { title: 'Hỏi "so với cái gì?"', text: 'So với trung vị (số đứng giữa khi xếp từ nhỏ tới lớn) 90 ngày của chính nó. Funding 0,012% nghe nhỏ, nhưng gấp 3 lần trung vị 0,004%.' },
        { title: 'Tìm xác nhận từ giá', text: 'Dữ liệu on-chain chỉ có giá trị khi khớp với cấu trúc giá. Netflow âm mà giá vẫn tạo LH/LL thì giá thắng.' },
        { title: 'Chỉ một ngưỡng đổi quyết định', text: 'Funding từ 0,05% mỗi 8 giờ trở lên: không mở long mới. Từ −0,05% trở xuống: không mở short mới. Mọi thứ còn lại, kể cả funding cao gấp mấy lần trung vị hay OI tăng nhanh, chỉ ghi vào nhật ký. Không số nào ở đây cho phép nới dừng lỗ.' },
        { title: 'Ghi vào nhật ký', text: 'Ghi các chỉ số lúc vào lệnh để khi đủ lệnh (bài [[c7-b2]]) bạn kiểm tra được chúng có giúp gì cho hệ thống của mình không.' }
      ] },
      { type: 'p', text: '<strong>5 lỗi diễn giải phổ biến</strong> bạn nên tránh:' },
      { type: 'list', ordered: true, items: [
        '<strong>Coi một giao dịch lớn là ý định bán</strong>: chuyển ví nội bộ, lưu ký ETF, OTC đều trông giống "nạp lên sàn".',
        '<strong>Nhìn một ngày thay vì xu hướng</strong>: netflow và cung stablecoin chỉ có ý nghĩa khi duy trì nhiều ngày, nhiều tuần.',
        '<strong>Coi funding cao là tín hiệu short</strong>: funding có thể cao kéo dài trong xu hướng tăng mạnh.',
        '<strong>Chọn dữ liệu hợp với quan điểm sẵn có</strong>: thiên kiến xác nhận (xem bài [[c6-b4]]). Hãy ghi ra dữ liệu ủng hộ và dữ liệu phản bác trước khi quyết định.',
        '<strong>Tin ảnh chụp màn hình trên mạng xã hội</strong>: tự mở công cụ gốc, kiểm tra khung thời gian và đơn vị.'
      ] },
      { type: 'scenario', title: 'Cảnh báo "cá voi chuyển 5.000 BTC vào sàn"', setup: 'Một tài khoản mạng xã hội đăng: "Cá voi vừa nạp 5.000 BTC lên sàn, chuẩn bị xả!" Trang và Hiếu cùng đang giữ một vị thế long có dừng lỗ theo cấu trúc.', bad: 'Trang hoảng sợ đóng lệnh long, rồi mở short đòn bẩy cao vì tin sắp sập. Hóa ra đó là sàn chuyển ví nội bộ. Giá tăng, lệnh short dừng lỗ, lệnh long đã đóng mất phần lãi.', good: 'Hiếu kiểm tra nhãn ví trên trình duyệt blockchain và công cụ on-chain, xem giá có phá cấu trúc không. Không có xác nhận từ giá thì giữ nguyên kế hoạch: dừng lỗ vẫn ở điểm vô hiệu, không hành động theo một dòng tin.' }
    ],
    keyPoints: [
      'Netflow = Inflow − Outflow; coin vào sàn nhiều gợi ý nguồn cung sẵn sàng bán tăng, nhưng dữ liệu có sai số.',
      'Tổng cung stablecoin là chỉ báo chậm về tiền vào ra hệ sinh thái, dùng cho xu hướng vài tuần đến vài tháng.',
      'Funding từ 0,05% mỗi 8 giờ: không long mới; từ −0,05% trở xuống: không short mới. Mức này hiếm với BTC.',
      'Một con số chỉ có nghĩa khi so với chính lịch sử của nó, ví dụ trung vị 90 ngày.',
      'Dữ liệu dòng tiền được phép chặn một lệnh, không được phép tạo ra lệnh; điểm vào vẫn theo setup.'
    ],
    practice: [
      'Mở Binance Futures → Data → Trading Data, ghi funding BTCUSDT gần nhất và funding cao nhất, thấp nhất trong 7 ngày. Xong khi bạn trả lời được: có lần nào vượt ±0,05% không?',
      'Mở <a href="https://etherscan.io/accounts">danh sách ví lớn của Etherscan</a>, chọn một ví có nhãn sàn, xem 10 giao dịch gần nhất và đếm số lần đi tới hoặc đến từ một ví khác cùng nhãn sàn. Ghi con số đó cạnh câu "cá voi nạp sàn" lần tới bạn gặp.'
    ],
    quiz: [
      { q: 'Trong một ngày, 8.000 ETH được nạp vào các sàn và 11.000 ETH được rút ra. Netflow là bao nhiêu và thường được hiểu thế nào?', options: ['+3.000 ETH, lượng coin sẵn sàng bán trên sàn tăng', '+19.000 ETH, thanh khoản trên sàn tăng mạnh trong ngày', '−19.000 ETH, nhà đầu tư đang rút tiền khỏi sàn hàng loạt', '−3.000 ETH, coin sẵn sàng bán trên sàn giảm'], answer: 3, explain: 'Netflow = 8.000 − 11.000 = −3.000 ETH. Coin rút ra nhiều hơn vào, thường được hiểu là lượng coin sẵn sàng bán giảm, áp lực bán ngắn hạn giảm. +3.000 là trừ ngược (rút ra − nạp vào) nên sai dấu; ±19.000 là cộng hai dòng thay vì trừ.' },
      { q: 'Giá BTC tăng mạnh, OI tăng dựng đứng, funding +0,08% mỗi 8 giờ nhiều ngày liền. Hành động hợp lý nhất là gì?', options: ['Mở short ngay vì funding +0,08% quá cao báo hiệu đỉnh, giá sắp đảo chiều', 'Tăng đòn bẩy long vì OI tăng cùng giá xác nhận tiền mới đang vào xu hướng', 'Không mở long mới vì funding đã vượt 0,05%; lệnh đang có giữ nguyên dừng lỗ', 'Bỏ qua vì dữ liệu phái sinh chỉ phản ánh futures, không liên quan đến giá spot'], answer: 2, explain: 'Funding 0,08% đã vượt ngưỡng 0,05%, nên quy tắc cấm mở long mới. Funding cao kéo dài và OI tăng mạnh cho thấy long đông và dùng nhiều đòn bẩy, rủi ro quét thanh lý cao. Short chỉ vì funding là đánh cược đảo chiều: funding có thể cực đoan nhiều ngày trước khi đảo, dễ bị squeeze. Tăng đòn bẩy khi đám đông đã đông làm tăng rủi ro. Thanh lý trên futures kéo cả giá spot, nên không nên bỏ qua dữ liệu phái sinh.' },
      { q: 'Funding BTC hôm nay là 0,012% mỗi 8 giờ, trung vị 90 ngày của nó là 0,004%. Bạn đang có một setup long hạng A. Theo quy tắc của khóa, xử lý thế nào?', options: ['Vẫn được vào long; ghi nhật ký rằng funding gấp 3 lần trung vị', 'Không được vào long, vì funding đã cao gấp 3 lần mức thường thấy', 'Chuyển sang short, vì phía long đang đông hơn hẳn bình thường', 'Vào long với khối lượng gấp đôi, vì phía mua đang chiếm ưu thế'], answer: 0, explain: 'Ngưỡng cấm long mới là 0,05%, còn xa 0,012%. Cao so với trung vị là thông tin để ghi lại, chưa phải lý do cấm. Short chỉ vì phía long đông là dùng dữ liệu làm tín hiệu. Khối lượng luôn tính từ rủi ro và dừng lỗ, không theo funding.' },
      { q: 'Vì sao không nên coi mọi cảnh báo "cá voi nạp coin lên sàn" là tín hiệu bán?', options: ['Vì phí rút về lại ví cao nên cá voi ít khi bán ngay sau khi nạp', 'Vì có thể là chuyển ví nội bộ, lưu ký quỹ hoặc OTC; cần giá xác nhận', 'Vì cá voi thường nạp coin làm ký quỹ mở long, nên giá dễ tăng hơn', 'Vì lượng coin cá voi nắm quá nhỏ so với khối lượng giao dịch mỗi ngày'], answer: 1, explain: 'Giao dịch lớn có nhiều mục đích và nhãn ví không hoàn hảo, nên cần giá xác nhận. Phí rút không ngăn ai bán. Nạp để ký quỹ là có thể, nhưng không cho biết họ sẽ long hay short. Một ví lớn vẫn có thể đủ coin để làm giá dịch chuyển.' }
    ],
    sources: [
      { title: 'The Power of Netflow: Understanding the Indicator and How it Underscores Binance’s Strength', url: 'https://www.binance.com/en/blog/markets/the-power-of-netflow-understanding-the-indicator-and-how-it-underscores-binances-strength-1574629156748725279', note: 'Binance Blog, 28/02/2024, tiếng Anh' },
      { title: 'What Is Open Interest?', url: 'https://www.binance.com/en/academy/articles/what-is-open-interest', note: 'Binance Academy, tiếng Anh' },
      { title: 'What Is BTC Dominance?', url: 'https://www.binance.com/en/academy/articles/what-is-btc-dominance', note: 'Binance Academy, tiếng Anh' },
      { title: 'Introduction to Binance Futures Funding Rates', url: 'https://www.binance.com/en/support/faq/detail/360033525031', note: 'Binance FAQ, tiếng Anh' },
      { title: 'Binance Futures API: lịch sử funding rate', url: 'https://fapi.binance.com/fapi/v1/fundingRate?symbol=BTCUSDT', note: 'Dữ liệu công khai, khóa học tự đếm ngày 26/12/2026' },
      { title: 'Ethereum Top Accounts by ETH Balance', url: 'https://etherscan.io/accounts', note: 'Etherscan, danh sách ví lớn có nhãn, tiếng Anh' }
    ],
    updated: '2026-12'
  },

  'c3-b4': {
    duration: 10,
    level: 'Cơ bản',
    summary: 'Lịch tin vĩ mô theo giờ Việt Nam, lịch unlock và niêm yết, "mua tin đồn bán sự thật", bài học 10/10/2025 và bộ quy tắc giao dịch quanh tin để không bị FOMO.',
    goals: [
      'Lập lịch tin vĩ mô hàng tháng theo giờ Việt Nam, tính đúng giờ mùa hè và mùa đông của Mỹ',
      'Áp dụng bộ quy tắc cụ thể trước, trong và sau tin lớn',
      'Kiểm chứng nguồn tin và nhận diện nhóm kèo, tin giả trên mạng xã hội'
    ],
    blocks: [
      { type: 'p', text: 'Trong 23 lần công bố CPI từ 01/2025 đến 12/2026, biên độ giá BTC trong 30 phút sau tin là 1,09% (trung vị), gấp khoảng 2,3 lần 30 phút trước tin. Tin tức làm spread giãn rộng, sổ lệnh mỏng đi, giá giật hai chiều quét dừng lỗ. Bài này cho bạn một lịch cụ thể và một bộ quy tắc để đối xử với tin tức như <strong>một rủi ro cần quản lý</strong>, không phải một cơ hội phải chớp.' },

      { type: 'h', text: 'Lịch tin vĩ mô theo giờ Việt Nam' },
      { type: 'p', text: 'Hai loại tin Mỹ ảnh hưởng mạnh nhất lên crypto là <strong>CPI</strong> (chỉ số giá tiêu dùng, thước đo lạm phát) và <strong>quyết định lãi suất của FOMC</strong>. <strong>Bảng lương</strong> (báo cáo việc làm Employment Situation, hay gọi là NFP) cũng gây biến động lớn. Mỹ đổi giờ hai lần mỗi năm: năm 2027 giờ mùa hè (EDT) kéo dài từ 14/03 đến 07/11, trước và sau đó là giờ mùa đông (EST). Giờ Việt Nam (UTC+7) không đổi, nên giờ tin theo giờ Việt Nam lệch đi 1 tiếng.' },
      { type: 'table', head: ['Sự kiện', 'Giờ Mỹ (ET)', 'Giờ VN khi Mỹ theo giờ mùa hè', 'Giờ VN khi Mỹ theo giờ mùa đông', 'Nửa đầu năm 2027 (giờ VN)'], rows: [
        ['CPI Mỹ (BLS)', '08:30', '19:30', '20:30', '13/01, 11/02, 10/03 lúc 20:30; 13/04, 12/05, 10/06 lúc 19:30'],
        ['Bảng lương (BLS)', '08:30', '19:30', '20:30', '08/01, 05/02, 05/03 lúc 20:30; 02/04, 07/05, 04/06 lúc 19:30'],
        ['Quyết định lãi suất FOMC', '14:00', '01:00 sáng hôm sau', '02:00 sáng hôm sau', '02:00 ngày 28/01; 01:00 các ngày 18/03, 29/04, 10/06'],
        ['Họp báo Chủ tịch Fed', '14:30', '01:30 sáng hôm sau', '02:30 sáng hôm sau', '30 phút sau mỗi quyết định FOMC'],
        ['Funding Binance (mặc định)', '—', '07:00, 15:00, 23:00', '07:00, 15:00, 23:00', 'Mỗi ngày (sàn có thể đổi chu kỳ khi biến động mạnh)'],
        ['Chứng khoán Mỹ mở cửa', '09:30', '20:30', '21:30', 'Các ngày giao dịch trong tuần']
      ] },
      { type: 'callout', tone: 'tip', title: 'Cách lập lịch mỗi tháng', text: 'Đầu mỗi tháng, mở lịch chính thức của BLS (CPI, việc làm) và lịch FOMC trên trang Fed. Ghi vào lịch điện thoại theo giờ Việt Nam, đặt nhắc trước 1 giờ. Lỗi hay gặp là ghi CPI 20:30 quanh năm, hoặc ghi FOMC đúng ngày của Mỹ trong khi ở Việt Nam đã sang ngày hôm sau. Đừng dựa vào ảnh lịch tin do người khác chụp lại vì dễ sai giờ khi Mỹ đổi giờ.' },
      { type: 'p', text: 'Ngoài tin vĩ mô, crypto còn có lịch riêng: <strong>lịch mở khóa token</strong> (xem bài [[c3-b1]]), <strong>niêm yết</strong> hoặc hủy niêm yết trên sàn lớn, nâng cấp mạng lưới, và các phán quyết pháp lý. Với tin pháp lý ở Việt Nam, hãy đọc văn bản gốc trên cổng thông tin Chính phủ (xem bài [[c1-b6]]).' },

      { type: 'h', text: '"Mua tin đồn, bán sự thật" và vì sao giá phản ứng ngược' },
      { type: 'p', text: 'Giá phản ứng với <strong>phần bất ngờ so với kỳ vọng</strong>, không phải với tin tốt hay xấu. Nếu thị trường đã chờ một tin tốt nhiều tuần, người mua sớm đã có lãi và chờ đúng ngày tin ra để bán. Đó là hiện tượng "mua tin đồn, bán sự thật" (buy the rumor, sell the news).' },
      { type: 'list', items: [
        '<strong>Niêm yết trên sàn lớn</strong>: token thường tăng mạnh khi có tin đồn hoặc thông báo, rồi nhiều trường hợp giảm sau khi giao dịch mở vì người mua sớm chốt lời.',
        '<strong>Sự kiện được chờ từ lâu</strong>: halving, nâng cấp mạng, ETF. Ngày diễn ra chưa chắc là ngày tăng giá.',
        '<strong>Tin vĩ mô</strong>: giá phản ứng với phần lệch so với dự báo, theo cả hai chiều.'
      ] },
      { type: 'figure', name: 'emotion-cycle', caption: 'Vòng cảm xúc: hưng phấn nhất thường gần đỉnh, tuyệt vọng nhất thường gần đáy. Tin tức khuếch đại mọi pha.' },
      { type: 'example', title: 'Cú giật đầu tiên có hay đảo chiều không', text: 'Khóa đo nến 1 phút BTC/USDT của 23 lần CPI (01/2025–12/2026): hướng của 5 phút đầu vẫn giữ sau 30 phút ở 19 lần, nhưng có 7 lần giá quét cả hai phía từ 0,3% trở lên. Với 16 lần FOMC, sau 60 phút hướng đầu bị đảo 7 lần. Vậy cú giật đầu không phải tín hiệu để đánh ngược, cũng không phải lợi thế để đuổi theo: mẫu nhỏ và số liệu chưa trừ spread, trượt giá, phí.' },

      { type: 'h', text: 'Bài học từ ngày 10/10/2025' },
      { type: 'example', title: 'Cú sập sau thông báo thuế quan', text: 'Chiều muộn thứ Sáu 10/10/2025 (giờ Mỹ), sau thông báo thuế quan 100% với hàng nhập khẩu Trung Quốc, thị trường crypto chứng kiến đợt thanh lý lớn nhất lịch sử: khoảng <strong>19 tỷ USD vị thế đòn bẩy bị thanh lý trong 24 giờ</strong>, hơn 1,6 triệu tài khoản bị thanh lý. Theo CoinGecko, giai đoạn dữ dội nhất rơi vào khoảng 20:50–21:30 UTC, tức khoảng 03:50–04:30 sáng thứ Bảy 11/10 theo giờ Việt Nam, lúc phần lớn trader Việt đang ngủ. Một số chiến lược tưởng đã phòng hộ cũng bị đóng qua cơ chế tự động giảm đòn bẩy (ADL, xem bài [[c5-b3]]).' },
      { type: 'list', items: [
        'Tin lớn có thể đến <strong>ngoài lịch</strong>, vào cuối tuần, lúc bạn ngủ. Chỉ có dừng lỗ đặt sẵn và đòn bẩy thấp bảo vệ bạn.',
        'Thanh khoản mỏng hơn vào cuối tuần: nửa cuối năm 2026, khối lượng BTC/USDT spot cuối tuần chỉ bằng khoảng 57% ngày thường.',
        'Tài khoản cross dùng chung toàn bộ số dư làm ký quỹ, một vị thế thua kéo theo cả ví.'
      ] },
      { type: 'callout', tone: 'risk', title: 'Dừng lỗ có thể khớp tệ hơn giá bạn đặt', text: 'Trong tin lớn, lệnh stop-market vẫn khớp nhưng có thể trượt xa. Lệnh stop-limit có thể không khớp khi giá lao qua giá limit, để vị thế tiếp tục lỗ. Khoản lỗ thực tế có thể vượt 1R. Cách phòng duy nhất chắc chắn là khối lượng nhỏ hoặc không có vị thế khi tin ra.' },
      { type: 'calc', title: 'Trượt giá khi tin ra (số giả định)', rows: [
        ['Tài khoản', '5.000 USDT, rủi ro 1% = 50 USDT (1R)'],
        ['Long BTC, dừng lỗ stop-market', 'Vào 80.000, dừng 79.200, khoảng cách 800'],
        ['Phí hai chiều cho 1 BTC', '(80.000 + 79.200) × 0,05% = 79,6 USDT'],
        ['Khối lượng (bài [[c6-b1]])', '50 ÷ (800 + 79,6) = 0,0568, làm tròn xuống 0,056 BTC'],
        ['CPI ra, giá lao xuống, lệnh khớp tại', '78.900'],
        ['Lỗ thực tế, gồm phí', '1.100 × 0,056 + 4,45 ≈ 66,05 USDT'],
        ['Tính theo R', '66,05 ÷ 50 ≈ 1,32R']
      ], result: 'Kế hoạch mất 1R, thực tế mất khoảng 1,3R. Lỗi hay gặp là ghi −1R vào nhật ký vì dừng lỗ "đã khớp".' },
      { type: 'calc', title: 'Giảm khối lượng trước tin để trượt giá vẫn trong 1R', rows: [
        ['Giả sử dừng lỗ trượt thêm 50%', '800 × 1,5 = 1.200, tức khớp ở 78.800'],
        ['Phí hai chiều cho 1 BTC', '(80.000 + 78.800) × 0,05% = 79,4 USDT'],
        ['Khối lượng tối đa giữ qua tin', '50 ÷ (1.200 + 79,4) = 0,0391, làm tròn xuống 0,039 BTC'],
        ['Cần đóng bớt', '0,056 − 0,039 = 0,017 BTC']
      ], result: 'Đóng bớt 0,017 BTC trước khoảng cấm. Dừng lỗ giữ nguyên ở 79.200.' },

      { type: 'h', text: 'Bộ quy tắc giao dịch quanh tin' },
      { type: 'steps', items: [
        { title: 'Từ 30 phút trước tin', text: 'Không mở lệnh mới. Với lệnh đang mở: hoặc đóng, hoặc giảm khối lượng sao cho lỗ khi trượt 1,5 lần khoảng dừng lỗ vẫn không quá 1R. Kiểm tra dừng lỗ là stop-market và đã đặt trên sàn.' },
        { title: 'Khi tin ra', text: 'Không mở lệnh mới trong 30 phút sau CPI và bảng lương. Với FOMC, khoảng cấm kéo tới 30 phút sau khi họp báo bắt đầu, tức 60 phút sau quyết định (bộ quy tắc bài [[c5-b9]]). Không mua đuổi nến xanh đầu tiên hay bán đuổi nến đỏ đầu tiên. Không dời dừng lỗ ra xa.' },
        { title: 'Sau khoảng cấm', text: 'Chờ một nến H1 mở và đóng hoàn toàn sau tin. Chấm lại setup từ đầu vì tin có thể đã phá vùng cũ. Chỉ vào nếu vẫn là hạng A, với khối lượng tính từ dừng lỗ mới.' },
        { title: 'Tin ngoài lịch', text: 'Tin chiến tranh, thuế quan, sàn sập: không giao dịch theo tiêu đề. Kiểm tra dừng lỗ, không mở lệnh mới, chờ ít nhất một nến H4 đóng và biên độ nến H1 về dưới 1,5 lần trung vị 20 nến H1 trước tin (ngưỡng gợi ý của khóa).' },
        { title: 'Ghi nhật ký', text: 'Ghi lại tin, phản ứng giá và cảm xúc của bạn. Sau vài tháng bạn sẽ biết mình có nên giao dịch quanh tin hay không.' }
      ] },
      { type: 'example', title: 'Một tin ngoài lịch: đầu tháng 12/2026', text: 'Ngày 02/12/2026, NSA (cơ quan an ninh mật mã Mỹ) ra cảnh báo về mật mã hậu lượng tử. BTC từ 58.935 USD lúc mở cửa ngày 03/12 xuống 40.833 USD ngày 05/12, giảm 30,7% trong chưa đầy ba ngày. Không có lịch nào báo trước. Người dùng đòn bẩy thật 3x không đặt dừng lỗ mất hơn 90% vốn; người có dừng lỗ 1R mất khoảng 1R cộng phần trượt giá.' },
      { type: 'checklist', key: 17, title: 'Kiểm tra trước ngày có tin lớn', doneText: 'Đã sẵn sàng cho giờ tin. Không mở lệnh mới trong khoảng cấm.', waitText: 'Còn mục chưa xong. Xử lý trước khi vào khoảng cấm.', items: [
        'Đã ghi giờ tin theo giờ Việt Nam (đã tính giờ mùa hè/mùa đông của Mỹ)',
        'Mọi vị thế đang mở đều có dừng lỗ stop-market đặt sẵn trên sàn',
        'Nếu dừng lỗ trượt thêm 50%, tổng lỗ vẫn không quá 1R',
        'Không dùng chế độ cross toàn ví cho vị thế giữ qua tin',
        'Đã quyết định trước: đứng ngoài hay giữ lệnh, không quyết định lúc tin ra'
      ] },

      { type: 'h', text: 'Kiểm chứng nguồn tin, mạng xã hội và nhóm kèo' },
      { type: 'p', text: 'Tin giả, ảnh chụp màn hình chỉnh sửa và tài khoản mạo danh xuất hiện rất nhanh sau mỗi sự kiện. Trước khi hành động theo một tin, hãy tự hỏi ba câu:' },
      { type: 'list', ordered: true, items: [
        '<strong>Nguồn gốc ở đâu?</strong> Trang chính thức của Fed, BLS, SEC, thông báo trên trang của sàn, văn bản trên cổng Chính phủ. Tài khoản mạng xã hội chỉ là người kể lại.',
        '<strong>Thời điểm nào?</strong> Tin cũ bị đăng lại như tin mới là chiêu phổ biến. Xem ngày đăng gốc.',
        '<strong>Ai được lợi?</strong> Người đăng có đang giữ coin đó, nhận tiền quảng bá, hay bán khóa học "tín hiệu" không?'
      ] },
      { type: 'callout', tone: 'risk', title: 'Nhóm kèo và "chuyên gia" gọi vốn', text: 'Nhóm Telegram, Zalo, Facebook hô "kèo x10", "tin nội bộ niêm yết" thường là nơi người tổ chức mua trước rồi bán cho thành viên (pump and dump). Không ai chia sẻ miễn phí tin nội bộ có giá trị thật. Tham gia nhóm gọi vốn, ủy thác, hay hứa lãi cố định có thể khiến bạn mất trắng. Xem thêm bài [[c1-b5]].' },
      { type: 'scenario', title: 'Đêm công bố FOMC', setup: 'Đêm 27/01/2027, FOMC công bố lúc 02:00 sáng 28/01 giờ Việt Nam. Sơn và Hạnh cùng đang long BTC. Buổi chiều giá vừa chạm mục tiêu 2R. Nhóm chat bàn tán "chắc chắn ngừng tăng lãi suất, bơm mạnh".', bad: 'Sơn nghe nhóm chat, nhồi thêm long với đòn bẩy 25x lúc 01:55, không đặt dừng lỗ vì "chắc chắn tăng". Tin ra khác kỳ vọng, giá giảm 4% trước khi trời sáng. Ở 25x, giá chỉ cần đi ngược khoảng 3,5% là chạm giá thanh lý, nên vị thế bị thanh lý. Trưởng nhóm bảo "cá mập đánh úp".', good: 'Hạnh làm theo kế hoạch: chốt 50% ở 2R, dời dừng lỗ phần còn lại về hòa vốn, không mở lệnh mới. Tắt nhóm chat, đi ngủ. Sáng hôm sau Hạnh đọc thông cáo trên trang Fed, xem nến H1 và H4 rồi mới cân nhắc lệnh mới theo setup.' }
    ],
    keyPoints: [
      'CPI và bảng lương Mỹ ra lúc 19:30 giờ VN khi Mỹ theo giờ mùa hè, 20:30 khi theo giờ mùa đông; FOMC công bố lúc 01:00 hoặc 02:00 sáng hôm sau.',
      'Giá phản ứng với phần bất ngờ so với kỳ vọng; "mua tin đồn, bán sự thật" thường xảy ra với niêm yết và sự kiện được chờ lâu.',
      'Ngày 10/10/2025: khoảng 19 tỷ USD bị thanh lý trong 24 giờ, xảy ra lúc rạng sáng giờ VN; chỉ dừng lỗ đặt sẵn và đòn bẩy thấp bảo vệ bạn.',
      'Không mở lệnh mới từ 30 phút trước đến 30 phút sau CPI, bảng lương; với FOMC, đến 30 phút sau khi họp báo bắt đầu. Sau đó chờ một nến H1 đóng.',
      'Kiểm chứng nguồn gốc, thời điểm và động cơ người đăng trước khi hành động theo bất kỳ tin nào.'
    ],
    practice: [
      'Mở lịch BLS và Fed, tạo nhắc trong điện thoại cho CPI, bảng lương, FOMC tháng tới theo giờ Việt Nam. Xong khi mỗi nhắc ghi cả giờ bắt đầu và giờ hết khoảng cấm.',
      'Mở biểu đồ BTC khung 5 phút quanh CPI ngày 10/12/2026 (20:30 giờ Việt Nam), đo thay đổi sau 5 phút, sau 30 phút và biên độ 30 phút đầu. Đáp số: khoảng −0,97%, −0,74% và 1,89%; hướng không đảo.'
    ],
    quiz: [
      { q: 'CPI Mỹ tháng 3/2027 công bố lúc 08:30 giờ miền Đông Mỹ ngày 13/04/2027. Theo giờ Việt Nam là mấy giờ?', options: ['20:30 ngày 13/04', '08:30 ngày 14/04', '19:30 ngày 13/04', '21:30 ngày 13/04'], answer: 2, explain: 'Từ 14/03/2027 Mỹ theo giờ mùa hè (UTC−4), chênh 11 giờ với Việt Nam: 08:30 + 11 = 19:30. 20:30 là giờ khi Mỹ theo giờ mùa đông. 21:30 là giờ chứng khoán Mỹ mở cửa mùa đông. 08:30 ngày 14/04 là quên đổi múi giờ.' },
      { q: 'Tài khoản 5.000 USDT, rủi ro 1%. Long BTC tại 80.000, dừng lỗ stop-market 79.000. Tin ra, lệnh khớp tại 78.500. Tạm bỏ qua phí, lỗ thực tế bao nhiêu R?', options: ['1R', '2R', '1,25R', '1,5R'], answer: 3, explain: 'Khối lượng = 50 ÷ 1.000 = 0,05 BTC. Lỗ thực tế = (80.000 − 78.500) × 0,05 = 75 USDT = 1,5R. 1R là lỗ theo kế hoạch, bỏ qua trượt giá. 1,25R và 2R tính sai khoảng trượt.' },
      { q: 'Một token được đồn sẽ niêm yết trên sàn lớn, đã tăng 80% trong một tuần. Sáng nay sàn xác nhận niêm yết. Theo nguyên tắc "mua tin đồn, bán sự thật", rủi ro chính là gì?', options: ['Giá chắc chắn tăng tiếp vì tin đã được sàn xác nhận chính thức', 'Người mua sớm đã lãi lớn, có thể chốt lời khi tin xác nhận, làm giá giảm', 'Sàn sẽ hủy niêm yết ngay vì token tăng quá 80% trong một tuần', 'Không có rủi ro đáng kể vì sàn lớn đã thẩm định kỹ dự án trước khi niêm yết'], answer: 1, explain: 'Tin đã được kỳ vọng và phản ánh vào giá; người mua sớm có động cơ bán. Tin xác nhận không đảm bảo giá tăng tiếp. Hủy niêm yết ngay chỉ vì giá tăng là không có căn cứ. Sàn thẩm định dự án nhưng không bảo đảm giá.' },
      { q: 'Theo bộ quy tắc giao dịch quanh tin, 20 phút trước giờ FOMC bạn nên làm gì với ý tưởng lệnh mới vừa thấy?', options: ['Không mở; chờ đến 30 phút sau khi họp báo bắt đầu và nến H1 đóng', 'Vào bằng lệnh stop-limit để kiểm soát giá khớp khi tin ra', 'Vào ngay với khối lượng gấp đôi để kịp đón cú giật đầu tiên', 'Vào lệnh không đặt dừng lỗ để tránh bị quét khi giá giật hai chiều'], answer: 0, explain: 'Quy tắc là không mở lệnh mới từ 30 phút trước quyết định đến 30 phút sau khi họp báo bắt đầu. Khối lượng gấp đôi làm tăng rủi ro. Stop-limit có thể không khớp khi giá lao qua. Không đặt dừng lỗ trong tin lớn thì khoản lỗ không còn giới hạn đã tính.' }
    ],
    sources: [
      { title: 'Schedule of Releases for the Consumer Price Index', url: 'https://www.bls.gov/schedule/news_release/cpi.htm', note: 'Cục Thống kê Lao động Mỹ (BLS), lịch 2027, tiếng Anh' },
      { title: 'Schedule of Releases for the Employment Situation', url: 'https://www.bls.gov/schedule/news_release/empsit.htm', note: 'BLS, lịch 2027, tiếng Anh' },
      { title: 'Meeting calendars and information (FOMC)', url: 'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm', note: 'Cục Dự trữ Liên bang Mỹ, lịch 2027 (dự kiến), tiếng Anh' },
      { title: 'October 10 Crypto Crash Explained', url: 'https://www.coingecko.com/learn/october-10-crypto-crash-explained', note: 'CoinGecko Learn, tiếng Anh' },
      { title: 'NSA: cảnh báo về mật mã hậu lượng tử', url: 'https://www.cbsnews.com/news/nsa-post-quantum-security-ai-quantum-computing', note: 'CBS News, 12/2026, tiếng Anh' },
      { title: 'Bitcoin giảm mạnh sau cảnh báo về rủi ro lượng tử', url: 'https://www.cnbc.com/2026/12/05/bitcoin-ai-encryption-quantum-risk.html', note: 'CNBC, 05/12/2026, tiếng Anh' },
      { title: 'Binance Spot market data API (klines)', url: 'https://data-api.binance.vision/api/v3/klines?symbol=BTCUSDT&interval=1m', note: 'Nến 1 phút, khóa học tự đo ngày 26/12/2026' }
    ],
    updated: '2026-12'
  }
};

export default lessons;
