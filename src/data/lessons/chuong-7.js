const lessons = {
  'c7-b1': {
    duration: 13,
    level: 'Nâng cao',
    summary: 'Ghép mọi thứ đã học thành một hệ thống có quy tắc viết ra giấy, đủ rõ để người khác làm theo và cho cùng một kết quả.',
    goals: [
      'Liệt kê đủ 8 thành phần của một hệ thống giao dịch và biết mỗi phần trả lời câu hỏi gì',
      'Viết quy tắc ở dạng kiểm tra được (đúng/sai), không dùng từ mơ hồ như "có vẻ", "khá mạnh"',
      'Đọc hiểu và tự điều chỉnh một hệ thống mẫu hoàn chỉnh cho BTC/ETH khung D1/H4'
    ],
    blocks: [
      { type: 'h', text: 'Hệ thống giao dịch là gì và vì sao phải viết ra' },
      { type: 'p', text: 'Hệ thống giao dịch (trading system) là một bộ quy tắc trả lời trước mọi câu hỏi bạn sẽ gặp khi cầm lệnh: giao dịch cái gì, khi nào vào, đặt dừng lỗ ở đâu, vào bao nhiêu, thoát khi nào, và khi nào đứng ngoài. Khi các câu trả lời nằm sẵn trên giấy, quyết định trong phiên chỉ còn là đối chiếu. Cảm xúc không còn chỗ để chen vào.' },
      { type: 'p', text: 'Lý do quan trọng thứ hai: chỉ hệ thống viết ra mới <strong>đo được</strong>. Nếu hôm nay bạn vào lệnh vì "thấy nến đẹp", ngày mai vì "RSI thấp", thì 50 lệnh sau bạn có 50 hệ thống khác nhau, mỗi cái một lệnh. Không thể biết cái nào có lợi thế. Ở bài [[c7-b2]] bạn sẽ backtest, và backtest chỉ có nghĩa khi quy tắc cố định.' },
      { type: 'analogy', text: 'Hệ thống giống công thức nấu ăn của một chuỗi nhà hàng. Đầu bếp ở Hà Nội và ở TP.HCM làm theo cùng công thức thì món ăn giống nhau. Nếu công thức ghi "nêm vừa ăn", mỗi người nêm một kiểu và bạn không bao giờ biết món dở là do công thức hay do người nấu.' },
      { type: 'callout', tone: 'warn', title: 'Phép thử "người lạ"', text: 'Đưa bản quy tắc cho một người chưa từng nói chuyện với bạn, cùng một biểu đồ. Nếu họ không xác định được chính xác điểm vào, dừng lỗ, khối lượng và điểm thoát giống bạn, quy tắc còn mơ hồ. Mỗi chỗ họ phải hỏi lại là một chỗ cảm xúc sẽ chen vào khi có tiền thật.' },

      { type: 'h', text: '8 thành phần bắt buộc' },
      { type: 'table', head: ['Thành phần', 'Câu hỏi phải trả lời', 'Ví dụ quy tắc kiểm tra được'], rows: [
        ['1. Thị trường', 'Giao dịch mã nào, spot hay futures?', 'Chỉ BTCUSDT, ETHUSDT'],
        ['2. Khung thời gian', 'Khung nào định hướng, khung nào vào lệnh?', 'D1 định hướng, H4 tìm điểm vào'],
        ['3. Điều kiện xu hướng', 'Khi nào được phép long/short?', 'Nến D1 đóng trên EMA 50 và EMA 20 > EMA 50'],
        ['4. Điều kiện vào', 'Tín hiệu cụ thể nào kích hoạt lệnh?', 'Nến H4 đóng cửa trên đỉnh nến H4 trước đó sau nhịp hồi'],
        ['5. Dừng lỗ', 'Sai ở đâu thì thoát?', 'Dưới đáy nhịp hồi trừ 0,5 × ATR(14) H4'],
        ['6. Khối lượng', 'Vào bao nhiêu?', 'Rủi ro 1% tài khoản mỗi lệnh'],
        ['7. Chốt lời và quản lý lệnh', 'Thoát khi đúng như thế nào?', 'Chốt 50% ở 2R, phần còn lại kéo dừng lỗ'],
        ['8. Điều kiện không giao dịch', 'Khi nào đứng ngoài dù có tín hiệu?', 'Không mở lệnh từ 30 phút trước tới 30 phút sau giờ công bố CPI']
      ] },
      { type: 'p', text: 'Phần 8 hay bị bỏ quên nhất. Thiếu nó thì không có dòng nào cấm bạn vào lệnh lúc tin lớn hoặc sau chuỗi thua, dù bảy phần kia viết rất kỹ.' },
      { type: 'list', items: [
        '<strong>Dùng số, không dùng tính từ.</strong> "Giá hồi sâu" là mơ hồ. "Giá chạm vùng giữa EMA 20 và EMA 50 khung H4" là kiểm tra được.',
        '<strong>Dùng giá đóng cửa của nến đã hoàn thành.</strong> Nến đang chạy có thể đổi màu trước khi đóng. Quy tắc chỉ đọc nến đã đóng.',
        '<strong>Mỗi quy tắc có ngoại lệ thì ngoại lệ cũng phải viết ra.</strong> Không có ngoại lệ "tùy tình hình".',
        '<strong>Ít quy tắc hơn là tốt hơn.</strong> Hệ thống 5 điều kiện dễ làm đúng và dễ kiểm tra hơn hệ thống 15 điều kiện. Càng nhiều điều kiện càng dễ rơi vào overfitting (xem bài [[c7-b2]]).'
      ] },

      { type: 'h', text: 'Hệ thống mẫu: "Hồi về EMA theo xu hướng D1"' },
      { type: 'callout', tone: 'risk', title: 'Hệ thống mẫu này đã được backtest: KHÔNG có lợi thế', text: 'Hệ thống dưới đây minh họa cách viết quy tắc rõ tới mức máy tính chạy được. Khóa học đã backtest các quy tắc lập trình được trên dữ liệu thật BTC và ETH từ 01/2020 đến 09/2026 (455 lệnh, có phí, trượt giá và funding thật): kỳ vọng chỉ <strong>+0,016R mỗi lệnh</strong>, âm liên tục từ năm 2023, và không tốt hơn vào lệnh ngẫu nhiên. Chi tiết ở bài [[c7-b2]]. <strong>Không dùng hệ thống này để giao dịch.</strong> Bộ lọc xu hướng và vùng đệm của nó khác bộ quy tắc phòng luyện, vì đây là nguyên bản đã đem backtest; sửa một con số là phải test lại từ đầu.' },
      { type: 'steps', items: [
        { title: 'Phần 1. Thị trường', text: 'BTCUSDT và ETHUSDT. Có thể dùng spot (chỉ long) hoặc hợp đồng perpetual USDⓈ-M (long và short đối xứng). Không giao dịch altcoin với hệ thống này. BTC và ETH thường đi cùng chiều nên được tính như một nhóm rủi ro.' },
        { title: 'Phần 2. Khung thời gian', text: 'D1 để xác định xu hướng. H4 để tìm điểm vào và quản lý lệnh. Chỉ xem biểu đồ sau khi nến H4 đóng (theo giờ VN: 03:00, 07:00, 11:00, 15:00, 19:00, 23:00). Không dùng khung nhỏ hơn H4.' },
        { title: 'Phần 3. Điều kiện xu hướng (lọc D1)', text: 'Chỉ được LONG khi cả ba đúng trên nến D1 đã đóng: (a) giá đóng cửa trên EMA 50; (b) EMA 20 nằm trên EMA 50; (c) cấu trúc tăng: đáy D1 gần nhất cao hơn đáy trước đó và chưa bị đóng cửa phá xuống. SHORT (chỉ perpetual) khi cả ba điều ngược lại đúng. Đáy D1 là đáy swing: thấp hơn hẳn 2 nến mỗi bên (bài [[c2-b2]]). Không thỏa đủ ba điều: không giao dịch mã đó.' },
        { title: 'Phần 4. Điều kiện vào (khung H4)', text: 'Với LONG: (a) giá hồi xuống chạm vùng giữa EMA 20 và EMA 50 của H4, và trong 10 nến H4 trước khi chạm có ít nhất một nến đóng trên cả hai EMA; (b) trong nhịp hồi, không nến H4 nào đóng cửa dưới EMA 50 H4 quá 2 nến liên tiếp; (c) tín hiệu: một nến H4 đóng cửa cao hơn đỉnh của nến H4 ngay trước nó. Vào lệnh bằng lệnh market ngay khi nến tín hiệu đóng. Nếu 6 nến H4 kể từ lúc chạm vùng mà chưa có tín hiệu, bỏ setup.' },
        { title: 'Phần 5. Dừng lỗ', text: 'Đặt tại đáy thấp nhất của nhịp hồi trừ 0,5 × ATR(14) H4. Nhịp hồi tính từ nến có đỉnh cao nhất trong 10 nến H4 trước lúc chạm vùng, tới nến tín hiệu. Dùng lệnh Stop-Market, đặt ngay khi vào lệnh. Nếu khoảng cách dừng lỗ lớn hơn 3 × ATR(14) H4 thì bỏ lệnh vì điểm vào quá xa điểm sai. Không bao giờ nới dừng lỗ ra xa hơn.' },
        { title: 'Phần 6. Khối lượng và đòn bẩy', text: 'Rủi ro 1% số dư tài khoản mỗi lệnh. Khối lượng = Số tiền rủi ro ÷ (Khoảng cách dừng lỗ + phí hai chiều), làm tròn XUỐNG theo bước khối lượng của sàn. Futures: chế độ isolated, đòn bẩy tối đa 3x, khoảng cách từ giá vào đến giá thanh lý ít nhất gấp 3 lần khoảng cách đến dừng lỗ (bài [[c5-b9]]). Tổng rủi ro mở cùng lúc tối đa 2R, tức 2% (tối đa 2 lệnh).' },
        { title: 'Phần 7. Chốt lời và quản lý lệnh', text: 'Khi giá đạt 2R: chốt 50% khối lượng, dời dừng lỗ phần còn lại về giá vào cộng phí. Phần còn lại dùng dừng lỗ kéo theo kiểu Chandelier Exit trên H4: Đỉnh cao nhất 22 nến H4 − 3 × ATR(22), cập nhật sau mỗi nến H4 đóng, chỉ dời lên, không dời xuống. Dừng lỗ thời gian: nếu sau 12 nến H4 (2 ngày) giá chưa đạt 1R, đóng toàn bộ.' },
        { title: 'Phần 8. Điều kiện không giao dịch', text: '(a) Không mở lệnh từ 30 phút trước tới 30 phút sau giờ công bố CPI Mỹ, bảng lương phi nông nghiệp; với FOMC thì tới 30 phút sau khi họp báo bắt đầu (bảng giờ VN ở bài [[c7-b3]]). (b) Thua 3 lệnh liên tiếp: nghỉ 48 giờ. (c) Sụt giảm 6% từ đỉnh tài khoản trong tháng: dừng đến hết tháng và xem lại nhật ký. (d) Funding rate cao bất thường theo chiều lệnh của bạn, từ 0,05% mỗi 8 giờ trở lên: bỏ qua. (e) Ngủ dưới 6 tiếng, đã uống rượu bia, đang cần tiền gấp: không mở biểu đồ. (f) Cộng thêm bộ chuẩn bài [[c5-b9]]: lỗ 2R trong ngày thì nghỉ đến hôm sau, lỗ 5R trong tuần thì nghỉ đến tuần sau, tối đa 3 lệnh mỗi ngày, thua 2 lệnh liên tiếp thì dừng trong ngày, sụt 10% từ đỉnh thì giảm rủi ro còn một nửa, sụt 20% thì dừng tiền thật.' }
      ] },
      { type: 'callout', tone: 'note', title: 'Backtest đã áp dụng những gì', text: 'Backtest ở bài [[c7-b2]] có (b), (c), (d) của phần 8. Mục (a) chưa có vì thiếu lịch sử giờ tin đầy đủ. Mục (e), (f) thuộc về người giao dịch nên không mô phỏng. Ghi rõ phần nào chưa kiểm như thế này cũng là một phần của hệ thống.' },
      { type: 'figure', name: 'trade-plan', caption: 'Cấu trúc lệnh của hệ thống mẫu: điểm vào sau nến tín hiệu H4, dừng lỗ dưới đáy nhịp hồi có đệm ATR, chốt 50% tại 2R, phần còn lại kéo dừng lỗ.' },

      { type: 'h', text: 'Chạy thử hệ thống mẫu trên một lệnh ETH' },
      { type: 'p', text: 'Tài khoản futures giả định 1.000 USDT. D1 của ETH thỏa điều kiện xu hướng tăng. Trên H4, giá hồi về vùng EMA 20–EMA 50, đáy nhịp hồi là 2.910. Một nến H4 đóng cửa ở 3.000, cao hơn đỉnh nến trước. ATR(14) H4 là 40 USDT. Tất cả là số giả định.' },
      { type: 'calc', title: 'Tính một lệnh theo đúng quy tắc (giả định, phí 0,05% mỗi chiều)', rows: [
        ['Vùng đệm ATR', '0,5 × 40 = 20 USDT'],
        ['Giá dừng lỗ', '2.910 − 20 = 2.890 USDT'],
        ['Khoảng cách dừng lỗ', '3.000 − 2.890 = 110 USDT (nhỏ hơn 3 × ATR = 120, hợp lệ)'],
        ['Số tiền rủi ro 1%', '1.000 × 1% = 10 USDT'],
        ['Khoảng cách kể cả phí', '110 + (3.000 + 2.890) × 0,05% ≈ 112,9 USDT mỗi ETH'],
        ['Khối lượng', '10 ÷ 112,9 = 0,0885 → làm tròn xuống 0,088 ETH'],
        ['Rủi ro thực tế (1R)', '0,088 × 112,9 ≈ 9,94 USDT'],
        ['Giá trị danh nghĩa, ký quỹ 3x', '0,088 × 3.000 = 264 USDT; ký quỹ 264 ÷ 3 = 88 USDT'],
        ['Giá thanh lý gần đúng (MMR giả định 0,5%)', '3.000 × (1 − 1/3 + 0,005) ≈ 2.015, xa hơn dừng lỗ 2.890 nhiều'],
        ['Mục tiêu 2R', '3.000 + 2 × 110 = 3.220 USDT'],
        ['Chốt 50% ở 2R', '0,044 × 220 = 9,68 USDT'],
        ['Phần còn lại bị dừng kéo theo ở 3.300', '0,044 × 300 = 13,2 USDT'],
        ['Phí 3 lần khớp', '(264 + 141,7 + 145,2) × 0,05% ≈ 0,28 USDT'],
        ['Lãi ròng', '9,68 + 13,2 − 0,28 = 22,60 USDT']
      ], result: 'Lãi ròng khoảng 22,60 USDT, tức khoảng +2,27R. Nếu chạm dừng lỗ, bạn mất khoảng 9,94 USDT kể cả phí. Một lệnh như thế này không chứng minh gì về hệ thống.' },
      { type: 'callout', tone: 'warn', title: 'Hai lỗi hay gặp khi làm theo', text: 'Quên vùng đệm ATR: đặt dừng lỗ ngay ở 2.910 thì khối lượng thành 0,107 ETH, lệnh to hơn hệ thống cho phép 22%. Bỏ lệnh khi khoảng cách đúng bằng 3 ATR: quy tắc ghi "lớn hơn 3 ATR thì bỏ", nên bằng đúng 3 ATR vẫn hợp lệ. Người làm và người test phải đọc cùng một nghĩa.' },

      { type: 'h', text: 'Tự viết hệ thống của bạn: quy trình 5 bước' },
      { type: 'scenario', title: 'Hai người cùng thấy ETH hồi về EMA 20 H4', setup: 'Cả hai đều thích ý tưởng "mua khi hồi trong xu hướng tăng". Giá chạm EMA 20 H4 lúc 22:00, nến H4 chưa đóng.', bad: 'Người A không có quy tắc viết ra, vào lệnh ngay vì "chạm EMA rồi", đặt dừng lỗ theo cảm giác ở số tròn 2.900, vào 10x vì "lệnh này chắc". Giá quét xuống 2.895 rồi bật lên. A bị dừng, tức giận, vào lại lệnh lớn hơn. Tuần sau A không nhớ đã vào vì lý do gì để rút kinh nghiệm.', good: 'Người B mở bản quy tắc. Nến H4 chưa đóng nên chưa có tín hiệu. Chờ đến 23:00, nến đóng nhưng chưa vượt đỉnh nến trước, tiếp tục chờ. Có tín hiệu thì tính khối lượng theo 1%, dừng lỗ dưới đáy trừ đệm ATR, đặt lệnh, ghi nhật ký với mã quy tắc. Thắng hay thua, lệnh này là một điểm dữ liệu sạch cho việc đánh giá hệ thống.' },
      { type: 'steps', items: [
        { title: 'Chọn một ý tưởng duy nhất', text: 'Ví dụ: theo xu hướng và mua khi hồi, hoặc giao dịch phá vỡ biên độ. Không trộn ba ý tưởng vào một hệ thống.' },
        { title: 'Viết 8 thành phần thành câu đúng/sai', text: 'Mỗi dòng phải trả lời được "có" hoặc "không" khi nhìn biểu đồ. Dòng nào cần "cảm nhận" thì viết lại.' },
        { title: 'Làm phép thử người lạ', text: 'Đưa quy tắc và 5 biểu đồ cho một người khác. So sánh điểm vào và dừng lỗ họ chọn với của bạn. Sửa mọi chỗ khác nhau.' },
        { title: 'Đánh số phiên bản', text: 'Ghi "Hệ thống A v1.0, ngày 05/01/2027". Mọi thay đổi sau này tạo phiên bản mới và phải test lại. Không sửa quy tắc giữa chừng một đợt test.' },
        { title: 'Chuyển sang bài [[c7-b2]]', text: 'Đưa hệ thống qua 5 bước kiểm chứng. 100 lệnh là mức tối thiểu để bắt đầu nói về lợi thế, chưa phải bằng chứng.' }
      ] },
      { type: 'callout', tone: 'risk', title: 'Hệ thống không làm bạn an toàn nếu bạn không tuân thủ', text: 'Một hệ thống có kỳ vọng dương vẫn thua lỗ nếu bạn bỏ dừng lỗ một lần với đòn bẩy cao. Quy tắc rủi ro (1%, isolated, đòn bẩy thấp, dừng lỗ đặt ngay) quan trọng hơn quy tắc vào lệnh. Futures có thể mất toàn bộ ký quỹ rất nhanh.' }
    ],
    keyPoints: [
      'Hệ thống giao dịch là bộ quy tắc trả lời trước mọi quyết định, gồm 8 phần: thị trường, khung thời gian, xu hướng, điều kiện vào, dừng lỗ, khối lượng, chốt lời/quản lý lệnh, điều kiện không giao dịch.',
      'Quy tắc phải kiểm tra được bằng đúng/sai, dùng nến đã đóng, dùng số thay cho tính từ.',
      'Phép thử người lạ: người khác đọc quy tắc phải ra cùng điểm vào, dừng lỗ, khối lượng như bạn.',
      'Hệ thống mẫu D1/H4 đã được backtest 455 lệnh: không có lợi thế (+0,016R/lệnh). Dùng nó để học cách viết quy tắc, không dùng để giao dịch.',
      'Đánh số phiên bản và không sửa quy tắc giữa đợt test; điều kiện không giao dịch là phần hay bị bỏ quên nhất.'
    ],
    practice: [
      'Mở biểu đồ H4 của ETHUSDT, tìm 3 lần giá hồi về vùng EMA 20–EMA 50 khi D1 thỏa phần 3. Với mỗi lần, ghi nến tín hiệu, giá dừng lỗ, khối lượng cho vốn 1.000 USDT. Xong khi có đủ 3 bộ số, hoặc ghi rõ vì sao phải bỏ.',
      'Phép thử người lạ: gửi hệ thống bạn viết trong bài tập và 3 biểu đồ cho một người khác. Xong khi cả hai chỉ ra cùng nến vào và cùng giá dừng lỗ trên cả 3 biểu đồ; khác chỗ nào thì sửa câu đó.'
    ],
    quiz: [
      { q: 'Quy tắc nào sau đây được viết đủ rõ để kiểm tra bằng đúng/sai?', options: ['Vào lệnh khi xu hướng D1 tăng mạnh và lực mua trên H4 áp đảo', 'Vào khi nến H4 đóng trên đỉnh nến H4 trước, D1 đóng trên EMA 50', 'Vào lệnh khi giá hồi đủ sâu về vùng hỗ trợ mạnh và nến trông đẹp', 'Vào lệnh khi thấy dòng tiền vào rõ và thị trường đang khá hưng phấn'], answer: 1, explain: 'Chỉ câu về nến H4 đóng trên đỉnh nến trước và D1 đóng trên EMA 50 là đo được trên nến đã đóng. "Tăng mạnh", "áp đảo", "đủ sâu", "trông đẹp", "khá hưng phấn" là tính từ, mỗi người hiểu một kiểu nên không kiểm tra và không backtest được.' },
      { q: 'Theo hệ thống mẫu, tài khoản 2.000 USDT, BTC vào 80.000, đáy nhịp hồi 78.000, ATR(14) H4 = 800. Bỏ qua phí và bước làm tròn, khối lượng là bao nhiêu?', options: ['0,025 BTC', '0,01 BTC', '0,0167 BTC', '0,0083 BTC'], answer: 3, explain: 'Dừng lỗ = 78.000 − 0,5 × 800 = 77.600; khoảng cách = 80.000 − 77.600 = 2.400, bằng đúng 3 × ATR = 2.400. Quy tắc chỉ bỏ lệnh khi dừng lỗ LỚN HƠN 3 ATR, nên lệnh vẫn hợp lệ. Rủi ro 1% = 20 USDT; 20 ÷ 2.400 ≈ 0,0083 BTC. 0,01 BTC là khi quên vùng đệm (20 ÷ 2.000). 0,025 BTC là lấy nhầm ATR làm khoảng cách dừng lỗ (20 ÷ 800). 0,0167 BTC là rủi ro 2% (40 ÷ 2.400), vượt mức 1% của hệ thống.' },
      { q: 'Hệ thống của bạn có đủ phần 1 đến 7. Nến H4 đóng lúc 19:00 ngày 13/04/2027 cho tín hiệu long hợp lệ. CPI Mỹ công bố lúc 19:30. Đọc đúng bản quy tắc, bạn vẫn vào lệnh. Bản quy tắc thiếu gì?', options: ['Điều kiện không giao dịch quanh giờ tin', 'Điều kiện xu hướng trên khung D1', 'Mức rủi ro cho mỗi lệnh', 'Cách chốt lời khi giá tới 2R'], answer: 0, explain: 'Xu hướng, mức rủi ro và cách chốt lời đều nằm trong phần 1–7 đã có. Phần 8, điều kiện không giao dịch, là dòng duy nhất chặn được lệnh này: tín hiệu đúng nhưng 30 phút nữa có tin.' },
      { q: 'Bạn đang test hệ thống A v1.0 được 40 lệnh thì muốn đổi EMA 20 thành EMA 21 vì "trông khớp hơn". Cách làm đúng là gì?', options: ['Đổi ngay sang EMA 21 và gộp tiếp 40 lệnh cũ vào cùng kết quả', 'Đổi sang EMA 21 nhưng chỉ giữ lại các lệnh thắng để so sánh', 'Ghi thành v1.1, test lại từ đầu, không trộn với v1.0', 'Giữ nguyên mãi mãi vì hệ thống đã viết ra thì không được sửa'], answer: 2, explain: 'Mỗi thay đổi tạo phiên bản mới phải test riêng. Trộn kết quả làm dữ liệu vô nghĩa. Chọn lệnh thắng là tự lừa mình. Hệ thống được phép cải tiến, nhưng phải có kiểm soát, nên "không bao giờ thay đổi" cũng sai.' }
    ],
    sources: [
      { title: 'Average True Range (ATR) and Average True Range Percent (ATRP)', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/average-true-range-atr-and-average-true-range-percent-atrp', note: 'StockCharts ChartSchool, tiếng Anh' },
      { title: 'Chandelier Exit', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-overlays/chandelier-exit', note: 'StockCharts ChartSchool, tiếng Anh' },
      { title: 'Moving Averages - Simple and Exponential', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-overlays/moving-averages-simple-and-exponential', note: 'StockCharts ChartSchool, tiếng Anh' },
      { title: 'Types of Stop Orders (Binance Futures)', url: 'https://www.binance.com/en/support/faq/detail/360036351051', note: 'Binance FAQ, tiếng Anh' },
      { title: 'A Short Lesson on R and R-multiple', url: 'https://vantharp.com/wp-content/uploads/2018/06/A_Short_Lesson_on_R_and_R-multiple.pdf', note: 'Van Tharp Institute, tiếng Anh' }
    ],
    updated: '2026-12'
  },

  'c7-b2': {
    duration: 15,
    level: 'Nâng cao',
    summary: 'Năm bước để biết một hệ thống có lợi thế hay chỉ gặp may: trừ chi phí, tính sai số, thử ngoài mẫu, so với vào lệnh ngẫu nhiên, và tính cả số lần đã thử.',
    goals: [
      'Tính khoảng 95% của kỳ vọng từ trung bình, độ lệch chuẩn và số lệnh, rồi nói được "chưa đủ" khi nó chưa đủ',
      'Khóa quy tắc và kiểm chứng một lần trên dữ liệu chưa từng xem',
      'So hệ thống với vào lệnh ngẫu nhiên và chỉnh ngưỡng theo số biến thể đã thử',
      'Biết tiêu chí cụ thể để đi từ backtest sang demo, rồi sang tiền thật'
    ],
    blocks: [
      { type: 'h', text: 'Câu hỏi cần trả lời: kết quả này có thể do may rủi không?' },
      { type: 'p', text: 'Tung đồng xu 30 lần, thắng ăn 2 thua mất 1, bạn vẫn có thể thua. Tung một đồng xu lệch bất lợi, bạn vẫn có thể thắng. Backtest cũng vậy: nó luôn cho ra một con số, và con số đó luôn lẫn may rủi. Việc của bài này là tách hai phần ra.' },
      { type: 'list', ordered: true, items: [
        '<strong>Backtest</strong>: áp quy tắc lên dữ liệu quá khứ. Nhanh, rẻ, dễ tự lừa mình.',
        '<strong>Forward test</strong> (giao dịch giấy): chạy cùng quy tắc trên thị trường đang diễn ra bằng tiền ảo. Chậm, nhưng không nhìn trước được tương lai.',
        '<strong>Tiền thật khối lượng nhỏ</strong>: đo thứ tiền ảo không đo được, là trượt giá thật và phản ứng của bạn khi mất tiền.'
      ] },
      { type: 'steps', items: [
        { title: '1. Trừ chi phí', text: 'Ghi R của từng lệnh sau phí, trượt giá và funding.' },
        { title: '2. Tính sai số', text: 'Trung bình − 2 × sai số chuẩn phải lớn hơn 0.' },
        { title: '3. Thử ngoài mẫu', text: 'Khóa quy tắc, chạy đúng một lần trên mã hoặc giai đoạn chưa xem.' },
        { title: '4. So với ngẫu nhiên', text: 'Vào lệnh bốc thăm, cùng dừng lỗ và cách thoát, phải thua hệ thống ở hơn 95% số lần.' },
        { title: '5. Tính số lần đã thử', text: 'Thử k biến thể thì ngưỡng 5% phải chia cho k.' }
      ] },
      { type: 'callout', tone: 'warn', title: 'Trượt một bước là đủ để dừng', text: 'Qua cả năm bước cũng chưa phải bảo đảm: thị trường có thể đổi. Nhưng trượt một bước nghĩa là bạn chưa có bằng chứng, và chưa có bằng chứng thì chưa dùng tiền thật.' },

      { type: 'h', text: 'Bước 1: ghi R sau mọi chi phí, không nhìn trước' },
      { type: 'p', text: 'Có ba cách lấy dữ liệu. <a href="/luyen-tap/kiem-chung">Phòng kiểm chứng</a> chạy hệ thống khung ngày trên 12 mã, đã trừ phí, trượt giá và funding. <a href="/luyen-tap/phong-luyen">Phòng luyện</a> cho bạn tự bấm từng nến H4 trên dữ liệu thật. Với hệ thống riêng, dùng <strong>Bar Replay</strong> của TradingView: chọn một ngày trong quá khứ, nến phía sau bị ẩn, bấm tiến từng nến. Khung D1 dùng được ở mọi gói; khung trong ngày bị giới hạn theo gói trả phí. Lệnh thử trong Bar Replay không được lưu, nên bạn phải tự ghi ra bảng tính.' },
      { type: 'steps', items: [
        { title: 'Quyết định trước khi xem nến sau', text: 'Nến đóng, đối chiếu quy tắc, ghi vào bảng, rồi mới bấm tiến. Kéo biểu đồ sang phải xem thử là đã hỏng cả đợt test. Lỗi này gọi là look-ahead bias (nhìn trước tương lai).' },
        { title: 'Ghi mọi tín hiệu', text: 'Quy tắc bảo vào thì ghi, kể cả tín hiệu bạn không thích. Bỏ lệnh "trông xấu" là đang test phán đoán của bạn, không phải hệ thống.' },
        { title: 'Đi qua cả thị trường tăng, giảm, đi ngang', text: 'Ví dụ với BTC: 2022 giảm sâu, 2023–2024 tăng, 2026 giảm. Chỉ test đoạn tăng thì hệ long nào cũng có lãi.' },
        { title: 'Quy ra R ròng', text: 'Mỗi lệnh trừ phí hai chiều, trượt giá, funding, rồi chia cho số tiền rủi ro.' }
      ] },
      { type: 'calc', title: 'Chi phí ăn bao nhiêu R? (giả định, futures)', rows: [
        ['Dừng lỗ cách 2%', 'Danh nghĩa = 1 ÷ 2% = 50 lần số tiền rủi ro'],
        ['Phí 0,05% × 2 chiều', '0,10% × 50 = 0,05R'],
        ['Trượt giá 0,03% × 2 chiều', '0,06% × 50 = 0,03R'],
        ['Giữ 3 ngày, 9 kỳ funding 0,01%', '0,09% × 50 = 0,045R'],
        ['Tổng', '≈ 0,125R mỗi lệnh']
      ], result: 'Kỳ vọng +0,2R trước chi phí chỉ còn +0,075R. Dừng lỗ 1% thì chi phí thành 0,25R và hệ thống lỗ. Lỗi hay gặp: chỉ trừ phí một chiều.' },

      { type: 'h', text: 'Bước 2: tính sai số, rồi tính cần bao nhiêu lệnh' },
      { type: 'formula', title: 'Khoảng 95% và số lệnh cần có', expr: 'Khoảng 95% ≈ TB ± 2 × SD ÷ √n  ;  Số lệnh cần ≈ (2 × SD ÷ TB)²', vars: [
        ['TB', 'R trung bình mỗi lệnh: =AVERAGE(cột R)'],
        ['SD', 'Độ lệch chuẩn của cột R: =STDEV.S(cột R)'],
        ['n', 'Số lệnh. SD ÷ √n là sai số chuẩn (bài [[c6-b5]])']
      ], note: 'Đạt khi cận dưới, tức TB − 2 × SD ÷ √n, lớn hơn 0.' },
      { type: 'calc', title: 'Hệ thống thắng 40%, thắng +2R, thua −1R', rows: [
        ['Kỳ vọng thật, SD', '+0,2R và ≈ 1,47R'],
        ['30 lệnh', 'Sai số chuẩn 0,27R → từ −0,34R đến +0,74R'],
        ['100 lệnh', 'Sai số chuẩn 0,15R → từ −0,09R đến +0,49R'],
        ['400 lệnh', 'Sai số chuẩn 0,07R → từ +0,05R đến +0,35R'],
        ['Số lệnh cần', '(2 × 1,47 ÷ 0,2)² ≈ 216']
      ], result: 'Hệ thống này có lợi thế thật, vậy mà 100 lệnh vẫn chưa đủ chứng minh. Lợi thế càng nhỏ càng cần nhiều lệnh: +0,15R cần khoảng 384, +0,1R cần khoảng 864.' },
      { type: 'p', text: 'Vì thế khóa học không dùng ngưỡng kiểu "100 lệnh, kỳ vọng từ +0,15R là đạt". Với SD cỡ này, một hệ thống <strong>không có lợi thế nào</strong> vẫn lọt qua cửa đó khoảng 14% số lần. Đòi cận dưới lớn hơn 0 thì tỷ lệ lọt nhầm còn khoảng 2,5%. Cái giá là hệ thống tốt cũng phải chờ: hệ +0,2R chỉ qua cửa 28% số lần ở 100 lệnh, 51% ở 200 lệnh, 81% ở 400 lệnh.' },
      { type: 'example', title: 'Hệ thống mẫu của bài [[c7-b1]] ở bước 2', text: '455 lệnh BTC, ETH từ 01/2020 đến 26/09/2026, trung bình +0,016R, SD 1,39R. Sai số chuẩn = 1,39 ÷ √455 ≈ 0,065R. Khoảng 95%: từ −0,11R đến +0,15R. Khoảng này chứa 0: <strong>trượt</strong>. Có 455 lệnh vẫn trượt, vì lợi thế đo được quá nhỏ.' },

      { type: 'h', text: 'Bước 3: khóa quy tắc, thử một lần trên dữ liệu chưa xem' },
      { type: 'p', text: 'Chỉnh tham số cho tới khi biểu đồ quá khứ đẹp gọi là <strong>overfitting</strong> (khớp quá mức): quy tắc học thuộc nhiễu, không học quy luật. Cách chặn: chia dữ liệu làm hai trước khi bắt đầu. Chỉnh thoải mái ở phần đầu (trong mẫu). Viết quy tắc cuối cùng ra giấy. Rồi chạy <strong>đúng một lần</strong> ở phần còn lại (ngoài mẫu).' },
      { type: 'calc', title: 'Ví dụ thật: bộ tham số đẹp nhất trong 48 bộ', rows: [
        ['Cách chọn', '48 biến thể phá đỉnh khung ngày trên BTC, ETH 2020–2023, lấy bộ có kỳ vọng cao nhất trong các bộ từ 25 lệnh'],
        ['Trong mẫu', '25 lệnh, +2,60R mỗi lệnh'],
        ['Ngoài mẫu (BTC, ETH 2024–09/2026)', '28 lệnh, +0,004R mỗi lệnh, khoảng 95% từ −0,48R đến +0,49R']
      ], result: 'Từ +2,60R về 0. Con số trong mẫu chỉ cho biết bộ nào may nhất. Báo kết quả trong mẫu như thể là kết quả của hệ thống là lỗi hay gặp nhất khi backtest.' },
      { type: 'callout', tone: 'risk', title: 'Xem rồi sửa là hết dữ liệu mới', text: 'Kết quả ngoài mẫu xấu, bạn chỉnh một chút rồi chạy lại: phần đó đã thành trong mẫu. Muốn thử tiếp phải có mã khác, giai đoạn khác, hoặc chờ thời gian trôi qua.' },
      { type: 'p', text: 'Danh sách coin cũng là một phần của mẫu. Lấy 20 coin lớn nhất <strong>hôm nay</strong> rồi test từ 2021 là chỉ chấm những coin đã sống sót (<strong>survivorship bias</strong>). LUNA từng ở nhóm vốn hóa lớn trước tháng 5/2022; nó không có trong danh sách hôm nay, nên khoản lỗ ở nó cũng không có trong kết quả của bạn.' },

      { type: 'h', text: 'Bước 4 và 5: so với bốc thăm, và trừ số lần đã thử' },
      { type: 'p', text: 'Trong thị trường tăng, mua bừa cũng có lãi. Câu hỏi là quy tắc vào lệnh của bạn có hơn mua bừa không. Cách làm: giữ nguyên số lệnh, chiều, khoảng dừng lỗ, cách thoát và chi phí; chỉ thay <strong>ngày vào</strong> bằng ngày bốc thăm. Lặp lại ít nhất 100 lần, rồi đếm bao nhiêu lần bốc thăm bằng hoặc hơn hệ thống. Đạt khi dưới 5%.' },
      { type: 'list', items: [
        'Vì sao 100 lần: với 20 lần, tỷ lệ 5% đo được có thể lệch tới khoảng ±10 điểm; với 100 lần còn khoảng ±4 điểm.',
        'Phòng kiểm chứng làm việc này bằng một nút bấm.',
        'Làm tay: với mỗi lệnh thật, bốc thăm một ngày khác trong cùng tháng, áp cùng dừng lỗ và cách thoát để có một lệnh sinh đôi. Nếu trung bình nhóm sinh đôi ngang nhóm thật, tín hiệu vào của bạn chưa đóng góp gì.'
      ] },
      { type: 'calc', title: 'Thử càng nhiều, càng dễ có một bộ đẹp do may', rows: [
        ['Một bộ vô dụng qua được ngưỡng 5%', '5%'],
        ['20 bộ vô dụng, ít nhất một bộ qua', '1 − 0,95<sup>20</sup> ≈ 64%'],
        ['48 bộ vô dụng, ít nhất một bộ qua', '1 − 0,95<sup>48</sup> ≈ 91%'],
        ['Ngưỡng phải dùng khi thử k bộ', '5% ÷ k: thử 20 bộ thì mỗi bộ phải dưới 0,25%']
      ], result: 'Ghi lại số biến thể đã thử, kể cả các bộ bỏ giữa chừng. Đổi EMA 20 thành 21 rồi chạy lại là hai lần thử, không phải một.' },

      { type: 'h', text: 'Ba kết quả thật đi qua năm bước' },
      { type: 'p', text: '<strong>Turtle 55/20</strong> là hệ thống theo xu hướng khung ngày, phỏng theo quy tắc nhóm Turtle dùng từ thập niên 1980. Vào long khi nến D1 đóng trên đỉnh cao nhất 55 ngày trước (short khi đóng dưới đáy 55 ngày). Dừng lỗ 2 × ATR(20). Thoát long khi nến D1 đóng dưới đáy 20 ngày trước (short: trên đỉnh 20 ngày). Không đặt chốt lời. Kết quả dưới đây trên 12 mã lớn, 2024 đến 26/09/2026, đã trừ chi phí:' },
      { type: 'table', head: ['Hệ thống', 'Lệnh', 'Kỳ vọng', 'Khoảng 95%', 'Bốc thăm bằng hoặc hơn', 'Kết luận'], rows: [
        ['Hệ mẫu bài [[c7-b1]] (BTC, ETH, 2020–2026)', '455', '+0,016R', '−0,11 … +0,15', '54%', 'Bỏ'],
        ['Turtle 55/20', '174', '+0,34R', '−0,05 … +0,73', '4–7% tùy lần chạy', 'Sát ngưỡng, chưa đạt'],
        ['Turtle 20/10', '342', '+0,26R', '−0,07 … +0,59', '4,3%', 'Sát ngưỡng, chưa đạt'],
        ['55/20 chỉ long', '100', '+0,66R', '+0,02 … +1,30', '9,0%', 'Chưa đạt bước 4'],
        ['Biến thể 100/50', '111', '−0,10R', '−0,62 … +0,43', '70,7%', 'Bỏ']
      ] },
      { type: 'p', text: 'Dòng "chỉ long" đáng xem kỹ: cận dưới đã trên 0, nhưng mua vào ngày bốc thăm vẫn bằng hoặc hơn nó 9% số lần. Một phần kết quả đến từ việc BTC tăng 99% trong giai đoạn đó, không phải từ quy tắc. Đạt một phép thử không thay được phép thử kia.' },
      { type: 'callout', tone: 'risk', title: 'Nhận định rút từ dữ liệu đã xem', text: 'Nhìn bảng trên, ai cũng muốn kết luận "lợi thế nằm ở phía long". Nhưng nhận định đó rút ra <strong>sau khi</strong> đã xem dữ liệu, nên chính dữ liệu đó không chứng minh được nó. Từ 27/09 đến 25/12/2026, hệ thống mở 15 lệnh mới: 2 lệnh long đều đang lỗ hoặc đã lỗ, 13 lệnh short gánh kết quả, và 11 lệnh còn chưa đóng. Mười lăm lệnh cũng chưa chứng minh điều ngược lại. Nó chỉ cho thấy phải chờ dữ liệu mới.' },
      { type: 'table', head: ['Cùng quy tắc 55/20, đổi rổ coin', '12 mã lớn', '24 altcoin khác'], rows: [
        ['Toàn bộ 2020–09/2026', '+0,78R mỗi lệnh', '+0,18R mỗi lệnh'],
        ['2024–09/2026', '+0,33R', '<strong>−0,03R</strong> (trượt giá 0,2% mỗi chiều: −0,06R)'],
        ['Riêng phía long 2024–09/2026', '+0,62R', '−0,30R, thắng 22%'],
        ['Số mã lỗ', '—', '11 trên 24']
      ] },
      { type: 'p', text: 'Không đổi một con số nào trong quy tắc, chỉ đổi rổ coin, lợi thế đo được đã biến mất. Và 24 altcoin này vẫn là những coin còn sống; tính cả coin đã bị gỡ khỏi sàn thì chỉ có thể tệ hơn. Một hệ thống luôn đi kèm danh sách mã; đổi danh sách là hệ thống khác.' },
      { type: 'p', text: 'Danh mục cũng có may rủi riêng. Turtle 55/20 với rủi ro 1% mỗi lệnh, tối đa 2 lệnh mở theo bộ quy tắc khóa: giai đoạn 2024–26/09/2026 cho kết quả từ khoảng <strong>−2% đến +11%</strong>. Khác nhau chỉ vì hôm nào có nhiều tín hiệu cùng lúc thì chọn mã nào trước. Viết sẵn thứ tự ưu tiên (ví dụ BTC, ETH, rồi theo bảng chữ cái), nếu không bạn sẽ chọn theo cảm xúc.' },
      { type: 'more', title: 'Đọc thêm: số liệu chi tiết của các lần kiểm chứng', blocks: [
        { type: 'p', text: 'Hệ mẫu bài [[c7-b1]]: dữ liệu Binance USDⓈ-M, phí taker 0,05%, maker 0,02% cho chốt lời, trượt giá 0,02%, funding thật; nến chạm cả dừng lỗ lẫn mục tiêu thì tính là dính dừng lỗ. Chưa có bộ lọc tin.' },
        { type: 'table', head: ['Chỉ số', 'Kết quả'], rows: [
          ['Tỷ lệ thắng, R thắng, R thua', '38%; +1,42R; −0,85R'],
          ['Trước phí và funding', '+0,062R mỗi lệnh; phí 0,030R + funding 0,017R lấy đi gần hết'],
          ['Theo năm', '2020 +0,27R · 2021 +0,11R · 2022 +0,06R · 2023 −0,01R · 2024 −0,07R · 2025 −0,19R · 2026 −0,09R'],
          ['Chạy riêng từng giai đoạn', '2020–2023: 285 lệnh, +0,093R. 2024–2026: 171 lệnh, −0,119R'],
          ['SOL (không dùng khi viết quy tắc)', '202 lệnh, −0,046R'],
          ['Cùng 455 lệnh, đổi mức rủi ro', '0,5%: còn 102% vốn, từng sụt 16% · 1%: 103%, sụt 30% · 2%: 97%, sụt 53% · 5%: 51%, sụt 90% · 10%: còn 4%']
        ] },
        { type: 'p', text: 'Dòng cuối là lý do khóa học giữ 0,5–1%: hệ thống hòa vốn với rủi ro nhỏ để lại tài khoản gần nguyên vẹn để học tiếp; với rủi ro lớn thì tài khoản hết.' },
        { type: 'p', text: 'Turtle 55/20 với tối đa 3 lệnh mở, 2024–26/09/2026: +16%, từng sụt 13,5%. Mua giữ cùng giai đoạn: BTC +99%, ETH +18%. Kéo tới 25/12/2026, sau cú giảm cuối năm: BTC +18%, ETH −30%. Mốc kết thúc thay đổi thì câu "hơn mua giữ" cũng đổi, nên phải so cả mức sụt giảm.' },
        { type: 'p', text: 'Bailey, Borwein, López de Prado và Zhu ("The Probability of Backtest Overfitting") chỉ ra rằng chỉ giữ lại một phần dữ liệu để kiểm tra thường vẫn chưa đủ khi đã thử nhiều biến thể, và đề xuất cách ước lượng xác suất một backtest bị khớp quá mức.' }
      ] },

      { type: 'h', text: 'Forward test và cổng sang tiền thật' },
      { type: 'p', text: 'Forward test trên <strong>Binance Demo Trading</strong> (demo.binance.com): giao diện thật, tiền ảo. Lập trình viên thử API qua <code>https://demo-fapi.binance.com</code>. Bước này kiểm <em>bạn</em> nhiều hơn kiểm hệ thống: 30 lệnh demo không đủ chứng minh lợi thế, nhưng đủ thấy bạn có làm đúng quy tắc không.' },
      { type: 'list', items: [
        'Coi số dư demo bằng đúng số tiền thật bạn định dùng, rồi tính khối lượng trên số đó.',
        'Đặt lệnh như tiền thật: isolated, dừng lỗ stop-market đặt ngay, ghi <a href="/nhat-ky">nhật ký</a>.',
        'Khớp lệnh trên demo thường đẹp hơn thật, và mất tiền ảo không đau. Kết quả demo là mức trần, không phải mức kỳ vọng.'
      ] },
      { type: 'scenario', title: 'Backtest đẹp sau 25 lệnh', setup: 'Sau 25 lệnh backtest, hệ thống cho kỳ vọng +0,6R. Cả hai người học đều rất phấn khởi.', bad: 'Hải nạp ngay 20 triệu đồng, vào futures 10x vì "đã test rồi". Tuần đầu thua 6 lệnh liên tiếp, chuyện bình thường với hệ thống thắng 40%. Hải kết luận hệ thống hỏng, đổi cách khác, lặp lại từ đầu.', good: 'Minh tính sai số: SD 1,5R, 25 lệnh, khoảng 95% từ 0R đến +1,2R, chưa đủ lệnh. Minh khóa quy tắc, test tiếp tới 300 lệnh trên giai đoạn chưa xem: +0,24R, sai số chuẩn 0,08R, bốc thăm hơn 3%. Sau đó Minh chạy 30 lệnh demo, tuân thủ 93%, rồi mới dùng tiền thật ở mức 0,25% mỗi lệnh.' },
      { type: 'checklist', key: 37, title: 'Chỉ chuyển sang tiền thật khi đạt mọi mục', doneText: 'Đủ điều kiện bắt đầu với 0,25–0,5% mỗi lệnh trong 20 lệnh đầu. Đây chưa phải bảo đảm có lãi.', waitText: 'Chưa đủ mục: tiếp tục test hoặc chạy demo, chưa dùng tiền thật.', items: [
        'Từ 100 lệnh backtest trở lên, qua cả thị trường tăng, giảm, đi ngang',
        'Trung bình − 2 × sai số chuẩn > 0, tính trên R sau phí, trượt giá, funding',
        'Kết quả đó lấy từ dữ liệu ngoài mẫu, chạy một lần sau khi khóa quy tắc',
        'Bốc thăm bằng hoặc hơn hệ thống dưới 5% số lần; thử k biến thể thì dưới 5% ÷ k',
        'Từ 30 lệnh demo với cùng phiên bản quy tắc',
        'Demo: tuân thủ ≥ 90%, 0 lần vi phạm quy tắc rủi ro',
        'Kết quả demo không thấp hơn backtest quá 2 lần sai số chuẩn của demo',
        'Đã biết chuỗi thua và mức sụt lớn nhất trong backtest, và số tiền dùng là tiền chấp nhận mất hết'
      ] },
      { type: 'p', text: 'Tới 26/12/2026, chưa hệ thống nào khóa học đã thử qua được danh sách này, kể cả Turtle 55/20. Đó là kết quả bình thường: phần lớn ý tưởng không có lợi thế. Loại chúng bằng backtest không tốn đồng nào. Lộ trình chi tiết ở bài [[c7-b4]].' }
    ],
    keyPoints: [
      'Năm bước: trừ chi phí, tính sai số, thử ngoài mẫu một lần, so với bốc thăm, trừ số lần đã thử. Trượt một bước là chưa có bằng chứng.',
      'Khoảng 95% ≈ TB ± 2 × SD ÷ √n. Khoảng chứa 0 thì chưa phân biệt được với may rủi. Lợi thế +0,2R cần cỡ 200 lệnh trở lên.',
      'Kết quả trong mẫu chỉ cho biết bộ nào may nhất: +2,60R trong mẫu đã thành 0 ngoài mẫu.',
      'Thử 20 bộ vô dụng thì 64% có ít nhất một bộ "đạt". Ghi số lần thử và dùng ngưỡng 5% ÷ k.',
      'Cùng quy tắc, đổi rổ coin là mất lợi thế. Nhận định rút từ dữ liệu đã xem phải chờ dữ liệu mới để kiểm.',
      '30 lệnh demo kiểm tra kỷ luật; 100 lệnh trở lên cùng bốn phép thử mới nói về lợi thế.'
    ],
    practice: [
      'Mở <a href="/luyen-tap/kiem-chung">Phòng kiểm chứng</a>. Chọn một bộ tham số trên giai đoạn 2020–2023, viết ra giấy, rồi mới xem 2024–2026. Xong khi bạn viết được một câu kết luận giữ hay bỏ, kèm bốn số: số lệnh, kỳ vọng, cận dưới, tỷ lệ bốc thăm hơn.',
      'Trên TradingView, bật Bar Replay ở BTCUSDT khung D1 từ đầu năm 2022, chạy tay quy tắc Turtle 55/20 tới hết 2022. Xong khi bạn có danh sách ngày vào, giá dừng lỗ, ngày thoát, và chưa lần nào kéo biểu đồ sang phải trước khi ghi.'
    ],
    quiz: [
      { q: 'Backtest 60 lệnh, kỳ vọng +0,25R sau chi phí, SD 1,5R. Kết luận nào đúng?', options: ['+0,20R đến +0,30R, chắc chắn có lợi thế', '−0,14R đến +0,64R, chưa loại được 0', '−2,75R đến +3,25R, hoàn toàn vô nghĩa', 'Đúng +0,25R, vì đã trừ chi phí rồi'], answer: 1, explain: 'Sai số chuẩn = 1,5 ÷ √60 ≈ 0,19R; khoảng 95% = 0,25 ± 0,39. Khoảng chứa 0 nên chưa kết luận được. Khoảng −2,75R đến +3,25R là quên chia √n. Trừ chi phí là bắt buộc nhưng không làm mất sai số.' },
      { q: 'Bạn test chiến lược trên 20 altcoin lớn nhất HIỆN NAY, dùng dữ liệu từ 2021. Kết quả rất tốt. Lỗi chính là gì?', options: ['Survivorship bias: danh sách hôm nay đã loại coin chết', 'Look-ahead bias: dùng nến chưa đóng để vào lệnh', 'Cỡ mẫu quá lớn nên kết quả bị làm mượt giả tạo', 'Chi phí funding giả định thấp hơn thực tế'], answer: 0, explain: 'Chọn danh sách theo hiện tại nghĩa là chỉ test trên những coin sống sót. Look-ahead bias là lỗi khác (dùng thông tin chưa có lúc ra quyết định). Cỡ mẫu lớn không phải lỗi. Funding thấp không giải thích được kết quả rất tốt.' },
      { q: 'Dừng lỗ cách giá vào 1%, phí 0,05% mỗi chiều. Riêng phí khứ hồi tốn bao nhiêu R?', options: ['0,05R', '0,01R', '0,5R', '0,1R'], answer: 3, explain: 'Danh nghĩa bằng 1 ÷ 1% = 100 lần số tiền rủi ro. Phí khứ hồi 0,1% × 100 = 0,1R. 0,05R là quên một chiều, hoặc là trường hợp dừng lỗ 2%. 0,01R và 0,5R là lệch dấu thập phân.' },
      { q: 'Bạn thử 20 bộ tham số. Một bộ có tỷ lệ bốc thăm bằng hoặc hơn là 4%, dưới ngưỡng 5%. Kết luận nào đúng?', options: ['Đã đạt, vì 4% nhỏ hơn 5%', 'Đã đạt, nếu bộ đó có trên 100 lệnh', 'Chưa đủ: 20 bộ vô dụng vẫn ≈ 64% có một bộ đạt', 'Chưa đủ: phải thử thêm bộ khác cho chắc'], answer: 2, explain: '1 − 0,95^20 ≈ 64%, nên một bộ đạt 5% trong 20 bộ là chuyện dễ xảy ra. Ngưỡng phải là 5% ÷ 20 = 0,25%, hoặc khóa bộ đó và thử trên dữ liệu mới. Số lệnh không sửa được việc đã thử nhiều lần; thử thêm bộ chỉ làm vấn đề nặng hơn.' }
    ],
    sources: [
      { title: 'Bar Replay: how and why to test a strategy in the past', url: 'https://www.tradingview.com/support/solutions/43000712747-bar-replay-how-and-why-to-test-a-strategy-in-the-past/', note: 'TradingView Help Center, tiếng Anh' },
      { title: 'How much data is available for Bar Replay?', url: 'https://www.tradingview.com/support/solutions/43000692816-how-much-data-is-available-for-bar-replay/', note: 'TradingView Help Center: khung D1 trở lên xem được toàn bộ, khung trong ngày theo gói, tiếng Anh' },
      { title: 'The Probability of Backtest Overfitting (Bailey, Borwein, López de Prado, Zhu)', url: 'https://scholarworks.wmich.edu/math_pubs/42/', note: 'Western Michigan University ScholarWorks, tiếng Anh' },
      { title: 'Mock Trading has transitioned to Binance Demo Trading', url: 'https://www.binance.com/en/support/faq/detail/b3706b248f2b4b1caabb4bf253bf067f', note: 'Binance FAQ, tiếng Anh' },
      { title: 'USDⓈ-M Futures: General Info', url: 'https://developers.binance.com/docs/derivatives/usds-margined-futures/general-info', note: 'Binance Developers: địa chỉ API demo, tiếng Anh' }
    ],
    updated: '2026-12'
  },

  'c7-b3': {
    duration: 12,
    level: 'Trung cấp',
    summary: 'Biến mỗi phiên giao dịch thành một quy trình lặp lại: chuẩn bị trước, checklist trước lệnh, im lặng trong lệnh, ghi nhật ký sau lệnh.',
    goals: [
      'Chuẩn bị một phiên trong 20–30 phút: lịch tin theo giờ Việt Nam, khung lớn, vùng giá, cảnh báo giá',
      'Dùng checklist trước lệnh tổng hợp toàn khóa và từ chối lệnh khi thiếu một mục',
      'Đặt giới hạn số lệnh, mức lỗ ngày và thói quen sau lệnh để giao dịch không thành trò giải trí'
    ],
    blocks: [
      { type: 'h', text: 'Vì sao cần quy trình phiên' },
      { type: 'p', text: 'Phi công trước mỗi chuyến bay đều đọc checklist, dù đã bay hàng nghìn giờ. Họ vẫn nhớ cách bay; cái họ sợ là bỏ sót một bước lúc mệt hoặc vội. Giao dịch cũng vậy. Nhiều khoản lỗ vượt 1R đến từ một bước bị bỏ qua: quên tin CPI, quên đặt dừng lỗ, vào lệnh khi đang tức.' },
      { type: 'p', text: 'Quy trình phiên chia làm ba giai đoạn: <strong>trước phiên</strong> (chuẩn bị, quyết định có giao dịch hay không), <strong>trong lệnh</strong> (để hệ thống làm việc), <strong>sau lệnh</strong> (ghi nhật ký, rút bài học). Với hệ thống D1/H4 như ở bài [[c7-b1]], bạn không cần ngồi cả ngày. Tổng thời gian thường chỉ 30–60 phút mỗi ngày.' },
      { type: 'callout', tone: 'risk', title: 'Hệ thống mẫu ở đây chỉ là ví dụ quy trình', text: 'Các bước bên dưới dùng hệ thống mẫu bài [[c7-b1]] (vùng EMA 20–50, chốt 50% ở 2R, Chandelier) làm ví dụ cụ thể để bạn thấy một quy trình phiên chạy ra sao. Hệ thống đó đã backtest và <strong>không có lợi thế</strong> (bài [[c7-b2]]), nên hãy học cách vận hành, đừng dùng nó để vào lệnh. Khi giao dịch tiền thật, thay phần điều kiện vào, dừng lỗ, chốt lời bằng hệ thống của chính bạn đã qua kiểm chứng ở bài [[c7-b2]]. Phần kỷ luật chung (giới hạn ngày, tuần, chuỗi thua) giữ theo bộ chuẩn bài [[c5-b9]].' },
      { type: 'callout', tone: 'warn', title: 'Giao dịch không phải để giải trí', text: 'Nếu bạn mở ứng dụng sàn khi chán, khi chờ xe buýt, hay trước khi ngủ "cho vui", đó là dấu hiệu giao dịch đang thay thế giải trí. Thị trường crypto chạy 24/7, luôn có nến đang chạy để bạn bấm. Đa số ngày trong quy trình tốt là ngày <strong>không có lệnh nào</strong>, và đó là kết quả bình thường.' },

      { type: 'h', text: 'Quy trình ba giai đoạn' },
      { type: 'steps', items: [
        { title: 'Trước phiên 1: kiểm tra bản thân', text: 'Đêm qua ngủ dưới 6 tiếng không? Có đang tức giận, đã uống rượu bia, hay cần tiền gấp không? Hôm nay đã thua 2 lệnh liên tiếp hoặc lỗ 2R chưa? Tuần này đã lỗ 5R chưa? Có đang trong thời gian nghỉ theo quy tắc hệ thống của bạn không? Có một câu trả lời "có" là hôm nay không giao dịch.' },
        { title: 'Trước phiên 2: xem lịch tin', text: 'Mở lịch kinh tế, ghi các tin lớn trong 24 giờ tới theo giờ Việt Nam (xem bảng bên dưới). Đánh dấu vùng cấm mở lệnh quanh giờ tin. CPI và bảng lương: từ 30 phút trước tới 30 phút sau. FOMC: từ 30 phút trước quyết định tới 30 phút sau khi họp báo bắt đầu; họp báo sau quyết định 30 phút, nên vùng cấm kéo dài 90 phút.' },
        { title: 'Trước phiên 3: khung lớn', text: 'Mở D1 của BTC và ETH. Cấu trúc theo quy tắc là tăng, giảm hay không rõ, và giá đóng D1 nằm phía nào của EMA 50? Không rõ, hoặc hai điều ngược nhau, thì mã đó hôm nay không giao dịch.' },
        { title: 'Trước phiên 4: vùng giá và cảnh báo', text: 'Trên H4, đánh dấu vùng giá bạn chờ (ví dụ vùng EMA 20–EMA 50, hỗ trợ cũ). Đặt cảnh báo giá (alert) tại vùng đó rồi đóng biểu đồ. Không ngồi nhìn chờ giá.' },
        { title: 'Trong lệnh 1: đặt lệnh trọn gói', text: 'Khi có tín hiệu và qua checklist, đặt lệnh vào, dừng lỗ Stop-Market và mục tiêu chốt lời ngay trong một lần. Kiểm tra lại khối lượng, đòn bẩy, chế độ isolated trên màn hình xác nhận.' },
        { title: 'Trong lệnh 2: không nhìn lãi lỗ từng phút', text: 'Chỉ xem lại lệnh khi nến H4 đóng hoặc khi cảnh báo kêu. Nhìn con số lãi lỗ nhảy liên tục tạo cảm giác phải "làm gì đó", dẫn đến chốt non hoặc dời dừng lỗ. Tắt thông báo lãi lỗ nếu cần.' },
        { title: 'Trong lệnh 3: chỉ hành động theo quy tắc', text: 'Các hành động hợp lệ là những hành động hệ thống của bạn viết sẵn. Với hệ thống mẫu: chốt 50% ở 2R, dời dừng lỗ về hòa vốn, cập nhật dừng lỗ kéo theo sau nến H4 đóng, đóng theo dừng lỗ thời gian. Mọi hành động khác là phá quy tắc.' },
        { title: 'Sau lệnh 1: ghi nhật ký trong 24 giờ', text: 'Ghi giá vào, dừng lỗ, kết quả theo R, ảnh chụp biểu đồ lúc vào và lúc ra, đã tuân thủ đủ mọi quy tắc chưa, cảm xúc lúc vào và lúc ra (xem bài [[c6-b5]]).' },
        { title: 'Sau lệnh 2: đánh giá quyết định, không đánh giá kết quả', text: 'Lệnh thua nhưng đúng quy tắc là lệnh tốt. Lệnh thắng nhưng phá quy tắc là lệnh xấu. Chấm điểm tuân thủ, không chấm điểm lãi lỗ.' },
        { title: 'Sau lệnh 3: kiểm tra giới hạn', text: 'Đã chạm giới hạn số lệnh hoặc mức lỗ ngày chưa? Nếu có, đóng ứng dụng sàn đến hết ngày.' }
      ] },

      { type: 'h', text: 'Giờ tin quan trọng theo giờ Việt Nam' },
      { type: 'p', text: 'Các số liệu vĩ mô Mỹ thường làm crypto biến động mạnh trong vài phút. Giờ công bố theo giờ Mỹ không đổi, nhưng Mỹ đổi đồng hồ hai lần mỗi năm. Năm 2027, Mỹ sang giờ mùa hè ngày 14/03 và về giờ mùa đông ngày 07/11. Trong giờ mùa hè, tin ra sớm hơn một tiếng theo giờ Việt Nam.' },
      { type: 'table', head: ['Sự kiện', 'Giờ Mỹ (ET)', 'Giờ VN khi Mỹ theo giờ mùa hè', 'Giờ VN khi Mỹ theo giờ mùa đông', 'Nửa đầu 2027 (ngày, giờ VN)'], rows: [
        ['CPI Mỹ (lạm phát, BLS)', '8:30 sáng', '19:30', '20:30', '20:30: 13/01, 11/02, 10/03. 19:30: 13/04, 12/05, 10/06'],
        ['Bảng lương phi nông nghiệp (Employment Situation, BLS)', '8:30 sáng', '19:30', '20:30', '20:30: 08/01, 05/02, 05/03. 19:30: 02/04, 07/05, 04/06'],
        ['Quyết định lãi suất FOMC', '2:00 chiều', '01:00 sáng hôm sau', '02:00 sáng hôm sau', '02:00: 28/01. 01:00: 18/03, 29/04, 10/06. Họp báo 30 phút sau'],
        ['Funding Binance (mặc định)', '00:00, 08:00, 16:00 UTC', '07:00, 15:00, 23:00', '07:00, 15:00, 23:00', 'Hằng ngày; sàn có thể đổi chu kỳ khi biến động mạnh'],
        ['Chứng khoán New York mở cửa', '9:30 sáng', '20:30', '21:30', 'Ngày giao dịch trong tuần']
      ] },
      { type: 'calc', title: 'Tự đổi giờ, không cần tra bảng', rows: [
        ['Giờ mùa đông (tới 13/03/2027 và từ 07/11/2027)', 'Giờ ET + 12: 8:30 sáng → 20:30 cùng ngày; 2:00 chiều → 02:00 ngày hôm sau'],
        ['Giờ mùa hè (14/03 tới 06/11/2027)', 'Giờ ET + 11: 8:30 sáng → 19:30 cùng ngày; 2:00 chiều → 01:00 ngày hôm sau'],
        ['Vùng cấm CPI ngày 13/04/2027', '19:00 đến 20:00'],
        ['Vùng cấm FOMC ngày 18/03/2027', 'Quyết định 01:00, họp báo 01:30 → 00:30 đến 02:00']
      ], result: 'Lỗi hay gặp: nhớ giờ của kỳ trước. CPI tháng 3 ra lúc 20:30 nhưng CPI tháng 4 ra lúc 19:30.' },
      { type: 'more', title: 'Lịch nửa cuối 2027 (giờ Việt Nam)', blocks: [
        { type: 'list', items: [
          'CPI: 19:30 các ngày 14/07, 11/08, 14/09, 14/10; 20:30 các ngày 10/11, 10/12.',
          'Bảng lương: 19:30 các ngày 02/07, 06/08, 03/09, 08/10, 05/11; 20:30 ngày 03/12.',
          'FOMC: 01:00 các ngày 29/07, 16/09; 02:00 ngày 18/11. Fed đã sửa lịch 2027 hồi tháng 11/2026: kỳ họp tháng 12 dời lên 16–17/11, còn cuộc họp 26–27/10 không ra quyết định lãi suất.'
        ] }
      ] },
      { type: 'callout', tone: 'note', title: 'Lịch có thể thay đổi', text: 'Lịch FOMC được Fed ghi là dự kiến cho đến khi được xác nhận ở cuộc họp trước đó. Luôn kiểm tra trang BLS và Federal Reserve. Ngoài ra, nghiên cứu của Wang, Liu và Hsu (2020) ghi nhận khối lượng và biến động bitcoin cao hơn trong giờ giao dịch ban ngày của châu Âu và Mỹ, tức buổi chiều và tối theo giờ Việt Nam.' },

      { type: 'h', text: 'Checklist trước lệnh: tổng hợp cả khóa' },
      { type: 'p', text: 'Đây là checklist tổng hợp từ các phần trước. Mở nó trước mọi lệnh. Chỉ một mục chưa tick là không vào lệnh, không có ngoại lệ. Sau vài tuần bạn sẽ làm hết trong 2–3 phút.' },
      { type: 'checklist', key: 13, title: 'Checklist trước lệnh', items: [
        'Tôi tỉnh táo, không tức giận, không vội, không đang trong thời gian nghỉ sau chuỗi thua',
        'Ngoài vùng cấm tin: 30 phút trước và sau CPI, bảng lương; với FOMC tới 30 phút sau khi họp báo bắt đầu',
        'Xu hướng khung D1 thỏa đúng điều kiện trong hệ thống của tôi',
        'Giá đang ở vùng giá đã đánh dấu trước phiên, không phải vùng tôi vừa vẽ thêm để hợp lý hóa lệnh',
        'Tín hiệu vào xuất hiện trên nến H4 ĐÃ ĐÓNG',
        'Dừng lỗ đặt tại điểm quy tắc chỉ định, có vùng đệm ATR, cách giá vào không quá 3 ATR',
        'Khối lượng = R (0,5–1% vốn) ÷ (khoảng dừng lỗ + phí hai chiều), làm tròn xuống theo bước sàn',
        'Lỗ đã chốt hôm nay + rủi ro đang mở + lệnh này ≤ 2R; không quá 2 lệnh mở',
        'Futures: chế độ isolated, đòn bẩy thật không quá 3x, khoảng cách tới giá thanh lý ít nhất gấp 3 lần khoảng cách tới dừng lỗ',
        'Dừng lỗ dùng Stop-Market và sẽ được đặt cùng lúc với lệnh vào',
        'Từ giá vào tới vật cản gần nhất còn ít nhất 2R',
        'Funding không cực đoan: dưới 0,05% mỗi 8 giờ nếu long, trên −0,05% nếu short',
        'Tôi chấp nhận mất 1R của lệnh này mà không cảm thấy phải gỡ lại',
        'Hôm nay chưa chạm giới hạn số lệnh, mức lỗ 2R, chưa thua 2 lệnh liên tiếp; tuần này chưa lỗ 5R',
        'Tôi đã chụp biểu đồ và sẵn sàng ghi nhật ký'
      ] },
      { type: 'tool', name: 'position-size', note: 'Nhập số dư, % rủi ro, giá vào và giá dừng lỗ để lấy khối lượng trước khi tick mục khối lượng trong checklist.' },
      { type: 'calc', title: 'Kiểm tra khối lượng trước lệnh BTC (giả định)', rows: [
        ['Tài khoản, rủi ro 1%', '1.000 USDT × 1% = 10 USDT'],
        ['Giá vào, dừng lỗ', '80.000 và 78.400 → khoảng cách 1.600 USDT'],
        ['Khoảng cách kể cả phí', '1.600 + (80.000 + 78.400) × 0,05% = 1.679,2 USDT'],
        ['Khối lượng', '10 ÷ 1.679,2 = 0,00596 → làm tròn xuống 0,005 BTC'],
        ['Rủi ro thực tế', '0,005 × 1.679,2 ≈ 8,4 USDT (0,84%), trượt giá có thể thêm vài phần mười USDT'],
        ['Giá trị danh nghĩa', '0,005 × 80.000 = 400 USDT, đòn bẩy thật 0,4x'],
        ['Ký quỹ ở 5x', '400 ÷ 5 = 80 USDT']
      ], result: 'Vào 0,005 BTC. Nếu quên phí, bạn sẽ chọn 0,006 BTC và mất khoảng 10,1 USDT khi chạm dừng lỗ, vượt 1%. Đòn bẩy trên màn hình chỉ quyết định ký quỹ, không quyết định rủi ro.' },

      { type: 'h', text: 'Giới hạn số lệnh và mức lỗ ngày' },
      { type: 'list', items: [
        '<strong>Tối đa 3 lệnh mỗi ngày</strong> (bài [[c5-b9]]). Hệ thống H4 trên hai, ba mã hiếm khi cho tới 3 tín hiệu hợp lệ. Tới lệnh thứ ba, hãy đọc lại checklist từ đầu.',
        '<strong>Lỗ ngày tối đa 2R, lỗ tuần tối đa 5R</strong> (bài [[c5-b9]]; với 1R = 1% là 2% và 5% tài khoản). Chạm mức ngày thì đóng ứng dụng đến hôm sau, chạm mức tuần thì nghỉ đến tuần sau, kể cả khi "thấy cơ hội rất đẹp".',
        '<strong>Thua 2 lệnh liên tiếp: dừng trong ngày</strong> (bài [[c5-b9]]). Riêng hệ thống mẫu có thêm quy tắc chặt hơn: thua 3 lệnh liên tiếp thì nghỉ 48 giờ. Chuỗi thua là bình thường về thống kê, nhưng là lúc dễ giao dịch trả thù nhất.',
        '<strong>Nến 23:00 là lần xem cuối.</strong> Tín hiệu lúc 03:00 thì bỏ, trừ khi bạn thật sự thức theo lịch đó. Thiếu ngủ là một mục chưa tick của ngày mai.',
        '<strong>Không xem biểu đồ quá số lần đã định</strong>, ví dụ 5 lần: 07:00, 11:00, 15:00, 19:00, 23:00, khi nến H4 đóng.'
      ] },
      { type: 'scenario', title: 'Tối có tin CPI', setup: 'Tối 13/04/2027, CPI Mỹ công bố lúc 19:30 giờ VN. Lúc 19:00, ETH vừa hồi về vùng đã đánh dấu và nến H4 vừa đóng cho tín hiệu vào.', bad: 'Phúc không xem lịch, vào long lúc 19:05 với 10x. 19:30 CPI ra, giá giật cả hai chiều, dừng lỗ Stop-Limit của Phúc bị giá nhảy qua, không khớp. Phúc mất gấp ba lần dự tính, rồi mở tiếp lệnh ngược chiều để gỡ.', good: 'An đã ghi CPI 19:30 vào lịch lúc chuẩn bị. Mục vùng cấm tin không tick được nên An bỏ lệnh. Nến H4 kế tiếp đóng lúc 23:00, đã qua vùng cấm, An đánh giá lại từ đầu: giá đã chạy xa, tới vật cản chỉ còn 1,1R. An không vào. Ngày không lệnh nào, rủi ro bằng 0.' },
      { type: 'callout', tone: 'risk', title: 'Vùng quanh tin lớn là nơi dừng lỗ bị trượt', text: 'Khi tin ra, thanh khoản sổ lệnh có thể mỏng đi trong vài giây và giá nhảy qua nhiều mức. Stop-Limit có thể không khớp, Stop-Market có thể khớp xa hơn giá kích hoạt. Mức lỗ thực tế có thể lớn hơn 1R. Bỏ một tín hiệu quanh giờ tin rẻ hơn nhiều so với một lệnh trượt nặng.' }
    ],
    keyPoints: [
      'Mỗi phiên có ba giai đoạn: trước phiên (bản thân, lịch tin, khung lớn, vùng giá), trong lệnh (đặt trọn gói, không nhìn lãi lỗ từng phút), sau lệnh (nhật ký, chấm điểm tuân thủ).',
      'CPI và bảng lương Mỹ ra lúc 20:30 giờ VN khi Mỹ theo giờ mùa đông (tới 13/03/2027 và từ 07/11/2027), 19:30 khi theo giờ mùa hè; FOMC 02:00 hoặc 01:00 sáng hôm sau.',
      'Checklist trước lệnh: thiếu một mục là không vào, không có ngoại lệ.',
      'Giới hạn: lỗ ngày 2R, lỗ tuần 5R, tối đa 3 lệnh mỗi ngày, thua 2 lệnh liên tiếp thì dừng trong ngày (bài [[c5-b9]]).',
      'Đa số ngày không có lệnh là bình thường; giao dịch không phải trò giải trí.'
    ],
    practice: [
      'Mở lịch BLS và Federal Reserve, ghi mọi kỳ CPI, bảng lương, FOMC trong 3 tháng tới theo giờ Việt Nam vào lịch điện thoại, nhắc trước 60 phút. Xong khi mỗi mục có cả giờ bắt đầu và giờ hết vùng cấm.',
      'Chạy checklist cho 3 setup trên Demo Trading trong tuần này. Xong khi mỗi setup có một dòng: vào, hoặc bỏ vì mục nào.'
    ],
    quiz: [
      { q: 'CPI Mỹ công bố ngày 13/04/2027 lúc 8:30 sáng giờ miền Đông. Theo giờ Việt Nam là mấy giờ?', options: ['20:30 ngày 13/04', '07:30 ngày 13/04', '21:30 ngày 13/04', '19:30 ngày 13/04'], answer: 3, explain: 'Từ 14/03/2027 Mỹ theo giờ mùa hè (EDT, UTC−4), chênh 11 giờ với Việt Nam (UTC+7): 8:30 + 11 = 19:30. 20:30 là giờ của các kỳ mùa đông, như CPI tháng 1 đến tháng 3. 07:30 là cộng nhầm chiều; 21:30 là cộng 13 giờ.' },
      { q: 'Bạn long 0,005 BTC ở 80.000, dừng lỗ 78.400, đòn bẩy 5x isolated, phí 0,05% mỗi chiều. Chạm dừng lỗ, bạn mất khoảng bao nhiêu (chưa kể trượt giá)?', options: ['42 USDT', '8,4 USDT', '80 USDT', '400 USDT'], answer: 1, explain: '0,005 × 1.600 = 8 USDT, cộng phí hai chiều khoảng 0,4 USDT là 8,4 USDT. 42 USDT là nhân thêm đòn bẩy 5x; 80 USDT là ký quỹ; 400 USDT là giá trị danh nghĩa. Khối lượng đã cố định thì đòn bẩy không đổi khoản lỗ này.' },
      { q: 'Lệnh của bạn đang lãi 1,5R, chưa tới 2R. Bạn thấy lo và muốn chốt hết. Theo quy trình, bạn nên làm gì?', options: ['Chốt hết ngay để khóa lãi 1,5R trước khi giá quay đầu', 'Dời dừng lỗ sát giá hiện tại để giữ phần lãi đang có', 'Chỉ làm điều quy tắc cho phép, xem lại khi nến H4 đóng', 'Mở thêm một lệnh cùng chiều để tận dụng đà tăng đang chạy'], answer: 2, explain: 'Trong lệnh chỉ thực hiện hành động hợp lệ theo quy tắc. Chốt non và dời dừng lỗ tùy tiện làm hỏng kỳ vọng của hệ thống và làm nhật ký không còn đo được hệ thống. Mở thêm lệnh vì hưng phấn là phá giới hạn rủi ro.' },
      { q: 'Hôm nay bạn đã lỗ 1,2R và đang giữ một lệnh rủi ro 0,5R. Một setup mới qua mọi mục khác của checklist, bạn định vào 0,5R. Đúng quy tắc thì sao?', options: ['Không vào 0,5R được; tối đa còn 0,3R', 'Vào 0,5R, vì mới có một lệnh đang mở', 'Vào 0,8R, vì hôm nay mới lỗ 1,2R', 'Vào 1R, vì lệnh cũ có thể có lãi'], answer: 0, explain: 'Lỗ đã chốt + rủi ro đang mở + lệnh mới ≤ 2R: 1,2 + 0,5 + 0,3 = 2R. Vào 0,5R thì tổng 2,2R. 0,8R là quên lệnh đang mở. Không được trừ trước phần lãi chưa có.' }
    ],
    sources: [
      { title: 'Schedule of Releases for the Consumer Price Index', url: 'https://www.bls.gov/schedule/news_release/cpi.htm', note: 'U.S. Bureau of Labor Statistics, tiếng Anh' },
      { title: 'Schedule of Releases for the Employment Situation', url: 'https://www.bls.gov/schedule/news_release/empsit.htm', note: 'U.S. Bureau of Labor Statistics, tiếng Anh' },
      { title: 'Meeting calendars and information (FOMC)', url: 'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm', note: 'Federal Reserve, tiếng Anh' },
      { title: 'Introduction to Binance Futures Funding Rates', url: 'https://www.binance.com/en/support/faq/detail/360033525031', note: 'Binance FAQ, tiếng Anh' },
      { title: 'Time-of-day periodicities of trading volume and volatility in Bitcoin exchange (Wang, Liu, Hsu, 2020)', url: 'https://ideas.repec.org/a/eee/finlet/v34y2020ics1544612319301904.html', note: 'Finance Research Letters 34, tiếng Anh' }
    ],
    updated: '2026-12'
  },

  'c7-b4': {
    duration: 12,
    level: 'Trung cấp',
    summary: 'Lộ trình tối thiểu 90 ngày có tiêu chí định lượng để chuyển giai đoạn, cách nhận ra khi nào nên dừng trading chủ động, nguồn học tiếp và lời kết của khóa.',
    goals: [
      'Lập kế hoạch tối thiểu 90 ngày gồm 3 giai đoạn với tiêu chí chuyển giai đoạn đo được',
      'Biết các dấu hiệu định lượng cho thấy nên dừng trading chủ động và chuyển sang DCA',
      'Có danh sách nguồn học tiếp uy tín và nắm lại khung pháp lý, thuế Việt Nam hiện hành'
    ],
    blocks: [
      { type: 'h', text: 'Lộ trình tối thiểu 90 ngày: ba giai đoạn, ba cửa kiểm tra' },
      { type: 'p', text: 'Bạn đã có một bản mẫu để viết hệ thống (bài [[c7-b1]]), cách kiểm chứng (bài [[c7-b2]]) và quy trình phiên (bài [[c7-b3]]). Hệ thống mẫu đã trượt backtest, nên bạn chưa có hệ thống nào để giao dịch tiền thật. Bài cuối ghép mọi thứ thành một lộ trình có cửa kiểm tra bằng số. Không đạt thì ở lại hoặc quay lại, không "thử liều" giai đoạn sau.' },
      { type: 'steps', items: [
        { title: 'Viết quy tắc', text: 'Hệ thống v1.0 của bạn từ bài [[c7-b1]], hoặc một ứng viên có sẵn như Turtle 55/20, vốn cũng <strong>chưa đạt chuẩn</strong>.' },
        { title: 'Luyện ra quyết định', text: '<a href="/luyen-tap/phong-luyen">Phòng luyện</a>: chạy lệnh từng nến cho tới khi bạn không phá quy tắc nào.' },
        { title: 'Backtest và so với bốc thăm', text: 'Đủ năm bước của bài [[c7-b2]]. Trượt thì quay lại bước viết quy tắc, và đếm thêm một lần thử.' },
        { title: 'Demo', text: '30 lệnh trên thị trường đang chạy, để kiểm tra kỷ luật.' },
        { title: 'Tiền thật rất nhỏ', text: '0,25–0,5% mỗi lệnh, rồi mới tính tới 1%.' }
      ] },
      { type: 'p', text: 'Bốn bước đầu nằm trong giai đoạn 1, bước cuối là giai đoạn 2.' },
      { type: 'callout', tone: 'warn', title: '90 ngày là tối thiểu, không phải hạn chót', text: 'Tiêu chí chuyển giai đoạn tính theo số lệnh, không theo số ngày. Hệ thống khung D1/H4 cho rất ít lệnh. Ví dụ hệ thống mẫu bài [[c7-b1]] chỉ có 455 lệnh trên BTC và ETH trong 6,74 năm, khoảng 67–68 lệnh mỗi năm, tức 1,3 lệnh mỗi tuần. Với tần suất đó, 30 lệnh demo mất khoảng 23 tuần (hơn 5 tháng), 20 lệnh tiền thật mất thêm khoảng 15 tuần. Cả lộ trình có thể kéo dài 9–12 tháng. Turtle 55/20 giới hạn 2 lệnh mở chỉ vào khoảng 16 lệnh mỗi năm: 30 lệnh mất gần 2 năm. Cách rút ngắn mà không hạ chuẩn: ghi sổ <strong>mọi</strong> tín hiệu của 12 mã (khoảng 63 mỗi năm) và chấm từng tín hiệu như một lệnh demo, dù danh mục chỉ vào 2.' },
      { type: 'table', head: ['Giai đoạn', 'Việc chính', 'Tiêu chí để sang giai đoạn sau (phải đạt TẤT CẢ)'], rows: [
        ['Giai đoạn 1: Giấy (tối thiểu 30 ngày, thường 5–6 tháng)', 'Viết quy tắc, luyện, backtest ngoài mẫu, so với bốc thăm, rồi demo với số dư coi như số vốn thật dự định.', 'Backtest: ≥ 100 lệnh; trung bình − 2 × sai số chuẩn > 0; bốc thăm bằng hoặc hơn dưới 5% (thử k biến thể thì 5% ÷ k). Demo cùng phiên bản: ≥ 30 lệnh; tuân thủ ≥ 90%; 0 lần vi phạm quy tắc rủi ro; trung bình không thấp hơn backtest quá 2 × sai số chuẩn của demo'],
        ['Giai đoạn 2: Tiền nhỏ (tối thiểu 30 ngày, thường 3–4 tháng)', 'Tiền thật, rủi ro 0,25–0,5% mỗi lệnh, ưu tiên spot hoặc futures isolated tối đa 3x. Cùng phiên bản quy tắc.', '≥ 20 lệnh thật; tuân thủ ≥ 90%; 0 lần vi phạm quy tắc rủi ro; sụt giảm ≤ 5% tài khoản; trượt giá thật đã ghi và cập nhật vào chi phí của backtest'],
        ['Giai đoạn 3: Đánh giá (tối thiểu 30 ngày)', 'Tiếp tục ở mức rủi ro nhỏ. Cuối kỳ tổng hợp toàn bộ dữ liệu, so sánh backtest, demo và thật.', 'Tăng dần lên 1% chỉ khi: ≥ 50 lệnh demo + thật, tuân thủ ≥ 90%, sụt giảm chưa vượt mức của backtest, trung bình không thấp hơn backtest quá 2 × sai số chuẩn. Không đạt thì lặp lại giai đoạn 2 với hệ thống đã sửa (phiên bản mới phải test lại từ giai đoạn 1); hoặc dừng trading chủ động và chỉ DCA']
      ] },
      { type: 'p', text: 'Tỷ lệ tuân thủ được tính đơn giản: số lệnh làm đúng 100% quy tắc chia cho tổng số lệnh. Một lệnh vào đúng nhưng dời dừng lỗ là một lệnh không tuân thủ. Con số này quan trọng hơn lãi lỗ ở 90 ngày đầu, vì lãi lỗ ngắn hạn phần lớn là may rủi, còn tuân thủ hoàn toàn trong tay bạn.' },

      { type: 'h', text: 'Mỗi tuần làm gì' },
      { type: 'steps', items: [
        { title: 'Hằng ngày (30–60 phút)', text: 'Chạy quy trình phiên của bài [[c7-b3]]: kiểm tra bản thân, lịch tin, D1, vùng giá, cảnh báo. Ghi nhật ký mọi lệnh trong 24 giờ.' },
        { title: 'Cuối tuần (60 phút)', text: 'Tính số lệnh, tỷ lệ tuân thủ, tổng R, chuỗi thua dài nhất. Đọc lại 3 lệnh tệ nhất về mặt tuân thủ, không phải tệ nhất về lãi lỗ.' },
        { title: 'Cuối mỗi 30 ngày (2 giờ)', text: 'Đối chiếu với tiêu chí trong bảng. Viết một đoạn kết luận: đạt hay không, vì sao. Chưa đủ số lệnh thì ghi "chưa đủ dữ liệu" và ở lại, không chấm đạt sớm. Quyết định chuyển, ở lại, hay quay lại giai đoạn trước.' },
        { title: 'Không làm trong suốt lộ trình', text: 'Không đổi hệ thống giữa giai đoạn. Không thêm mã ngoài danh sách đã ghi: đổi rổ coin là đổi hệ thống. Không tăng rủi ro vì "đang thắng". Không dùng tiền vay.' }
      ] },

      { type: 'h', text: 'Khi nào nên dừng trading chủ động và chỉ DCA' },
      { type: 'p', text: 'Số liệu ở bài [[c1-b1]] cho thấy đa số trader nhỏ lẻ thua lỗ: nghiên cứu Brazil ghi nhận 97% người day trade kiên trì hơn 300 ngày bị lỗ, và nghiên cứu Đài Loan cho thấy dưới 1% day trader có lợi nhuận vượt trội ổn định sau phí. Với nhiều người, dừng trading chủ động là quyết định tài chính có lợi nhất.' },
      { type: 'checklist', key: 9, title: 'Dấu hiệu nên dừng trading chủ động (chỉ cần một)', doneText: 'Mọi dấu hiệu đều có: dừng tiền thật ngay hôm nay.', waitText: 'Đã có ít nhất một dấu hiệu. Một dấu hiệu là đủ để dừng tiền thật và xem lại.', items: [
        'Sau ít nhất 100 lệnh thật cùng một hệ thống, kỳ vọng sau mọi chi phí vẫn ≤ 0',
        'Tỷ lệ tuân thủ dưới 80% trong hai tháng liên tiếp, dù đã cố gắng',
        'Sụt giảm tài khoản chạm 20% từ đỉnh (mức dừng tiền thật của bài [[c5-b9]]), hoặc vượt rõ mức sụt tối đa trong backtest của chính hệ thống',
        'Sau từ 12 tháng trở lên, lợi nhuận thấp hơn mua định kỳ BTC cùng giai đoạn mà mức sụt giảm không nhỏ hơn',
        'Bạn vay tiền, dùng tiền sinh hoạt, hoặc giấu gia đình để giao dịch',
        'Giao dịch làm bạn mất ngủ, ảnh hưởng công việc hoặc các mối quan hệ',
        'Bạn liên tục phá giới hạn lỗ ngày và giao dịch trả thù'
      ] },
      { type: 'p', text: 'Về ngưỡng sụt giảm: bộ chuẩn bài [[c5-b9]] yêu cầu sụt 10% từ đỉnh thì giảm rủi ro mỗi lệnh còn một nửa, sụt 20% thì dừng tiền thật, quay lại demo và rà soát. Ngưỡng của từng hệ thống nên dựa vào mức sụt tối đa trong backtest của chính nó. Ví dụ danh mục Turtle 55/20 ở rủi ro 1%, tối đa 3 lệnh mở, từng sụt 13,5% trong giai đoạn 2024–09/2026. Đặt ngưỡng bỏ hệ thống ở 10% thì bạn sẽ bỏ nó giữa một đợt sụt mà backtest đã báo trước. Ngược lại, sụt vượt hẳn mức của backtest là dấu hiệu hệ thống đã hết tác dụng, hoặc bạn đang làm khác quy tắc.' },
      { type: 'p', text: 'So với mua định kỳ cũng phải công bằng: cùng giai đoạn, từ 12 tháng trở lên, và so cả mức sụt giảm. Mua BTC đều mỗi tuần từ 01/2024 lãi khoảng 12% nếu chốt sổ ngày 26/09/2026, nhưng lỗ khoảng 33% nếu chốt sổ ngày 25/12/2026. Chọn ngày chốt sổ có lợi cho mình là tự lừa mình.' },
      { type: 'calc', title: 'Thời gian của bạn đáng giá bao nhiêu? (giả định)', rows: [
        ['Vốn giao dịch', '20.000.000 đồng'],
        ['Lãi ròng sau 90 ngày (giả định, không phải mức kỳ vọng)', '20.000.000 × 3% = 600.000 đồng'],
        ['Thời gian bỏ ra', '1 giờ/ngày × 90 ngày = 90 giờ'],
        ['Thu nhập mỗi giờ', '600.000 ÷ 90 ≈ 6.667 đồng/giờ'],
        ['Thuế TNCN 0,1% khi bán qua tổ chức được cấp phép, ví dụ một lần bán 10.000.000 đồng', '10.000.000 × 0,1% = 10.000 đồng']
      ], result: 'Ngay cả khi có lãi, với vốn nhỏ, thu nhập mỗi giờ có thể rất thấp. Cái 90 ngày đầu mang lại là kỹ năng và dữ liệu về chính bạn. Nếu dữ liệu cho thấy bạn không có lợi thế, thời gian đó nên dành cho công việc chính và DCA.' },
      { type: 'figure', name: 'dca', caption: 'DCA: mua cùng một số tiền theo định kỳ. Giá vốn trung bình tự điều chỉnh theo giá thị trường, không cần canh điểm vào, không cần nhìn biểu đồ mỗi ngày.' },
      { type: 'scenario', title: 'Cuối lộ trình: dữ liệu không như mong muốn', setup: 'Sau khoảng một năm theo lộ trình, người học có 35 lệnh thật, tuân thủ 72%, kỳ vọng −0,1R. Các lệnh thua lớn nhất đều là lệnh phá quy tắc.', bad: 'Thảo nghĩ "chỉ cần hệ thống tốt hơn", bỏ hệ thống, mua một khóa "tín hiệu VIP", tăng đòn bẩy để gỡ nhanh. Sáu tháng sau tài khoản còn một nửa.', good: 'Long đọc dữ liệu: vấn đề nằm ở tuân thủ. Có hai đường hợp lý: quay về giai đoạn giấy để luyện tuân thủ, hoặc dừng trading chủ động. Long chọn cách thứ hai: đặt lệnh DCA hằng tháng với số tiền cố định, xóa ứng dụng futures, và dùng thời gian học thêm kỹ năng nghề chính.' },

      { type: 'h', text: 'Pháp lý, thuế và nguồn học tiếp' },
      { type: 'callout', tone: 'risk', title: 'Khung pháp lý Việt Nam (tính đến 26/12/2026)', text: 'Nghị quyết 05/2025/NQ-CP thí điểm thị trường tài sản mã hóa 5 năm: giao dịch phải bằng Đồng Việt Nam qua tổ chức được Bộ Tài chính cấp phép, và nghị quyết <strong>không nhắc đến giao dịch phái sinh/hợp đồng tương lai</strong>. Nghị định 284/2026/NĐ-CP (hiệu lực 01/09/2026) phạt nhà đầu tư trong nước giao dịch không qua tổ chức được cấp phép: <strong>cá nhân 15–25 triệu đồng</strong>, tổ chức 30–50 triệu đồng (Điều 4: mức của cá nhân bằng một nửa tổ chức). Quy định này áp dụng sau 6 tháng kể từ khi tổ chức đầu tiên được cấp phép; tới 26/12/2026 chưa tổ chức nào được cấp phép. Thông tư 32/2026/TT-BTC: thuế TNCN 0,1% trên giá chuyển nhượng từng lần qua tổ chức cung cấp dịch vụ. Khung pháp lý thay đổi nhanh; kiểm tra văn bản mới nhất trên cổng thông tin Chính phủ và Ủy ban Chứng khoán Nhà nước. Khóa học không phải tư vấn pháp lý.' },
      { type: 'p', text: 'Sách kinh điển nên đọc tiếp, theo thứ tự ưu tiên cho người đã học xong khóa này:' },
      { type: 'list', items: [
        '<strong>Mark Douglas, "Trading in the Zone" (2000)</strong>: tâm lý, tư duy xác suất, vì sao tuân thủ quan trọng hơn dự đoán.',
        '<strong>Van K. Tharp, "Trade Your Way to Financial Freedom" (1999)</strong>: R-multiple, kỳ vọng, quản lý khối lượng lệnh.',
        '<strong>Jack D. Schwager, "Market Wizards" (1989)</strong>: phỏng vấn các trader chuyên nghiệp; điểm chung của họ là quản trị rủi ro.',
        '<strong>John J. Murphy, "Technical Analysis of the Financial Markets" (1999)</strong>: sách giáo khoa phân tích kỹ thuật toàn diện.',
        '<strong>Daniel Kahneman, "Thinking, Fast and Slow" (2011)</strong>: các thiên kiến nhận thức ảnh hưởng quyết định tài chính.',
        '<strong>Nassim Nicholas Taleb, "Fooled by Randomness" (2001)</strong>: phân biệt kỹ năng với may mắn, rất hợp khi đánh giá backtest.'
      ] },
      { type: 'p', text: 'Trang giáo dục chính thức, miễn phí: <strong>Binance Academy</strong> (kiến thức crypto, futures), <strong>StockCharts ChartSchool</strong> (chỉ báo, mô hình giá), <strong>CFTC Learn and Protect</strong> và <strong>Investor.gov của SEC</strong> (cảnh báo lừa đảo, rủi ro), <strong>Babypips</strong> (nền tảng giao dịch cho người mới), trung tâm trợ giúp <strong>TradingView</strong> (công cụ backtest). Tại Việt Nam: cổng thông tin Chính phủ và Ủy ban Chứng khoán Nhà nước cho văn bản pháp lý. Tránh các nhóm "tín hiệu VIP", người hứa lợi nhuận cố định, và mọi khóa học khoe ảnh chụp lãi.' },

      { type: 'h', text: 'Nguyên tắc sống còn và lời kết' },
      { type: 'list', ordered: true, items: [
        'Rủi ro 0,5–1% tài khoản mỗi lệnh; tối đa 2 lệnh mở, tổng ≤ 2R.',
        'Dừng lỗ đặt ngay khi vào lệnh, dùng Stop-Market với futures, không bao giờ nới ra xa.',
        'Futures chỉ isolated, đòn bẩy thật ≤ 3x, luyện trên Demo Trading trước.',
        'Không giao dịch quanh tin lớn, khi mệt, khi tức, khi cần tiền gấp.',
        'Không dùng tiền vay, tiền sinh hoạt; chỉ dùng tiền bạn chấp nhận mất hết.',
        'Mọi thay đổi hệ thống phải test lại; mọi lệnh phải ghi nhật ký.',
        'Dữ liệu nói bạn không có lợi thế thì tin dữ liệu: dừng, hoặc chuyển sang DCA.'
      ] },
      { type: 'p', text: 'Khóa học này không hứa bạn sẽ kiếm được tiền. Cái bạn có sau 43 bài là cách tính số tiền mất trước khi vào lệnh, một bộ quy tắc người khác đọc được, và cách kiểm tra xem quy tắc đó có hơn may rủi không. Nếu cuối lộ trình dữ liệu cho thấy bạn nên chỉ mua định kỳ, đó cũng là một kết quả dùng được: bạn biết điều đó sau vài chục lệnh nhỏ, thay vì sau vài năm thua lỗ.' }
    ],
    keyPoints: [
      'Lộ trình tối thiểu 90 ngày: giấy, tiền nhỏ (rủi ro 0,25–0,5%), đánh giá; mỗi cửa có tiêu chí bằng số và tính theo số lệnh, nên với hệ thống D1/H4 thường mất 9–12 tháng.',
      'Giai đoạn 1 đi theo thứ tự: viết quy tắc, luyện, backtest, so với bốc thăm, demo. Hệ thống mẫu đã trượt; Turtle 55/20 chưa đạt chuẩn.',
      'Cửa sang tiền thật: ≥ 100 lệnh backtest với trung bình − 2 × sai số chuẩn > 0, bốc thăm hơn dưới 5%, ≥ 30 lệnh demo tuân thủ ≥ 90%, 0 lần vi phạm rủi ro. Thiếu số lệnh thì kéo dài, không hạ chuẩn.',
      'Dừng trading chủ động khi kỳ vọng ≤ 0 sau 100 lệnh thật, tuân thủ < 80% hai tháng liền, sụt 20% từ đỉnh hoặc vượt rõ mức sụt tối đa của backtest, hoặc giao dịch ảnh hưởng cuộc sống.',
      'So với DCA trong từ 12 tháng trở lên và so cả sụt giảm; thời gian của bạn cũng có giá.',
      'Pháp lý VN đang thay đổi: giao dịch qua tổ chức được cấp phép, phạt cá nhân 15–25 triệu đồng sau mốc 6 tháng, thuế TNCN 0,1% mỗi lần chuyển nhượng, phái sinh chưa được đề cập.'
    ],
    practice: [
      'Đưa kế hoạch bạn viết trong bài tập vào lịch: ngày bắt đầu, ngày kiểm tra cuối mỗi 30 ngày. Xong khi mỗi ngày kiểm tra có kèm tiêu chí bằng số.',
      'Tạo bảng theo dõi tuần với năm cột: số lệnh, tỷ lệ tuân thủ, tổng R, sai số chuẩn, sụt giảm từ đỉnh. Xong khi tuần đầu tiên đã được điền, kể cả khi có 0 lệnh.'
    ],
    quiz: [
      { q: 'Hệ thống của bạn: 260 lệnh backtest ngoài mẫu, +0,22R, sai số chuẩn 0,08R, bốc thăm hơn 3%. Demo 34 lệnh, tuân thủ 85%, không vi phạm quy tắc rủi ro. Bạn làm gì?', options: ['Ở lại demo cho tới khi tuân thủ đạt 90%', 'Sang tiền thật 0,25%, vì backtest đã đạt', 'Sang tiền thật 1%, vì có đủ 34 lệnh demo', 'Đổi hệ thống, vì 85% cho thấy nó khó theo'], answer: 0, explain: 'Backtest đạt: 0,22 − 2 × 0,08 = +0,06R > 0, bốc thăm 3% < 5%, trên 100 lệnh. Nhưng demo mới 85%, dưới cửa 90%. Con số của backtest chỉ đúng khi quy tắc được làm đúng. Đổi hệ thống không sửa được tuân thủ và phải test lại từ đầu.' },
      { q: 'Vốn 20 triệu đồng, lãi ròng 3% sau 90 ngày, mỗi ngày dành 1 giờ. Thu nhập mỗi giờ khoảng bao nhiêu?', options: ['66.667 đồng', '600.000 đồng', '6.667 đồng', '222 đồng'], answer: 2, explain: '20.000.000 × 3% = 600.000 đồng; 600.000 ÷ 90 giờ ≈ 6.667 đồng/giờ. 600.000 là tổng lãi, 66.667 là chia cho 9 giờ, 222 là chia nhầm cho 2.700.' },
      { q: 'Trường hợp nào là dấu hiệu rõ ràng nên dừng trading chủ động và chuyển sang DCA?', options: ['Thua 4 lệnh liên tiếp ngay trong tuần đầu dùng tiền thật', 'Sau 120 lệnh thật, kỳ vọng −0,05R, tuân thủ 78% hai tháng liền', 'Thị trường đi ngang suốt một tháng, hệ thống gần như không có lệnh', 'Có một lệnh thắng lớn nhưng lệnh đó phá quy tắc dừng lỗ'], answer: 1, explain: 'Mẫu đủ lớn (trên 100 lệnh) với kỳ vọng âm và tuân thủ kém kéo dài là bằng chứng rõ ràng. Chuỗi 4 thua là bình thường về thống kê. Thị trường đi ngang một tháng chỉ cần đứng ngoài. Một lệnh phá quy tắc cần rút kinh nghiệm, chưa đủ để dừng hẳn.' },
      { q: 'Theo Thông tư 32/2026/TT-BTC, một cá nhân đang lỗ bán tài sản mã hóa trị giá 50 triệu đồng qua tổ chức cung cấp dịch vụ nộp thuế TNCN bao nhiêu?', options: ['5.000.000 đồng (10%)', '500.000 đồng (1%)', '0 đồng', '50.000 đồng (0,1%)'], answer: 3, explain: 'Thuế TNCN là 0,1% trên giá chuyển nhượng từng lần: 50.000.000 × 0,1% = 50.000 đồng. 10% và 1% là tỷ lệ sai. Không phải 0 vì thuế tính trên từng lần chuyển nhượng, kể cả khi lỗ.' }
    ],
    sources: [
      { title: 'Toàn văn Nghị quyết 05/2025/NQ-CP về triển khai thí điểm thị trường tài sản mã hóa tại Việt Nam', url: 'https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-quyet-so-5-2025-nq-cp-ve-trien-khai-thi-diem-thi-truong-tai-san-ma-hoa-tai-viet-nam-119250909184045221.htm', note: 'Cổng thông tin Chính phủ, 2025, tiếng Việt' },
      { title: 'Cách tính thuế đối với tài sản mã hóa tại Việt Nam năm 2026', url: 'https://thuvienphapluat.vn/chinh-sach-phap-luat-moi/vn/ho-tro-phap-luat/chinh-sach-moi/109643/cach-tinh-thue-doi-voi-tai-san-ma-hoa-tai-viet-nam-nam-2026', note: 'Thư Viện Pháp Luật, 2026, tiếng Việt' },
      { title: 'Cung cấp dịch vụ liên quan đến tài sản mã hóa khi chưa được cấp phép bị phạt tới 200 triệu đồng', url: 'https://baochinhphu.vn/cung-cap-dich-vu-lien-quan-den-tai-san-ma-hoa-khi-chua-duoc-cap-phep-bi-phat-toi-200-trieu-dong-10226071715275345.htm', note: 'Báo Chính phủ, 2026, tiếng Việt' },
      { title: 'Từ 1.9, nhà đầu tư cá nhân giao dịch tài sản mã hóa sẽ bị xử phạt?', url: 'https://thanhnien.vn/tu-19-nha-dau-tu-ca-nhan-giao-dich-tai-san-ma-hoa-se-bi-xu-phat-185260901090323003.htm', note: 'Báo Thanh Niên, 01/09/2026, tiếng Việt' },
      { title: 'Day Trading for a Living? (Chague, De-Losso, Giovannetti)', url: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3423101', note: 'SSRN, 2019, tiếng Anh' },
      { title: 'Understand the Risks of Virtual Currency Trading', url: 'https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/understand_risks_of_virtual_currency.html', note: 'CFTC, tiếng Anh' }
    ],
    updated: '2026-12'
  }
};

export default lessons;
