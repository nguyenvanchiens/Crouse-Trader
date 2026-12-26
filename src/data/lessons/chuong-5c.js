const lessons = {
  'c5-b9': {
    duration: 13,
    level: 'Trung cấp',
    summary: '13 quy tắc futures có con số để kiểm tra đúng sai, cách tính trước mọi số của một lệnh, và quy trình 10 bước mở lệnh trên Binance Futures.',
    goals: [
      'Viết được bộ quy tắc futures cá nhân có con số: rủi ro mỗi lệnh, đòn bẩy thật tối đa, giới hạn lỗ ngày và tuần, số lệnh tối đa',
      'Biết khi nào phải dừng trong ngày, kể cả khi đang có lệnh mở',
      'Mở một lệnh futures đúng quy trình trên giao diện Binance: isolated, one-way, đòn bẩy, khối lượng tính sẵn, TP/SL đặt cùng lúc, kiểm tra giá thanh lý',
      'Biết đủ điều kiện nào mới được chuyển từ demo sang tiền thật'
    ],
    blocks: [
      { type: 'h', text: 'Vì sao phải viết quy tắc trước khi mở lệnh' },
      { type: 'p', text: 'Một phân tích sai có dừng lỗ chỉ mất 1R. Thứ làm cháy tài khoản là chuỗi quyết định lúc nóng: vừa thua xong muốn gỡ, vừa thắng xong tăng khối lượng, thấy nến dài thì đuổi. Kahneman và Tversky (1979) chỉ ra con người đau vì mất mát mạnh hơn vui vì được lợi cùng số tiền, nên khi đang lỗ ta dễ liều hơn.' },
      { type: 'p', text: 'Vì vậy hãy quyết định trước, lúc còn bình tĩnh. Nếu một quy tắc cần bạn "cân nhắc tùy tình huống", nó không phải quy tắc. Quy tắc tốt phải có con số và có điều kiện rõ ràng để kiểm tra được: đúng hoặc sai.' },
      { type: 'callout', tone: 'risk', title: 'Thống kê về người giao dịch nhỏ lẻ', text: 'ESMA (2018) ghi nhận 74–89% tài khoản nhà đầu tư nhỏ lẻ giao dịch CFD thua lỗ. Nghiên cứu "Day Trading for a Living?" (2019) cho thấy 97% người kiên trì day trade hợp đồng tương lai ở Brazil hơn 300 ngày bị lỗ. Futures crypto có đòn bẩy cao hơn và chạy 24/7. Bộ quy tắc không làm bạn có lãi; nó giới hạn số tiền mất trong lúc bạn kiểm tra xem mình có lợi thế hay không.' },

      { type: 'h', text: 'Bộ quy tắc mẫu: 13 điều có con số' },
      { type: 'p', text: 'Ví dụ dùng tài khoản 1.000 USDT. Bạn có thể chỉnh con số cho chặt hơn, và chỉ chỉnh vào cuối tuần, khi không có lệnh mở.' },
      { type: 'table', head: ['#', 'Quy tắc', 'Con số mẫu'], rows: [
        ['1', 'Rủi ro tối đa mỗi lệnh (1R)', '0,5–1% vốn (5–10 USDT với tài khoản 1.000 USDT); vốn từ 10.000 USDT: 0,25–0,5%'],
        ['2', 'Đòn bẩy thật tối đa (giá trị danh nghĩa tất cả vị thế ÷ tổng vốn)', '3x'],
        ['3', 'Đòn bẩy trên thanh trượt của sàn', 'Mặc định 5x, trần 10x; giá thanh lý cách giá vào ít nhất 3 lần khoảng dừng lỗ'],
        ['4', 'Chế độ ký quỹ', 'Luôn isolated, one-way'],
        ['5', 'Không có dừng lỗ thì không mở lệnh', 'Dừng lỗ stop-market đặt cùng lúc với lệnh vào'],
        ['6', 'Lỗ tối đa trong ngày', '2R thì nghỉ đến hôm sau. Trước mỗi lệnh: lỗ đã chốt trong ngày + rủi ro đang mở + lệnh mới ≤ 2R'],
        ['7', 'Lỗ tối đa trong tuần', '5R thì nghỉ đến tuần sau'],
        ['8', 'Số lệnh tối đa mỗi ngày', '3 lệnh (kể cả lệnh hòa vốn)'],
        ['9', 'Thua 2 lệnh liên tiếp', 'Dừng trong ngày, dù chưa chạm 2R'],
        ['10', 'Tin vĩ mô lớn', 'CPI, bảng lương: không mở lệnh từ 30 phút trước tới 30 phút sau. FOMC: tới 30 phút sau khi họp báo bắt đầu'],
        ['11', 'Vị thế mở cùng lúc', 'Tối đa 2, tổng rủi ro mở không quá 2R'],
        ['12', 'Lệnh đang lỗ', 'Không dời dừng lỗ ra xa, không nhồi thêm. Không có ngoại lệ'],
        ['13', 'Drawdown tài khoản (sụt từ đỉnh vốn)', 'Sụt 10%: giảm rủi ro mỗi lệnh còn một nửa; sụt 20%: dừng tiền thật, quay lại demo và rà soát (bài [[c6-b3]])']
      ] },
      { type: 'p', text: '<strong>Quy tắc 1 và 2: rủi ro nhỏ và đòn bẩy thật thấp.</strong> Với rủi ro 1% mỗi lệnh, 10 lệnh thua liên tiếp chỉ làm vốn giảm khoảng 9,6% (0,99<sup>10</sup> ≈ 0,904). Với rủi ro 5%, cùng chuỗi đó làm mất khoảng 40%, và bạn cần lãi khoảng 67% mới về lại vốn cũ. Đòn bẩy thật 3x có nghĩa: tổng giá trị danh nghĩa các vị thế không quá 3.000 USDT khi vốn là 1.000 USDT.' },
      { type: 'p', text: '<strong>Quy tắc 3: thanh trượt khác đòn bẩy thật.</strong> Khối lượng tính từ khoảng dừng lỗ. Thanh trượt chỉ quyết định khóa bao nhiêu ký quỹ và giá thanh lý nằm đâu (bài [[c5-b3]]). Tài khoản futures mới còn bị Binance giới hạn 20x trong 30 ngày đầu.' },
      { type: 'p', text: '<strong>Quy tắc 6, 7, 9: giới hạn lỗ.</strong> Phải tính cả lệnh đang mở. Ví dụ hôm nay đã lỗ 1R và đang mở một lệnh 1R. Thêm lệnh 0,5R thì nếu cả hai cùng thua, ngày đó mất 2,5R. Vậy là không được vào, dù mới "chỉ lỗ 1R". Về tuần: chạm 5R (5% vốn) cả 4 tuần liền thì tài khoản giảm khoảng 18,5% (1 − 0,95<sup>4</sup>).' },
      { type: 'calc', title: 'Chuỗi thua xảy ra thường hơn bạn nghĩ (giả định tỷ lệ thắng 40%)', rows: [
        ['Xác suất thua 2 lệnh liên tiếp (tại một thời điểm bất kỳ)', '0,6 × 0,6 = 0,36 → 36%'],
        ['Xác suất thua 5 lệnh liên tiếp', '0,6<sup>5</sup> ≈ 0,078 → khoảng 7,8%'],
        ['Trong 100 lệnh, xác suất gặp ít nhất một chuỗi 5 lệnh thua', 'Khoảng 97,6%'],
        ['Trong 100 lệnh, xác suất gặp ít nhất một chuỗi 8 lệnh thua', 'Khoảng 49%'],
        ['Với rủi ro 1%/lệnh, chuỗi 8 lệnh thua làm mất', '1 − 0,99<sup>8</sup> ≈ 7,7% vốn'],
        ['Với rủi ro 10%/lệnh, cùng chuỗi đó làm mất', '1 − 0,9<sup>8</sup> ≈ 57% vốn']
      ], result: 'Chuỗi thua dài gần như chắc chắn sẽ đến, kể cả khi hệ thống tốt. Điều bạn chọn được là mỗi lần thua mất bao nhiêu.' },
      { type: 'p', text: '<strong>Quy tắc 8: tối đa 3 lệnh mỗi ngày.</strong> Mỗi lệnh tốn phí hai chiều: với phí taker 0,05% mỗi chiều, một vị thế danh nghĩa 2.000 USDT tốn khoảng 2 USDT phí vào và ra, tức 0,2R nếu R là 10 USDT. Mười lệnh như vậy mỗi ngày là 2R phí, bằng cả giới hạn lỗ ngày.' },

      { type: 'h', text: 'Tính trước khi bấm: khối lượng, đòn bẩy thật, giá thanh lý' },
      { type: 'p', text: 'Mọi con số của lệnh phải có trước khi bạn mở giao diện đặt lệnh. Thứ tự luôn là: điểm vô hiệu (dừng lỗ) → số tiền rủi ro → khối lượng → kiểm tra đòn bẩy thật → chọn đòn bẩy trên thanh trượt → kiểm tra giá thanh lý. Lỗi hay gặp là đi ngược: chọn 20x rồi xem "vào được bao nhiêu".' },
      { type: 'formula', title: 'Khối lượng theo rủi ro', expr: 'Khối lượng = Số tiền rủi ro ÷ (|Giá vào − Giá dừng lỗ| + (Giá vào + Giá dừng lỗ) × 0,05%)', vars: [['Số tiền rủi ro', 'Vốn × % rủi ro (1R)'], ['Giá vào', 'Giá dự kiến khớp'], ['Giá dừng lỗ', 'Điểm vô hiệu của ý tưởng, cộng vùng đệm']], note: 'Phần × 0,05% là phí taker hai chiều. Làm tròn XUỐNG theo bước của sàn; làm tròn lên là vượt 1R.' },
      { type: 'calc', title: 'Ví dụ: long BTC (giá giả định)', rows: [['Vốn, rủi ro 1%', '1.000 USDT × 1% = 10 USDT'], ['Giá vào, dừng lỗ', '80.000 và 78.850 → khoảng cách 1.150 USDT (1,44%)'], ['Phí hai chiều mỗi BTC', '(80.000 + 78.850) × 0,05% = 79,4 USDT'], ['Khối lượng', '10 ÷ (1.150 + 79,4) = 0,00813 → làm tròn xuống 0,008 BTC'], ['Giá trị danh nghĩa, đòn bẩy thật', '0,008 × 80.000 = 640 USDT → 0,64x (dưới 3x)'], ['Lỗ nếu chạm dừng lỗ', '9,2 + 0,64 phí = 9,84 USDT, không vượt 1R'], ['Mức chốt 50% ở 2R', '80.000 + 2 × 1.150 = 82.300; vật cản gần nhất phải từ đây trở lên'], ['Ký quỹ ở 5x isolated', '640 ÷ 5 = 128 USDT'], ['Giá thanh lý gần đúng (MMR 0,4%)', '80.000 × (1 − 1/5 + 0,004) = 64.320, cách 19,6%, gấp 13,6 lần khoảng dừng lỗ']], result: 'Mọi con số này phải có trước khi mở phiếu lệnh. Trên phiếu bạn chỉ gõ lại, không quyết định gì thêm.' },
      { type: 'p', text: 'Trần 3x còn giúp lọc lệnh. Với rủi ro 10 USDT, dừng lỗ cách 0,5% cho danh nghĩa 10 ÷ 0,6% ≈ 1.667 USDT (1,7x), vẫn được. Dừng lỗ cách 0,2% cho 10 ÷ 0,3% ≈ 3.333 USDT, vượt 3x, và phí đã chiếm một phần ba R: bỏ lệnh.' },
      { type: 'tool', name: 'position-size', note: 'Nhập vốn, % rủi ro, giá vào và giá dừng lỗ của lệnh bạn định vào. Sau đó chia giá trị danh nghĩa cho vốn để kiểm tra đòn bẩy thật không vượt 3x.' },
      { type: 'tool', name: 'liquidation', note: 'Nhập giá vào và đòn bẩy trên thanh trượt. Giá thanh lý phải cách giá vào ít nhất gấp 3 lần khoảng cách dừng lỗ. Nếu không, hạ đòn bẩy trên thanh trượt.' },

      { type: 'h', text: 'Quy trình mở lệnh từng bước trên Binance Futures' },
      { type: 'p', text: 'Các bước dưới đây đối chiếu với tài liệu hỗ trợ chính thức của Binance (xem mục nguồn). Tên nút có thể đổi theo phiên bản ứng dụng. Làm lần đầu trên Demo Trading.' },
      { type: 'steps', items: [
        { title: '1. Chọn đúng loại hợp đồng', text: 'Vào mục Phái sinh (Derivatives), chọn <strong>USDⓈ-M Futures</strong>, chọn cặp perpetual (ví dụ BTCUSDT Perpetual).' },
        { title: '2. Đặt chế độ vị thế one-way', text: 'Biểu tượng cài đặt góc trên bên phải → Features (Tính năng) → Position Mode → chọn <strong>One-Way Mode</strong>. Theo Binance, không đổi được chế độ khi đang có vị thế hoặc lệnh chờ, nên làm việc này một lần từ đầu.' },
        { title: '3. Chuyển sang Isolated', text: 'Bấm nút chế độ ký quỹ (mặc định hiện chữ Cross) ở phía trên khung đặt lệnh → chọn <strong>Isolated</strong> → Confirm. Binance nói rõ mọi hợp đồng mặc định là Cross và không đổi được khi đang có lệnh chờ hoặc vị thế. Phải chọn trước khi vào lệnh.' },
        { title: '4. Đặt đòn bẩy trên thanh trượt', text: 'Bấm nút đòn bẩy (ví dụ 20x) cạnh nút Isolated, kéo về mức theo quy tắc (ví dụ 5x) → Confirm. Ở chế độ isolated, Binance không cho giảm đòn bẩy của vị thế đang mở, nên phải đặt trước.' },
        { title: '5. Chọn loại lệnh vào', text: 'Limit hoặc market sau khi nến H4 kích hoạt đã đóng (bài [[c5-b6]]). Kiểm tra lại: từ giá hiện tại tới mục tiêu còn ít nhất 2R.' },
        { title: '6. Nhập khối lượng tính sẵn', text: 'Chọn đơn vị là BTC (không phải USDT hay % thanh trượt) và gõ đúng số đã tính, ví dụ 0,008. Không kéo thanh % số dư, vì nó tính theo ký quỹ × đòn bẩy, không theo rủi ro.' },
        { title: '7. Tích ô TP/SL và nhập ngay', text: 'Tích ô <strong>TP/SL</strong> trong khung đặt lệnh. Nhập dừng lỗ 78.850 cho toàn bộ vị thế. Phần chốt lời: 50% (0,004 BTC) ở 82.300. Nếu khung lệnh không cho chốt một phần, bỏ trống ô chốt lời và đặt limit reduce-only 0,004 BTC sau khi khớp. Theo Binance, khi lệnh chính khớp toàn bộ hoặc một phần thì TP và SL có hiệu lực.' },
        { title: '8. Chọn giá kích hoạt', text: 'Dừng lỗ là stop-market, kích hoạt theo Mark Price (bài [[c5-b7]]).' },
        { title: '9. Bấm Mua/Long và kiểm tra tab Positions', text: 'Ngay sau khi khớp, kiểm tra ở tab Positions: kích thước 0,008 BTC, dừng lỗ 78.850 đã hiện, giá thanh lý quanh 64.320, margin ratio khoảng 2%.' },
        { title: '10. Ghi nhật ký rồi rời màn hình', text: 'Ghi lý do vào lệnh, giá vào, SL, TP, R, ảnh chụp biểu đồ.' }
      ] },
      { type: 'callout', tone: 'risk', title: 'Dừng lỗ quá sát có thể bị hủy', text: 'Binance cảnh báo: nếu giá kích hoạt của lệnh phụ (TP/SL) quá gần lệnh chính, khả năng cao lệnh phụ bị hủy khi lệnh chính khớp. Sau khi khớp, luôn kiểm tra tab Positions xem SL còn đó không. Nếu không thấy SL, đặt lại ngay bằng nút thêm TP/SL của vị thế, hoặc đóng lệnh.' },

      { type: 'h', text: 'Checklist trước lệnh và một ngày giao dịch mẫu' },
      { type: 'checklist', key: 25, title: 'Checklist trước khi bấm mở lệnh', waitText: 'Còn mục chưa đạt thì không mở lệnh. Ghi lại mục nào chặn bạn.', items: [
        'Lỗ đã chốt hôm nay + rủi ro đang mở + lệnh này không quá 2R; tuần này chưa lỗ 5R',
        'Chưa thua 2 lệnh liên tiếp hôm nay, và đây không phải lệnh thứ 4 trong ngày',
        'Không nằm trong khoảng cấm quanh CPI, bảng lương, FOMC; funding chưa chạm ±0,05% mỗi 8 giờ',
        'Setup hạng A theo bốn điều kiện ở bài [[c5-b5]]',
        'Dừng lỗ nằm ngoài đáy (đỉnh) nhịp hồi, có vùng đệm 0,2–0,5 ATR',
        'Khối lượng tính từ 0,5–1% vốn, đã gồm phí, đã làm tròn xuống',
        'Vật cản gần nhất cách giá vào ít nhất 2R',
        'Đòn bẩy thật kể cả lệnh đang mở không vượt 3x; không quá 2 vị thế',
        'Isolated, one-way, thanh trượt 5x (không quá 10x)',
        'Giá thanh lý cách giá vào ít nhất gấp 3 lần khoảng dừng lỗ',
        'Dừng lỗ stop-market theo Mark được nhập cùng lúc với lệnh vào',
        'Tôi không vào vì vừa thua, vì sợ lỡ hay vì ai đó gọi kèo'
      ] },
      { type: 'scenario', title: 'Tối có CPI, đã thua 1 lệnh buổi chiều', setup: 'Tháng 1, Mỹ theo giờ mùa đông. Vốn 1.000 USDT, buổi chiều thua 1 lệnh (−1R = −10 USDT). 20:15, BTC tăng mạnh trước giờ CPI 20:30.', bad: 'Khoa muốn gỡ lệnh chiều. Chọn Isolated, kéo thanh trượt lên 50x, dùng 500 USDT làm ký quỹ, định "đi đúng thì đặt dừng lỗ sau". CPI ra, giá giật lên rồi sập 2%. Ở 50x, giá thanh lý chỉ cách khoảng 1,6%. Vị thế bị thanh lý, mất khoảng 500 USDT, tức 50R.', good: 'Ngân thấy mục tin tức trong checklist chưa đạt nên không vào. 23:00 nến H4 đóng, có setup hạng A thật. Lỗ hôm nay 1R cộng lệnh mới 1R là 2R, vừa đúng giới hạn, nên vào 0,008 BTC, isolated 5x, dừng lỗ đặt cùng lúc. Lệnh thua, mất thêm gần 1R. Đã 2 lệnh thua liên tiếp: nghỉ. Cả ngày mất khoảng 20 USDT.' },
      { type: 'p', text: 'Ghi lại mọi lần vi phạm trong <a href="/nhat-ky">nhật ký</a>. Cuối tuần, đếm: bao nhiêu lệnh, bao nhiêu R thắng thua, bao nhiêu lần phạm quy tắc. Một lệnh lãi mà phạm quy tắc vẫn là lệnh xấu. Nếu trong tuần bạn phạm quy tắc từ 2 lần trở lên, tuần sau giảm rủi ro xuống 0,5% mỗi lệnh.' },

      { type: 'h', text: 'Từ demo sang tiền thật' },
      { type: 'p', text: 'Binance Demo Trading dùng tiền ảo trên giao diện gần giống thật, hợp để luyện 10 bước tới khi không sót bước nào. 30 lệnh demo đủ để kiểm tra <strong>kỷ luật</strong>, chưa đủ để nói bạn có <strong>lợi thế</strong>. Muốn nói có lợi thế cần ít nhất 100 lệnh cùng một phiên bản quy tắc, và trung bình vẫn dương sau khi trừ hai lần sai số chuẩn (bài [[c7-b2]] dạy cách tính).' },
      { type: 'p', text: 'Chỉ chuyển sang tiền thật khi qua đủ cổng ở bài [[c7-b4]]. Sau đó rủi ro 0,25–0,5% mỗi lệnh trong 20 lệnh đầu, bằng số vốn bạn chịu được nếu mất hết.' },
      { type: 'callout', tone: 'note', title: 'Khung pháp lý Việt Nam (tra 26/12/2026)', text: 'Nghị quyết 05/2025/NQ-CP thí điểm thị trường tài sản mã hóa không nhắc tới phái sinh. Theo Nghị định 284/2026/NĐ-CP, nhà đầu tư cá nhân trong nước giao dịch không qua tổ chức được cấp phép có thể bị phạt 15–25 triệu đồng (mức 30–50 triệu trong văn bản là của tổ chức; cá nhân bằng một nửa). Quy định này áp dụng sau 6 tháng kể từ khi tổ chức đầu tiên được cấp phép; tới nay chưa tổ chức nào được cấp. Chi tiết ở bài [[c1-b6]]. Khóa học không phải tư vấn pháp lý.' }
    ],
    keyPoints: [
      'Rủi ro 0,5–1% mỗi lệnh, đòn bẩy thật tối đa 3x, thanh trượt mặc định 5x và trần 10x, luôn isolated và one-way.',
      'Lỗ đã chốt trong ngày + rủi ro đang mở + lệnh mới ≤ 2R. Lỗ 5R trong tuần, 3 lệnh trong ngày hoặc thua 2 lệnh liên tiếp là dừng.',
      'Tính xong mọi con số trước khi mở phiếu lệnh; khối lượng đã gồm phí và làm tròn xuống.',
      'Sau khi khớp, xác nhận dừng lỗ vẫn nằm trên sàn. Không thấy thì đặt lại ngay hoặc đóng lệnh.',
      '30 lệnh demo kiểm tra kỷ luật, chưa chứng minh lợi thế. Sang tiền thật phải qua cổng ở bài [[c7-b4]].'
    ],
    practice: [
      'Trên Demo Trading, mở 3 lệnh BTCUSDT nhỏ nhất theo đúng 10 bước. Đạt khi cả 3 lần, ngay sau khi khớp, bạn chỉ ra được: khối lượng đúng, dừng lỗ stop-market đã hiện, giá thanh lý đạt quy tắc 3 lần.',
      'Vốn 1.000 USDT, long ETH vào 3.000, dừng lỗ 2.940, rủi ro 1%, có phí. Đáp số: 0,158 ETH, danh nghĩa 474 USDT, đòn bẩy thật 0,47x.',
      'Đúng hay sai: (1) đã lỗ 1R, đang mở 1R, vào thêm 0,5R; (2) đã lỗ 1R, không có lệnh mở, vào 1R; (3) lãi 2 lệnh, đang mở hai lệnh 1R, vào thêm 0,5R. Đáp án: sai, đúng, sai (đã đủ 2 vị thế và 2R đang mở).'
    ],
    quiz: [
      { q: 'Vốn 1.000 USDT, rủi ro 1%. Long BTC tại 80.000, dừng lỗ 79.600, phí taker 0,05% mỗi chiều. Khối lượng đúng và đòn bẩy thật là bao nhiêu?', options: ['0,010 BTC, 0,8x', '0,025 BTC, 2x', '0,021 BTC, 1,7x', '0,020 BTC, 1,6x'], answer: 3, explain: 'Mỗi BTC mất 400 + 79,8 phí = 479,8. Khối lượng = 10 ÷ 479,8 = 0,0208, làm tròn xuống 0,020; danh nghĩa 1.600 USDT, 1,6x. Ra 0,025 là quên phí, thua sẽ mất gần 12 USDT. Ra 0,021 là làm tròn lên. Ra 0,010 là tính với rủi ro 0,5%.' },
      { q: 'Bạn đã thua 2 lệnh liên tiếp hôm nay, tổng −1,5R. Một setup hạng A xuất hiện. Theo bộ quy tắc, bạn làm gì?', options: ['Vào với rủi ro 0,5R để tổng ngày không vượt 2R', 'Vào lệnh bình thường vì chưa chạm giới hạn 2R', 'Không vào, vì thua 2 lệnh liên tiếp là dừng ngày', 'Vào nếu setup này tốt hơn hẳn hai setup trước'], answer: 2, explain: 'Quy tắc 9 độc lập với giới hạn 2R: thua 2 lệnh liên tiếp là nghỉ tới hôm sau. Vào nhỏ cho vừa giới hạn là lách quy tắc. Cảm giác "setup này tốt hơn" sau hai lệnh thua chính là lý do quy tắc tồn tại.' },
      { q: 'Bạn đang giữ vị thế isolated 20x và nhận ra giá thanh lý quá gần. Muốn nó xa như ở mức 5x thì làm cách nào?', options: ['Kéo thanh trượt của vị thế đang mở về 5x', 'Nạp thêm ký quỹ, hoặc đóng rồi mở lại', 'Đổi vị thế sang cross để dùng cả số dư ví', 'Mở thêm một lệnh cùng chiều ở mức 5x'], answer: 1, explain: 'Binance không cho giảm đòn bẩy của vị thế isolated đang mở, và không đổi được chế độ ký quỹ khi đang có vị thế. Nạp thêm ký quỹ đẩy giá thanh lý ra xa mà không đổi khối lượng. Mở thêm lệnh làm vị thế và rủi ro lớn hơn. Cách tốt nhất vẫn là đặt đúng trước khi vào.' },
      { q: 'Hôm nay bạn đã lỗ 1R và đang mở một lệnh rủi ro 1R. Có setup mới, bạn định vào 0,5R. Theo bộ quy tắc?', options: ['Không vào, vì ngày này có thể lỗ tới 2,5R', 'Vào, vì tổng rủi ro đang mở mới là 1,5R', 'Vào, vì hôm nay mới thua đúng một lệnh', 'Vào với 0,25R thì vừa đủ giới hạn 2R'], answer: 0, explain: 'Cộng cả ba: 1R đã chốt + 1R đang mở + 0,5R mới = 2,5R, vượt 2R. Giảm còn 0,25R vẫn là 2,25R. Chỉ nhìn rủi ro đang mở hoặc số lệnh thua là bỏ sót một phần. Khi lệnh đang mở đã dời dừng lỗ về hòa vốn, rủi ro của nó về gần 0 và bạn tính lại.' }
    ],
    sources: [
      { title: 'How to Switch Between the Cross Margin and Isolated Margin Modes?', url: 'https://www.binance.com/en/support/faq/how-to-switch-between-the-cross-margin-and-isolated-margin-modes-360038075852', note: 'Binance Support, tiếng Anh' },
      { title: 'Leverage and Margin of USDⓈ-M Futures', url: 'https://www.binance.com/en/support/faq/360033162192', note: 'Binance Support: điều chỉnh đòn bẩy, giới hạn 20x trong 30 ngày đầu (cập nhật 27/03/2026), tiếng Anh' },
      { title: 'What are TP/SL Orders and Frequently Asked Questions', url: 'https://www.binance.com/en/support/faq/detail/e1ee1738141c49718550fa9061be4bf3', note: 'Binance Support: tích ô TP/SL khi đặt lệnh, hiệu lực khi khớp một phần (cập nhật 24/08/2026), tiếng Anh' },
      { title: 'What Is Hedge Mode and How to Use It?', url: 'https://www.binance.com/en/support/faq/detail/360041513552', note: 'Binance Support: đổi Position Mode, tiếng Anh' },
      { title: 'Binance Futures Liquidation Protocols', url: 'https://www.binance.com/en/support/faq/detail/360033525271', note: 'Binance Support: margin ratio, khuyến nghị dưới 80%, tiếng Anh' },
      { title: 'Binance Demo Trading', url: 'https://www.binance.com/en/support/faq/detail/b3706b248f2b4b1caabb4bf253bf067f', note: 'Binance Support, tiếng Anh' },
      { title: 'Nghị định số 284/2026/NĐ-CP (toàn văn)', url: 'https://luatminhnguyen.com.vn/nghi-dinh-so-284-2026-nd-cp-quy-dinh-xu-phat-vi-pham-hanh-chinh-ve-tai-san-ma-hoa-va-thi-truong-tai-san-ma-hoa/', note: 'Điều 4 và Điều 9: mức phạt với cá nhân bằng một nửa mức của tổ chức' },
      { title: 'ESMA agrees to prohibit binary options and restrict CFDs', url: 'https://www.esma.europa.eu/press-news/esma-news/esma-agrees-prohibit-binary-options-and-restrict-cfds-protect-retail-investors', note: 'ESMA, 2018, tiếng Anh' }
    ],
    updated: '2026-12'
  },

  'c5-b10': {
    duration: 12,
    level: 'Trung cấp',
    summary: 'Mười thói quen làm cháy tài khoản futures, mỗi thói quen kèm phép tính số tiền mất và quy tắc chặn nó.',
    goals: [
      'Nhận ra 10 hành vi làm cháy tài khoản futures và nhìn thấy chúng bằng con số',
      'Gắn mỗi lỗi với một quy tắc phòng tránh kiểm tra được',
      'Đọc lịch sử lệnh của người khác và chỉ ra lỗi nào đang xảy ra'
    ],
    blocks: [
      { type: 'h', text: 'Mười thói quen, không phải mười lần xui' },
      { type: 'p', text: 'Ngày 10/10/2025, sau thông báo thuế quan 100% với hàng nhập khẩu Trung Quốc, thị trường crypto chứng kiến đợt thanh lý lớn nhất lịch sử: theo CoinGecko, hơn 19 tỷ USD vị thế đòn bẩy bị thanh lý trong 24 giờ, hơn 1,6 triệu tài khoản bị thanh lý. Theo dữ liệu của Amberdata, khoảng 6,93 tỷ USD bị thanh lý chỉ trong 40 phút (20:50–21:30 giờ UTC), khoảng 70% tổng số thanh lý mà Amberdata theo dõi. BTC giảm từ đỉnh khoảng 122.574 USD trong ngày 10/10 xuống 104.782 USD khi đợt bán tháo lắng xuống sang ngày 11/10 (khoảng 14,5%); một số altcoin như SOL có lúc mất hơn 40%.' },
      { type: 'p', text: 'Người mất trắng trong ngày đó thường đã có sẵn một trong các thói quen dưới đây. Mỗi thói quen có một ví dụ số giả định và một quy tắc chặn. Nhớ rằng lỗ càng sâu càng khó gỡ (bài [[c6-b3]]): lỗ 50% cần lãi 100%, lỗ 90% cần lãi 900%.' },
      { type: 'figure', name: 'drawdown-recovery', caption: 'Lỗ càng sâu, mức lãi cần để hoà vốn càng tăng rất nhanh: lỗ 50% cần lãi 100%, lỗ 90% cần lãi 900%.' },


      { type: 'h', text: 'Nhóm 1: lỗi về cấu trúc lệnh (đòn bẩy, dừng lỗ, cross)' },
      { type: 'p', text: '<strong>Lỗi 1: đòn bẩy cao.</strong> Đòn bẩy không làm bạn đoán đúng hơn, nó chỉ làm khoảng cách tới thanh lý ngắn lại. Công thức gần đúng cho long isolated: Giá thanh lý ≈ Giá vào × (1 − 1/Đòn bẩy + MMR).' },
      { type: 'figure', name: 'leverage-liquidation', caption: 'Đòn bẩy càng cao, giá chỉ cần đi ngược một đoạn rất ngắn là chạm thanh lý.' },
      { type: 'example', title: 'Long 50x với toàn bộ ký quỹ (giá giả định)', text: 'Tài khoản 1.000 USDT, dùng hết 1.000 làm ký quỹ, 50x, long BTC 80.000 → giá trị danh nghĩa 50.000 USDT. Giá thanh lý ≈ 80.000 × (1 − 0,02 + 0,004) = 78.720, tức giá chỉ cần giảm 1,6%. Trong dữ liệu 2025–2026, khoảng 4 trong 10 lần giá BTC giảm ít nhất 1,6% trong 24 giờ sau khi vào. Kết quả: mất 1.000 USDT, 100% tài khoản. <strong>Quy tắc chặn:</strong> đòn bẩy thật tối đa 3x; thanh trượt mặc định 5x, trần 10x.' },
      { type: 'p', text: '<strong>Lỗi 2: không đặt dừng lỗ.</strong> Người không đặt dừng lỗ thường nghĩ "mình sẽ tự cắt khi cần". Nhưng những cú sập mạnh nhất diễn ra trong vài phút, thường vào lúc bạn đang ngủ.' },
      { type: 'example', title: 'Giữ long không dừng lỗ qua một cú sập 14,5%', text: 'Tài khoản 1.000 USDT, long BTC với đòn bẩy thật 3x (danh nghĩa 3.000 USDT), không dừng lỗ. BTC giảm 14,5% như ngày 10/10/2025 → lỗ 3.000 × 14,5% = 435 USDT, tức 43,5% tài khoản. Nếu đòn bẩy thật 5x → lỗ 72,5%. Nếu làm đúng quy tắc 1% với dừng lỗ cách 2%, danh nghĩa chỉ khoảng 500 USDT: lỗ 10 USDT, thêm trượt giá 1% là 15 USDT, tức 1,5% tài khoản. <strong>Quy tắc chặn:</strong> không có dừng lỗ thì không mở lệnh; dừng lỗ đặt cùng lúc với lệnh vào.' },
      { type: 'p', text: '<strong>Lỗi 3: dùng cross toàn ví.</strong> Ở chế độ Cross, toàn bộ số dư ví futures cùng đỡ các vị thế. Một vị thế lỗ nặng có thể kéo sập tất cả, và khi thanh lý xảy ra ở cross, mọi lệnh chờ đều bị hủy.' },
      { type: 'example', title: 'Ba lệnh altcoin ở Cross (giả định)', text: 'Ví futures 2.000 USDT, Cross, long 3 altcoin, mỗi lệnh danh nghĩa 4.000 USDT (tổng 12.000, đòn bẩy thật 6x). Altcoin thường đi cùng chiều. Chúng cùng giảm khoảng 16,7% là tổng lỗ 12.000 × 16,7% ≈ 2.000: cả ví về gần 0, trước khi phí thanh lý được tính. Ngày 10/10/2025 có altcoin mất hơn 40%. Nếu dùng Isolated, mỗi lệnh ký quỹ 400 USDT, tệ nhất mất 1.200 USDT và còn 800. Tốt hơn nữa: có dừng lỗ, khi đó mỗi lệnh chỉ mất khoảng 1R. <strong>Quy tắc chặn:</strong> luôn dùng isolated; tối đa 2 vị thế cùng lúc, tổng rủi ro mở không quá 2R.' },
      { type: 'callout', tone: 'risk', title: 'Giá thanh lý thực tế có thể tệ hơn giá hiển thị', text: 'Binance lưu ý khi biến động cực mạnh, mark price có thể nhảy vọt trong một giây và vị thế bị thanh lý ở giá tệ hơn giá thanh lý ước tính. Đừng coi giá thanh lý là "dừng lỗ cuối cùng" có thể tin cậy.' },

      { type: 'h', text: 'Nhóm 2: lỗi khi lệnh đang lỗ (gồng lỗ, nhồi lệnh, dời dừng lỗ)' },
      { type: 'p', text: '<strong>Lỗi 4: gồng lỗ.</strong> Giá chạm vùng dừng lỗ nhưng bạn tắt lệnh dừng lỗ và "chờ giá về". Chốt lỗ là thừa nhận sai, nên ta hay hoãn lại. Một lệnh kế hoạch lỗ 1R có thể thành 5R, 8R. Với R = 10 USDT, một lệnh gồng tới −8R là mất 80 USDT, xóa sạch lợi nhuận của 4 lệnh thắng 2R. <strong>Quy tắc chặn:</strong> SL là lệnh đặt trên sàn, không phải ghi chú trong đầu. Không bao giờ hủy SL khi lệnh đang lỗ.' },
      { type: 'p', text: '<strong>Lỗi 5: nhồi lệnh thua (martingale).</strong> Mỗi lần giá giảm, mua thêm gấp đôi để kéo giá vốn xuống. Chỉ cần giá hồi một chút là có lãi, nên cách này có vẻ hiệu quả. Nhưng khối lượng tăng gấp đôi mỗi lần.' },
      { type: 'calc', title: 'Nhồi gấp đôi mỗi 2.000 USDT (giá giả định, tài khoản 1.000 USDT)', rows: [
        ['Lần 1', 'Long 0,01 BTC tại 80.000 (800 USDT)'],
        ['Lần 2', '0,02 BTC tại 78.000 (1.560 USDT)'],
        ['Lần 3', '0,04 BTC tại 76.000 (3.040 USDT)'],
        ['Lần 4', '0,08 BTC tại 74.000 (5.920 USDT)'],
        ['Tổng', '0,15 BTC, vốn bỏ ra 11.320 USDT, giá vốn trung bình ≈ 75.467'],
        ['Đòn bẩy thật', '11.320 ÷ 1.000 ≈ 11,3x'],
        ['Nếu giá hồi về 76.000', 'Lãi 0,15 × (76.000 − 75.467) ≈ 80 USDT: "thấy chiến thuật hiệu quả"'],
        ['Nếu giá xuống 72.000', 'Lỗ 0,15 × (72.000 − 75.467) ≈ −520 USDT (52% tài khoản)'],
        ['Giá làm lỗ bằng cả tài khoản', '75.467 − 1.000 ÷ 0,15 ≈ 68.800, tức BTC chỉ cần giảm 14% từ 80.000']
      ], result: 'Martingale thắng nhỏ nhiều lần rồi thua một lần lớn hơn tổng tất cả các lần thắng. Một cú giảm 14% như ngày 10/10/2025 là đủ xóa sổ. Quy tắc chặn: chỉ thêm vị thế vào lệnh đang lãi, và khi đó tổng rủi ro không tăng (xem bài [[c5-b8]]).' },
      { type: 'p', text: '<strong>Lỗi 6: dời dừng lỗ ra xa.</strong> Giá sắp chạm SL, bạn kéo SL xuống thêm "một chút". Mỗi lần dời, R thật của lệnh lớn lên, và lợi thế của hệ thống biến mất mà bạn không nhận ra.' },
      { type: 'calc', title: 'Dời dừng lỗ phá hủy kỳ vọng như thế nào', rows: [
        ['Hệ thống gốc', 'Tỷ lệ thắng 40%, thắng 2R, thua 1R'],
        ['Kỳ vọng gốc', '0,4 × 2 − 0,6 × 1 = +0,2R mỗi lệnh'],
        ['Nếu một nửa số lệnh thua bị dời SL thành lỗ 3R', '0,4 × 2 − 0,3 × 1 − 0,3 × 3'],
        ['Kỳ vọng mới', '0,8 − 0,3 − 0,9 = −0,4R mỗi lệnh']
      ], result: 'Hệ thống giả định đang lãi trung bình 0,2R thành lỗ 0,4R mỗi lệnh. Quy tắc chặn: SL chỉ được dời về phía có lợi (thu hẹp rủi ro), không bao giờ ngược lại.' },

      { type: 'h', text: 'Nhóm 3: lỗi cảm xúc và thông tin (trả thù, trade tin, copy trade, all-in)' },
      { type: 'p', text: '<strong>Lỗi 7: trả thù thị trường.</strong> Thua 2 lệnh, bạn tăng gấp đôi rủi ro để gỡ nhanh. Thua tiếp, lại gấp đôi.' },
      { type: 'example', title: 'Tăng rủi ro sau mỗi lệnh thua (giả định)', text: 'Tài khoản 1.000 USDT. Thua 2 lệnh 1% → còn 980,1. Trả thù: lệnh 3 rủi ro 2%, lệnh 4 rủi ro 4%, lệnh 5 rủi ro 8%, cả ba đều thua → còn khoảng 848,3 USDT, tức mất khoảng 15,2% trong một buổi tối, cần lãi khoảng 17,9% để hoà vốn. Nếu giữ đúng quy tắc, bạn dừng ở −2%. <strong>Quy tắc chặn:</strong> thua 2 lệnh liên tiếp là dừng trong ngày; % rủi ro chỉ được chỉnh vào cuối tuần.' },
      { type: 'p', text: '<strong>Lỗi 8: trade tin.</strong> Vào lệnh ngay lúc CPI hay FOMC ra, hy vọng bắt được cú chạy đầu tiên. Giá có thể giật hai chiều và thanh khoản mỏng làm lệnh stop-market khớp xa giá đặt.' },
      { type: 'example', title: 'Trượt giá khi tin ra (giả định)', text: 'Long 0,008 BTC tại 80.000, dừng lỗ stop-market 78.850 (rủi ro kế hoạch 9,2 USDT, chưa phí). Tin ra, giá lao qua 78.850 và lệnh khớp ở 78.200. Lỗ thực tế 0,008 × 1.800 = 14,4 USDT, gần 1,6 lần kế hoạch. Nếu dùng stop-limit, lệnh có thể không khớp, vị thế vẫn mở trong lúc giá tiếp tục rơi. <strong>Quy tắc chặn:</strong> không mở lệnh từ 30 phút trước tới 30 phút sau CPI và bảng lương, FOMC tới 30 phút sau khi họp báo bắt đầu.' },
      { type: 'p', text: '<strong>Lỗi 9: copy trade mà không biết rủi ro.</strong> Bảng xếp hạng thường khoe ROI rất cao trong 30 ngày. Nhưng ROI cao trong thời gian ngắn thường đến từ đòn bẩy cao, và bạn không thấy những tài khoản đã cháy (thiên lệch sống sót). Nếu người dẫn dùng 50x, chỉ cần giá đi ngược 1,6% là toàn bộ số tiền bạn cấp cho lệnh đó có thể mất. Bạn còn vào sau họ một nhịp, giá kém hơn. <strong>Quy tắc chặn:</strong> không copy ai mà bạn không biết đòn bẩy, dừng lỗ và mức sụt vốn tối đa lịch sử; coi toàn bộ số tiền cấp cho copy là có thể mất hết, tối đa 1R (0,5–1% vốn).' },
      { type: 'p', text: '<strong>Lỗi 10: all-in sau chuỗi thắng.</strong> Sau 5 lệnh thắng, tài khoản từ 1.000 lên 1.300 USDT và bạn tin mình đang vào phom. Bạn dùng cả 1.300 làm ký quỹ ở 20x. Giá thanh lý cách giá vào chỉ khoảng 4,6% (1/20 − 0,4%). Một cú giảm 5% là mất toàn bộ 1.300, kể cả phần lãi của cả tháng. <strong>Quy tắc chặn:</strong> % rủi ro cố định mỗi lệnh; chuỗi thắng không phải lý do tăng rủi ro.' },
      { type: 'callout', tone: 'risk', title: 'Số liệu về người giao dịch nhỏ lẻ', text: 'Barber, Lee, Liu, Odean (2014) thấy dưới 1% day trader Đài Loan kiếm được lợi nhuận vượt trội ổn định sau phí. BIS (2023) ghi nhận phần lớn người dùng ứng dụng crypto ở gần như mọi nền kinh tế bị lỗ với bitcoin nắm giữ.' },

      { type: 'h', text: 'Tình huống: cùng một buổi tối, hai kết cục' },
      { type: 'scenario', title: 'Thua lệnh đầu, thị trường biến động mạnh', setup: 'Tài khoản 1.000 USDT. Lệnh đầu tiên trong ngày thua −1R (−10 USDT). Giá BTC bắt đầu giảm nhanh, mạng xã hội đầy ảnh chụp lãi lớn của người short.', bad: 'Bảo short isolated 30x với 400 USDT ký quỹ, không đặt dừng lỗ "vì chắc chắn còn giảm". Thanh lý ở 30x chỉ cách giá vào khoảng 2,9%. Giá bật 3%, mất 400 USDT. Bảo long lại 30x với 500 USDT, giá giảm tiếp 3%, mất nốt. Cuối đêm còn khoảng 90 USDT: mất 91%, cần lãi khoảng 1.000% để hoà vốn.', good: 'Trang xem checklist: mới thua 1 lệnh, lỗ 1R cộng lệnh mới 1R là 2R, còn trong giới hạn. D1 giảm, có setup short hạng A, vào với rủi ro 1%, isolated 5x, dừng lỗ trên đỉnh nhịp hồi. Lệnh thua, mất thêm khoảng 1R. Hai lệnh thua liên tiếp: nghỉ. Tài khoản còn khoảng 980 USDT.' },
      { type: 'table', head: ['Lỗi', 'Quy tắc chặn'], rows: [
        ['Đòn bẩy cao', 'Đòn bẩy thật tối đa 3x, thanh trượt mặc định 5x, trần 10x'],
        ['Không dừng lỗ', 'Không có SL thì không mở lệnh, SL đặt cùng lúc'],
        ['Cross toàn ví', 'Luôn isolated, tối đa 2 vị thế, tổng rủi ro mở ≤ 2R'],
        ['Gồng lỗ', 'Không hủy SL khi lệnh đang lỗ'],
        ['Nhồi lệnh thua', 'Chỉ thêm vào lệnh đang lãi, tổng rủi ro không tăng'],
        ['Dời dừng lỗ', 'SL chỉ dời về phía giảm rủi ro'],
        ['Trả thù', 'Thua 2 lệnh liên tiếp là dừng, lỗ 2R/ngày là dừng'],
        ['Trade tin', 'Không mở lệnh trong khoảng cấm quanh CPI, bảng lương, FOMC'],
        ['Copy trade', 'Biết đòn bẩy, dừng lỗ, sụt vốn tối đa của người dẫn; tiền copy tối đa 1R'],
        ['All-in sau chuỗi thắng', '% rủi ro cố định, chỉ chỉnh vào cuối tuần']
      ] },
      { type: 'p', text: 'Mỗi cuối tuần, mở nhật ký và đánh dấu lệnh nào phạm lỗi nào. Nếu chỉ sửa được một nhóm, hãy sửa nhóm 1 trước: đòn bẩy cao, không dừng lỗ và cross là ba lỗi có thể lấy hết tài khoản trong một đêm.' },
      { type: 'callout', tone: 'tip', title: 'Luyện trên Demo Trading', text: 'Mở phiếu lệnh trên Demo Trading, kéo thanh trượt từ 5x lên 20x và so giá thanh lý ước tính ở hai mức. Không cần khớp lệnh.' }
    ],
    keyPoints: [
      'Ba lỗi lấy hết tài khoản nhanh nhất: đòn bẩy cao, không dừng lỗ, cross. Ở 50x giá chỉ cần đi ngược khoảng 1,6%.',
      'Nhồi gấp đôi 4 lần đưa đòn bẩy thật lên khoảng 11x; giá giảm 14% là lỗ bằng cả tài khoản.',
      'Dời dừng lỗ ra xa ở một nửa số lệnh thua biến kỳ vọng +0,2R thành −0,4R mỗi lệnh.',
      'Trả thù, đánh theo tin, copy và all-in sau chuỗi thắng đều tăng rủi ro theo cảm xúc. Chặn bằng quy tắc có con số.',
      'Khi xem một lịch sử lệnh, hỏi: khối lượng có tăng sau lệnh thua không, lỗ có vượt 1R không, dừng lỗ có bị hủy không.'
    ],
    practice: [
      'Mở 20 lệnh gần nhất trong <a href="/nhat-ky">nhật ký</a> hoặc lịch sử Demo, ghi cạnh mỗi lệnh lỗi nào trong 10 lỗi. Xong khi bạn có một con số cho từng lỗi và chọn một lỗi để sửa trong tháng này.',
      'Tính: long BTC, nhồi gấp đôi ở 80.000, 77.600, 75.200 và 72.800, bắt đầu 0,01 BTC, tài khoản 1.000 USDT. Đáp số: giá vốn trung bình 74.560, đòn bẩy thật 11,2x, lỗ bằng cả tài khoản khi giá về khoảng 67.893 (giảm 15,1%).'
    ],
    quiz: [
      { q: 'Bạn long 0,01 BTC ở 80.000, nhồi 0,02 BTC ở 78.000 rồi 0,04 BTC ở 76.000. Giá xuống 72.000. Lỗ bao nhiêu (chưa phí)?', options: ['80 USDT', '360 USDT', '160 USDT', '560 USDT'], answer: 1, explain: '0,01 × 8.000 = 80; 0,02 × 6.000 = 120; 0,04 × 4.000 = 160; tổng 360 USDT. Không nhồi thì chỉ lỗ 80, nên nhồi hai lần làm lỗ gấp 4,5 lần. Ra 160 là chỉ tính lần cuối; 560 là coi cả 0,07 BTC đều mua ở 80.000.' },
      { q: 'Hệ thống thắng 50%, lệnh thắng 1,5R, lệnh thua 1R. Bạn hay dời dừng lỗ nên một nửa số lệnh thua thành lỗ 2,5R. Kỳ vọng mỗi lệnh là bao nhiêu?', options: ['+0,25R', '+0,125R', '−0,125R', '−0,5R'], answer: 2, explain: '0,5 × 1,5 − 0,25 × 1 − 0,25 × 2,5 = 0,75 − 0,25 − 0,625 = −0,125R. Mức +0,25R là khi không dời dừng lỗ. Ra +0,125R là quên nửa số lệnh thua 1R; −0,5R là tính như mọi lệnh thua đều 2,5R.' },
      { q: 'Ví futures 1.500 USDT ở cross, hai lệnh long altcoin, mỗi lệnh danh nghĩa 3.000 USDT, không dừng lỗ. Cả hai cùng giảm 10%. Tình trạng của ví?', options: ['Lỗ 150 USDT, tức đúng 10% số dư của ví', 'Cả ví đã bị thanh lý vì hai lệnh cùng lỗ', 'Lỗ 300 USDT, vì mỗi lệnh chỉ dùng nửa ví', 'Lỗ 600 USDT, mất 40% ví, chưa bị thanh lý'], answer: 3, explain: 'Lỗ tính trên tổng danh nghĩa: 6.000 × 10% = 600 USDT, bằng 40% ví. Còn 900 USDT, vẫn trên mức duy trì nên chưa thanh lý; điều đó xảy ra khi giá giảm khoảng 24%. Đòn bẩy thật là 4x: mỗi 1% giá đi ngược lấy đi 4% ví.' },
      { q: 'Sau 5 lệnh thắng liên tiếp, cách xử lý nào đúng với bộ quy tắc kỷ luật?', options: ['Giữ nguyên % rủi ro cho lệnh kế tiếp', 'Tăng lên 1,5% vì vốn đã lớn hơn trước', 'Giảm còn 0,5% vì sắp đến lượt thua', 'Nghỉ một tuần để giữ phần lãi đã có'], answer: 0, explain: 'Chuỗi thắng không làm lệnh sau dễ thắng hơn, cũng không làm nó dễ thua hơn. Giữ cùng một tỷ lệ thì số USDT rủi ro đã tự tăng theo vốn. Muốn đổi tỷ lệ thì làm vào cuối tuần, dựa trên số liệu nhật ký.' }
    ],
    sources: [
      { title: 'October 10 Crypto Crash Explained', url: 'https://www.coingecko.com/learn/october-10-crypto-crash-explained', note: 'CoinGecko, 2025, tiếng Anh' },
      { title: 'How $3.21B Vanished in 60 Seconds: October 2025 Crypto Crash Explained Through 7 Charts', url: 'https://www.kaiko.com/resources/how-3-21b-vanished-in-60-seconds-october-2025-crypto-crash-explained-through-7-charts', note: 'Amberdata, 2025 (nay chuyển hướng sang Kaiko): 6,93 tỷ USD thanh lý trong 40 phút, tiếng Anh' },
      { title: 'Binance Futures Liquidation Protocols', url: 'https://www.binance.com/en/support/faq/detail/360033525271', note: 'Binance Support, tiếng Anh' },
      { title: 'The Cross-Section of Speculator Skill: Evidence from Day Trading', url: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=529063', note: 'Barber, Lee, Liu, Odean, Journal of Financial Markets 2014, tiếng Anh' },
      { title: 'Crypto shocks and retail losses (BIS Bulletin 69)', url: 'https://www.bis.org/publ/bisbull69.pdf', note: 'BIS, 2023, tiếng Anh' },
      { title: 'What Is Stop Order?', url: 'https://www.binance.com/en/support/faq/detail/360036351051', note: 'Binance Support: stop-limit vs stop-market, tiếng Anh' }
    ],
    updated: '2026-12'
  },

  'c5-b11': {
    duration: 11,
    level: 'Nâng cao',
    summary: 'Lập lệnh short có kế hoạch, vì sao short khó hơn long, phòng hộ danh mục spot bằng short perpetual, và vì sao không dùng grid có đòn bẩy.',
    goals: [
      'Lập kế hoạch lệnh short có điều kiện, dừng lỗ trên đỉnh cấu trúc và khối lượng tính từ rủi ro',
      'Giải thích ba lý do short khó hơn long: short squeeze, funding âm, xu hướng tăng dài hạn',
      'Tính được kết quả khi phòng hộ một phần danh mục spot bằng short perpetual',
      'Tính được grid long có đòn bẩy mất bao nhiêu khi giá rơi một mạch'
    ],
    blocks: [
      { type: 'h', text: 'Short có kế hoạch: điều kiện, dừng lỗ, khối lượng' },
      { type: 'p', text: 'Short (bán khống) trên perpetual là mở vị thế kiếm lời khi giá giảm. Về thao tác, nó giống long, chỉ bấm nút Bán/Short. Lệnh short hợp lệ phải đạt đủ bốn điều kiện của bài [[c5-b5]], theo chiều ngược lại:' },
      { type: 'list', ordered: true, items: [
        '<strong>Bối cảnh:</strong> D1 có 2 đỉnh và 2 đáy swing gần nhất cùng thấp dần, chưa có nến đóng trên đỉnh gần nhất, giá đóng dưới EMA 50. Không short chỉ vì "tăng nhiều quá rồi".',
        '<strong>Vùng:</strong> giá hồi lên ít nhất 2 ATR(14) H4, tới một vùng kháng cự hoặc hỗ trợ cũ đã bị phá.',
        '<strong>Kích hoạt:</strong> một nến H4 đã đóng dưới đáy nến liền trước.',
        '<strong>Dừng lỗ và R:R:</strong> đỉnh nhịp hồi cộng vùng đệm 0,2–0,5 ATR; đáy H4 gần nhất phải cách giá vào ít nhất 2R.',
        '<strong>Không short khi:</strong> funding từ −0,05% mỗi 8 giờ trở xuống (−0,025% mỗi 4 giờ), hỗ trợ gần hơn 2R, hoặc trong khoảng cấm quanh tin.'
      ] },
      { type: 'calc', title: 'Lệnh short ETH, rủi ro 0,5% (giá giả định)', rows: [['Vốn, rủi ro 0,5%', '1.000 USDT → 5 USDT'], ['Vào short', '3.000'], ['Dừng lỗ', 'Đỉnh nhịp hồi 3.090, ATR(14) H4 = 50, đệm 0,4 ATR = 20 → 3.110'], ['Khoảng dừng lỗ, phí', '110 USDT, thêm (3.000 + 3.110) × 0,05% = 3,06 mỗi ETH'], ['Khối lượng', '5 ÷ 113,06 = 0,0442 → làm tròn xuống 0,044 ETH'], ['Danh nghĩa, đòn bẩy thật', '0,044 × 3.000 = 132 USDT → 0,13x'], ['Lỗ nếu chạm dừng lỗ', '0,044 × 113,06 = 4,97 USDT'], ['Mức 2R', '3.000 − 2 × 110 = 2.780 → lãi gộp 0,044 × 220 = 9,68 USDT'], ['Giá thanh lý gần đúng, isolated 5x, MMR 0,4%', '3.000 × (1 + 0,2 − 0,004) = 3.588, gấp 5,3 lần khoảng dừng lỗ']], result: 'Mọi phép tính giống long, chỉ đảo dấu: dừng lỗ và giá thanh lý nằm phía trên, mục tiêu nằm phía dưới.' },
      { type: 'callout', tone: 'warn', title: 'Lỗi hay gặp: dùng công thức thanh lý của long', text: 'Với short, MMR được trừ đi trong ngoặc: 1 + 1/5 − 0,4%. Cộng MMR ra 3.612, xa hơn thật 24 USDT: bạn tưởng còn đệm trong khi sàn đã đóng lệnh.' },

      { type: 'h', text: 'Vì sao short khó hơn long' },
      { type: 'p', text: '<strong>1. Lỗ không giới hạn và short squeeze.</strong> Long tệ nhất là giá về 0. Short thì giá có thể tăng không giới hạn. Theo Binance Academy, short squeeze xảy ra khi giá tăng mạnh khiến nhiều người short phải đóng vị thế cùng lúc. Muốn đóng short phải mua vào, lệnh mua đó đẩy giá lên thêm, kích hoạt tiếp dừng lỗ và thanh lý của người short khác. Vì vậy lệnh short không có dừng lỗ là lệnh nguy hiểm nhất trong khóa học này.' },
      { type: 'p', text: '<strong>2. Funding âm khi short đông.</strong> Funding âm nghĩa là short trả tiền cho long. Khi bạn short theo đám đông, bạn vừa đứng cùng phía với nhiều người dễ bị squeeze, vừa phải trả phí giữ lệnh.' },
      { type: 'calc', title: 'Chi phí funding âm khi giữ short (giả định)', rows: [
        ['Danh nghĩa vị thế', '10.000 USDT'],
        ['Funding', '−0,05% mỗi 8 giờ (short trả long)'],
        ['Mỗi kỳ', '10.000 × 0,05% = 5 USDT'],
        ['Mỗi ngày (3 kỳ)', '15 USDT'],
        ['Giữ 30 ngày', '15 × 30 = 450 USDT']
      ], result: 'Bằng 4,5% danh nghĩa. Với vốn 1.000 USDT, riêng funding đã lấy 45% tài khoản dù giá không đi đâu. Mức này cũng đã chạm ngưỡng cấm mở short mới.' },
      { type: 'p', text: '<strong>3. Dữ liệu cũ nghiêng về phía long.</strong> Khi chạy hệ thống Donchian 55/20 trên D1 với BTC, ETH, SOL giai đoạn 2020–09/2026, 49 lệnh long cho trung bình +3,19R, còn 40 lệnh short cho −0,02R. Mẫu nhỏ và tương lai có thể khác: BTC đã giảm từ đỉnh 126.080 USD ngày 06/10/2025 xuống quanh 49.000 ngày 26/12/2026, tức khoảng 61%. Nhưng ngay trong đợt giảm vẫn có nhiều nhịp hồi mạnh. Quy ước của khóa học: 30 lệnh short đầu dùng rủi ro 0,5%.' },
      { type: 'callout', tone: 'risk', title: 'Short altcoin nhỏ đặc biệt nguy hiểm', text: 'Coin vốn hóa nhỏ, thanh khoản mỏng có thể tăng vài chục phần trăm trong vài phút. Stop-market có thể khớp xa giá đặt. Khi còn tập, chỉ short BTC hoặc ETH.' },

      { type: 'h', text: 'Phòng hộ (hedge) danh mục spot bằng short perpetual' },
      { type: 'p', text: 'Phòng hộ không phải để kiếm thêm, mà để giảm biến động của tài sản bạn đang giữ, ví dụ khi bạn giữ BTC dài hạn nhưng lo ngại một giai đoạn rủi ro (tin vĩ mô lớn, sự kiện bất định) và không muốn bán spot. Short perpetual một phần số BTC đang giữ sẽ bù một phần lỗ khi giá giảm, và cũng cắt một phần lãi khi giá tăng.' },
      { type: 'p', text: 'Cách tính: phần còn chịu biến động = số coin spot − số coin short. Giữ 1 BTC và short 0,5 BTC thì bạn lãi lỗ như đang giữ 0,5 BTC.' },
      { type: 'calc', title: 'Hedge 50% danh mục 0,5 BTC spot (giá giả định)', rows: [
        ['Giữ spot', '0,5 BTC, giá 80.000 → 40.000 USDT'],
        ['Short perpetual', '0,25 BTC (danh nghĩa 20.000 USDT), Isolated, ký quỹ 10.000 USDT (2x)'],
        ['Giá thanh lý gần đúng của chân short', '80.000 × (1 + 0,5 − 0,004) = 119.680'],
        ['Kịch bản giá giảm về 68.000 (−15%)', 'Spot −6.000; short +3.000; ròng −3.000'],
        ['Kịch bản giá tăng lên 92.000 (+15%)', 'Spot +6.000; short −3.000; ròng +3.000'],
        ['Không hedge', 'Lãi hoặc lỗ 6.000 tùy chiều'],
        ['Funding nếu +0,01%/8 giờ (short nhận)', '20.000 × 0,01% × 3 = 6 USDT/ngày; nếu funding âm thì bạn trả']
      ], result: 'Hedge 50% cắt đôi cả lỗ lẫn lãi. Bạn trả bằng phần lãi bỏ lỡ, phí và có thể cả funding.' },
      { type: 'callout', tone: 'risk', title: 'Spot không cứu được chân short bị thanh lý', text: 'BTC spot nằm ở ví spot, không đỡ ký quỹ cho vị thế short trong ví futures. Nếu giá tăng mạnh, chân short có thể bị thanh lý dù tổng tài sản của bạn vẫn tăng; khi đó bạn mất ký quỹ và mất luôn lớp phòng hộ. Giữ đòn bẩy chân short thấp (1x–2x), kiểm tra giá thanh lý và nạp thêm ký quỹ trước khi margin ratio lên cao.' },
      { type: 'list', items: [
        'Hedge không có dừng lỗ như lệnh thường, nên phải viết sẵn ngày hoặc điều kiện gỡ. Không có điều kiện gỡ thì không mở.',
        'Tỷ lệ hedge (25%, 50%, 100%) quyết định trước và giữ nguyên. Khối lượng short không bao giờ lớn hơn số spot đang giữ.',
        'Ở chế độ one-way, một lệnh short BTC khác sẽ gộp vào vị thế hedge và làm rối dừng lỗ. Nếu cần lệnh short riêng, dùng ETHUSDT. Hedge cũng tính là một trong 2 vị thế được mở.',
        'Hedge 100% đồng nghĩa gần như đứng ngoài thị trường; lúc đó bán bớt spot có khi đơn giản hơn.',
        'Tính cả phí vào ra và funding; hedge kéo dài nhiều tháng có thể tốn đáng kể.'
      ] },

      { type: 'more', title: 'Basis và funding arbitrage: cơ chế và rủi ro', blocks: [
        { type: 'p', text: '<strong>Basis</strong> là chênh lệch giữa giá hợp đồng tương lai và giá spot. Hợp đồng quý (có ngày đáo hạn) thường có giá cao hơn spot khi thị trường lạc quan, và chênh lệch này thu hẹp về 0 khi đáo hạn. Chiến lược "cash and carry": mua spot và short hợp đồng quý cùng khối lượng, giữ tới đáo hạn để hưởng basis.' },
        { type: 'calc', title: 'Basis hợp đồng quý (giá giả định)', rows: [
          ['Spot', '80.000'],
          ['Hợp đồng quý, còn 90 ngày', '81.600'],
          ['Basis', '(81.600 − 80.000) ÷ 80.000 = 2%'],
          ['Quy đổi năm (đơn giản)', '2% × 365 ÷ 90 ≈ 8,1%/năm, trước phí']
        ], result: 'Lãi này đến từ việc chênh lệch hội tụ, không từ đoán hướng giá. Nhưng nó chỉ đạt được nếu bạn giữ được cả hai chân tới cuối.' },
        { type: 'p', text: '<strong>Funding arbitrage</strong> theo tài liệu Binance là chiến lược delta-neutral (trung tính với biến động giá): long spot và short perpetual cùng khối lượng. Lỗ ở chân này được bù bằng lãi ở chân kia, còn bạn thu funding khi funding dương.' },
        { type: 'calc', title: 'Funding arbitrage 1 BTC (giả định)', rows: [
          ['Long spot', '1 BTC × 80.000 = 80.000 USDT'],
          ['Short perpetual', '1 BTC, ký quỹ Isolated 20.000 USDT (4x)'],
          ['Tổng vốn cần', '100.000 USDT'],
          ['Funding giả định', '+0,01% mỗi 8 giờ → 80.000 × 0,03% = 24 USDT/ngày'],
          ['Một năm nếu funding không đổi', '24 × 365 = 8.760 USDT ≈ 8,76% trên vốn 100.000'],
          ['Phí vào ra (giả định spot 0,1%, futures 0,05% mỗi chiều)', '80.000 × 0,1% × 2 + 80.000 × 0,05% × 2 = 240 USDT'],
          ['Giá thanh lý gần đúng chân short 4x', '80.000 × (1 + 0,25 − 0,004) = 99.680, tức giá chỉ cần tăng khoảng 24,6%']
        ], result: 'Giả định 0,01% mọi kỳ là quá lạc quan. Cộng funding thật của BTCUSDT: năm 2025 là 5,13% danh nghĩa, năm 2026 (tới 26/12) là 3,39%, tức khoảng 4,1% và 2,7% trên vốn 100.000, trước phí.' },
        { type: 'p', text: 'Rủi ro thật của chiến lược "trung tính":' },
        { type: 'list', items: [
          '<strong>Sàn sụp đổ:</strong> cả hai chân thường nằm trên cùng một sàn. FTX sụp đổ tháng 11/2022; SEC sau đó cáo buộc tiền của khách hàng FTX bị chuyển sang Alameda Research. Delta-neutral không bảo vệ bạn khỏi rủi ro đối tác: sàn mất thì cả hai chân cùng mất.',
          '<strong>Thanh lý chân short khi giá tăng mạnh:</strong> spot lãi nhưng nằm ở ví khác, chân short có thể bị thanh lý trước khi bạn kịp nạp ký quỹ. Khi đó bạn chỉ còn một chân long trần, không còn trung tính.',
          '<strong>Funding đảo chiều:</strong> Binance nêu rõ khi funding âm, người short phải trả phí thay vì nhận. Funding âm kéo dài làm chiến lược lỗ dần.',
          '<strong>ADL (tự động giảm đòn bẩy):</strong> khi quỹ bảo hiểm không đỡ nổi, vị thế đang lãi bị đóng bớt. CoinGecko ghi nhận trong đợt sập 10/10/2025, nhiều vị thế delta-neutral của market maker và trader chuyên nghiệp bị ADL đóng mất chân short đang lãi, để lại chân long lỗ không được bù.',
          '<strong>Chênh lệch giá cực đoan:</strong> trong biến động mạnh, giá perpetual có thể lệch xa spot, gây lỗ tạm thời trên chân futures đủ lớn để đe dọa ký quỹ.'
        ] },
        { type: 'callout', tone: 'risk', title: '"Không rủi ro" là tín hiệu cảnh báo', text: 'Bất kỳ sản phẩm nào gọi funding arbitrage là "lãi chắc chắn" đều đang bỏ qua rủi ro sàn, thanh lý, funding đảo chiều và ADL. Hiểu cơ chế để đọc thị trường là đủ; đừng dồn phần lớn tài sản vào một sàn để "ăn funding".' }
      ] },

      { type: 'h', text: 'Vì sao không dùng grid với đòn bẩy' },
      { type: 'p', text: 'Grid (lưới) đặt sẵn nhiều lệnh mua dưới giá và bán trên giá, ăn chênh lệch mỗi khi giá dao động. Trong thị trường đi ngang, nó tạo nhiều lần thắng nhỏ. Khi giá giảm một mạch, grid long mua đầy các tầng rồi ôm toàn bộ khối lượng đó.' },
      { type: 'calc', title: 'Grid long 10 tầng có đòn bẩy (giả định, tài khoản 1.000 USDT)', rows: [['Thiết lập', '10 lệnh mua, mỗi lệnh 0,01 BTC, cách nhau 800 USDT từ 79.200 xuống 72.000'], ['Lãi mỗi ô lưới khi giá dao động', '0,01 × 800 = 8 USDT'], ['Giá giảm thẳng qua cả 10 tầng', 'Nắm 0,1 BTC, tổng 7.560 USDT, giá vốn trung bình 75.600'], ['Đòn bẩy thật lúc này', '7.560 ÷ 1.000 ≈ 7,6x'], ['Giá xuống 68.000 (−15% từ 80.000)', 'Lỗ 0,1 × (75.600 − 68.000) = 760 USDT, tức 76% tài khoản']], result: 'Một đợt giảm 15% xóa thành quả của 95 ô lưới thắng. Grid không có dừng lỗ là nhồi lệnh thua được tự động hóa: càng giảm càng mua thêm (bài [[c5-b10]]).' },
      { type: 'scenario', title: 'Đang giữ spot, thị trường có dấu hiệu yếu', setup: 'Bạn giữ 0,5 BTC spot mua giá 80.000. D1 bắt đầu tạo đỉnh thấp hơn, tuần sau có FOMC. Một nhóm chat rủ chạy bot grid long 20x để "tận dụng biến động".', bad: 'Hải chạy grid long 20x bằng 2.000 USDT trong ví futures, và giữ nguyên spot không kế hoạch. Giá giảm 15% sau FOMC: grid mua đầy các tầng và bị thanh lý, mất 2.000 USDT; spot lỗ 6.000 USDT. Hai nơi cùng lỗ vì cùng đặt cược giá tăng.', good: 'My viết trước: hedge 50% bằng short 0,25 BTC, isolated 2x, gỡ khi có nến D1 đóng trên đỉnh swing gần nhất hoặc sau 3 tuần. Giá giảm 15%: spot −6.000, short +3.000, ròng −3.000 USDT. Nếu giá tăng 15% thì My lãi 3.000 thay vì 6.000, và chấp nhận điều đó từ đầu.' }
    ],
    keyPoints: [
      'Short hợp lệ cần đủ bốn điều kiện đảo chiều: D1 giảm và dưới EMA 50, hồi từ 2 ATR lên vùng, nến H4 đóng dưới đáy nến trước, còn ít nhất 2R tới đáy gần nhất.',
      'Dừng lỗ của short nằm trên đỉnh nhịp hồi; giá thanh lý ≈ giá vào × (1 + 1/đòn bẩy − MMR).',
      'Không short mới khi funding từ −0,05% mỗi 8 giờ trở xuống. 30 lệnh short đầu dùng rủi ro 0,5%.',
      'Hedge 50% cắt đôi cả lỗ lẫn lãi; phải có điều kiện gỡ viết sẵn và ký quỹ riêng, đòn bẩy 1x–2x.',
      'Grid long có đòn bẩy thắng nhỏ nhiều lần rồi mất phần lớn tài khoản trong một đợt giảm 15%.'
    ],
    practice: [
      'Giữ 1 BTC spot giá 80.000. Tính lãi lỗ ròng khi hedge 25% và 50% nếu giá đi 20% mỗi chiều. Đáp số: ±12.000 và ±8.000 USDT. Giá thanh lý chân short: 119.680 ở 2x, 95.680 ở 5x.',
      'Trên Demo Trading, mở một lệnh short 0,002 BTC có dừng lỗ đặt cùng lúc. Xong khi bạn chỉ ra được dừng lỗ và giá thanh lý đều nằm trên giá vào, và thanh lý xa gấp ít nhất 3 lần.'
    ],
    quiz: [
      { q: 'Vốn 1.000 USDT, rủi ro 0,5%. Short BTC tại 80.000, đỉnh nhịp hồi 80.900, dừng lỗ 81.140, phí taker 0,05% mỗi chiều. Khối lượng đúng là bao nhiêu?', options: ['0,005 BTC', '0,008 BTC', '0,004 BTC', '0,002 BTC'], answer: 2, explain: 'Rủi ro 5 USDT. Mỗi BTC mất 1.140 + 80,6 phí = 1.220,6. 5 ÷ 1.220,6 = 0,0041, làm tròn xuống 0,004. Ra 0,005 là làm tròn lên hoặc tính tới đỉnh 80.900 mà quên vùng đệm; 0,008 là dùng rủi ro 1%; 0,002 là dùng rủi ro 0,25%.' },
      { q: 'Bạn giữ 1 BTC spot, short 0,5 BTC perpetual ở 80.000. Giá xuống 72.000. Lãi lỗ ròng là bao nhiêu (bỏ qua phí, funding)?', options: ['−4.000 USDT', '+4.000 USDT', '−8.000 USDT', '0 USDT, vì đã hedge'], answer: 0, explain: 'Spot lỗ 8.000, short lãi 0,5 × 8.000 = 4.000, ròng −4.000 = (1 − 0,5) × 8.000. Mức −8.000 là khi không hedge. 0 chỉ đúng khi hedge 100%. +4.000 là chỉ nhìn chân short.' },
      { q: 'Bạn giữ 1 BTC ở ví spot và short 1 BTC perpetual isolated 4x, cùng ở giá 80.000. Giá tăng một mạch 25% và bạn không nạp thêm ký quỹ. Chuyện gì xảy ra?', options: ['Lãi ở ví spot tự chuyển sang bù ký quỹ cho short', 'Cả spot lẫn short đều bị sàn thanh lý cùng lúc', 'Lãi lỗ ròng bằng 0 và cả hai chân vẫn còn nguyên', 'Chân short bị thanh lý khi giá tới khoảng 99.680'], answer: 3, explain: 'Giá thanh lý của short 4x ≈ 80.000 × (1 + 0,25 − 0,004) = 99.680, thấp hơn mức 100.000. Coin ở ví spot không đỡ ký quỹ cho ví futures. Bạn mất khoảng 20.000 USDT ký quỹ, vẫn còn 1 BTC, nhưng từ đó không còn được phòng hộ.' },
      { q: 'Grid long 5 tầng, mỗi tầng mua 0,01 BTC ở 78.000, 77.000, 76.000, 75.000 và 74.000. Giá rơi thẳng xuống 72.000. Lỗ bao nhiêu (chưa phí)?', options: ['60 USDT', '200 USDT', '20 USDT', '300 USDT'], answer: 1, explain: 'Giá mua trung bình 76.000, nắm 0,05 BTC: 0,05 × 4.000 = 200 USDT. Ra 60 là chỉ tính tầng đầu; 20 là chỉ tính tầng cuối; 300 là coi cả 0,05 BTC mua ở 78.000. Mỗi ô lưới thắng chỉ được 10 USDT, nên cú rơi này xóa 20 ô.' }
    ],
    sources: [
      { title: 'What Is a Short Squeeze?', url: 'https://www.binance.com/en/academy/articles/what-is-a-short-squeeze', note: 'Binance Academy, tiếng Anh' },
      { title: 'What Is Hedge Mode and How to Use It?', url: 'https://www.binance.com/en/support/faq/detail/360041513552', note: 'Binance Support: khác nhau giữa one-way và hedge mode, tiếng Anh' },
      { title: 'How to Use the Funding Rate Arbitrage on Binance Futures?', url: 'https://www.binance.com/en/support/faq/how-to-use-the-funding-rate-arbitrage-on-binance-futures-61012e690cf343e7979649282a2ccc3c', note: 'Binance Support: định nghĩa delta-neutral, tiếng Anh' },
      { title: 'Introduction to Binance Futures Funding Rates', url: 'https://www.binance.com/en/support/faq/detail/360033525031', note: 'Binance Support, tiếng Anh' },
      { title: 'What Is Auto-Deleveraging (ADL) and How Does It Work?', url: 'https://www.binance.com/en/support/faq/detail/360033525471', note: 'Binance Support, tiếng Anh' },
      { title: 'SEC Charges Samuel Bankman-Fried with Defrauding Investors in Crypto Asset Trading Platform FTX', url: 'https://www.sec.gov/newsroom/press-releases/2022-219', note: 'SEC, 12/2022, tiếng Anh' },
      { title: 'October 10 Crypto Crash Explained', url: 'https://www.coingecko.com/learn/october-10-crypto-crash-explained', note: 'CoinGecko, 2025: ADL với vị thế delta-neutral, tiếng Anh' }
    ],
    updated: '2026-12'
  }
};

export default lessons;
