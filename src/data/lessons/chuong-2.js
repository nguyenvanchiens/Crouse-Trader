const lessons = {
  'c2-b1': {
    duration: 10,
    level: 'Cơ bản',
    summary: 'Đọc một cây nến qua bốn giá OHLC, hiểu giờ đóng nến theo UTC và dùng mẫu nến như tín hiệu cần bối cảnh, không phải lệnh mua bán.',
    goals: [
      'Đọc được giá mở, đóng, cao, thấp, thân và bóng của bất kỳ cây nến nào',
      'Biết chính xác giờ đóng nến D1, H4, W1 theo giờ Việt Nam',
      'Nhận diện doji, búa, sao băng, nhấn chìm và biết khi nào chúng đáng để ý',
      'Áp dụng quy trình ba câu hỏi trước khi tin vào một mẫu nến'
    ],
    blocks: [
      { type: 'h', text: 'Một cây nến kể gì: bốn con số OHLC' },
      { type: 'p', text: 'Biểu đồ nến (candlestick) có gốc từ Nhật Bản và là biểu đồ mặc định trên gần như mọi sàn crypto. Mỗi cây nến là một bản tóm tắt: nó bỏ đi phần lớn diễn biến bên trong và chỉ giữ lại bốn giá.' },
      { type: 'p', text: 'Bốn giá đó gọi tắt là <strong>OHLC</strong>: giá mở (Open) là giá khớp đầu tiên, giá cao nhất (High), giá thấp nhất (Low) và giá đóng (Close) là giá khớp cuối cùng của khoảng thời gian đó.' },
      { type: 'list', items: [
        '<strong>Thân nến (body)</strong>: phần đặc nằm giữa giá mở và giá đóng. Nến xanh (tăng) là giá đóng cao hơn giá mở. Nến đỏ (giảm) là giá đóng thấp hơn giá mở.',
        '<strong>Bóng trên (upper wick/shadow)</strong>: từ đỉnh thân lên giá cao nhất. Bóng trên dài nghĩa là giá từng lên cao nhưng bị bán xuống.',
        '<strong>Bóng dưới (lower wick/shadow)</strong>: từ đáy thân xuống giá thấp nhất. Bóng dưới dài nghĩa là giá từng rơi sâu nhưng được mua lên lại.',
        '<strong>Biên độ (range)</strong>: giá cao nhất trừ giá thấp nhất, cho biết cây nến biến động mạnh hay yếu.'
      ] },
      { type: 'figure', name: 'candle-anatomy', caption: 'Nến tăng và nến giảm: thân nằm giữa giá mở và giá đóng, bóng nối tới giá cao nhất và thấp nhất.' },
      { type: 'calc', title: 'Tách một nến BTC D1 thành các phần (giá giả định)', rows: [
        ['Dữ liệu', 'Mở 80.000 · Cao 81.500 · Thấp 79.200 · Đóng 81.200 (USDT)'],
        ['Loại nến', 'Đóng 81.200 > Mở 80.000 → nến tăng'],
        ['Thân nến', '81.200 − 80.000 = 1.200 USDT'],
        ['Bóng trên', '81.500 − 81.200 = 300 USDT'],
        ['Bóng dưới', '80.000 − 79.200 = 800 USDT'],
        ['Biên độ', '81.500 − 79.200 = 2.300 USDT'],
        ['Thân so với biên độ', '1.200 ÷ 2.300 ≈ 52,2%']
      ], result: 'Nến tăng, thân chiếm khoảng một nửa biên độ, bóng dưới dài gấp gần 3 lần bóng trên. Giá đóng ở khoảng 87% biên độ tính từ đáy, tức cuối phiên bên mua thắng thế. Đây mới là mô tả, chưa phải tín hiệu.' },
      { type: 'callout', tone: 'warn', title: 'Nến không cho biết thứ tự', text: 'Một cây nến không cho bạn biết giá lên đỉnh trước hay xuống đáy trước. Nến H4 có bóng dưới dài có thể đã quét thủng dừng lỗ của nhiều người rồi mới hồi lên. Muốn biết diễn biến bên trong, bạn phải xem khung nhỏ hơn.' },

      { type: 'h', text: 'Khung thời gian và giờ đóng nến' },
      { type: 'p', text: 'Khung thời gian (timeframe) là độ dài mỗi cây nến. Sàn lớn như Binance có khung từ 1 phút tới 1 tháng. Khóa này dùng bốn khung: H1 = 1 giờ, H4 = 4 giờ, D1 = 1 ngày, W1 = 1 tuần.' },
      { type: 'p', text: 'Crypto giao dịch 24/7 nên không có giờ mở cửa hay đóng cửa như chứng khoán. Thay vào đó, dữ liệu nến của Binance mặc định tính theo giờ UTC. Việt Nam là UTC+7, nên bạn cần quy đổi để biết lúc nào nến thật sự đóng.' },
      { type: 'table', head: ['Khung', 'Đóng nến theo UTC', 'Giờ Việt Nam (UTC+7)'], rows: [
        ['D1', '00:00 mỗi ngày', '07:00 sáng'],
        ['H4', '00:00, 04:00, 08:00, 12:00, 16:00, 20:00', '07:00, 11:00, 15:00, 19:00, 23:00, 03:00'],
        ['H1', 'Đầu mỗi giờ', 'Đầu mỗi giờ'],
        ['W1', 'Thường là thứ Hai 00:00', 'Thường là 07:00 sáng thứ Hai']
      ] },
      { type: 'callout', tone: 'tip', title: 'Kiểm tra múi giờ biểu đồ', text: 'Một số giao diện biểu đồ cho bạn chọn múi giờ hiển thị. Đổi múi giờ hiển thị không làm đổi giờ đóng nến ngày trên dữ liệu gốc của sàn. Hãy mở cài đặt biểu đồ và ghi lại giờ đóng nến D1 thực tế trên sàn bạn dùng.' },
      { type: 'p', text: 'Quy tắc quan trọng nhất: <strong>một cây nến chỉ có ý nghĩa khi đã đóng</strong>. Nến D1 đang chạy lúc 20:00 giờ Việt Nam có thể trông như cây búa đẹp, nhưng đến 07:00 sáng hôm sau nó có thể thành nến giảm thân dài. Nếu hệ thống của bạn dựa trên nến D1, hãy ra quyết định sau 07:00 sáng, không phải giữa ngày.' },
      { type: 'p', text: 'Khung càng nhỏ thì nhiễu càng nhiều. Nến 1 phút gom ít giao dịch hơn nhiều, nên hình dạng của nó phần lớn là ngẫu nhiên. Hãy bắt đầu với D1 và H4: mỗi nến gom nhiều giao dịch hơn, và bạn có thời gian suy nghĩ trước khi nến đóng.' },

      { type: 'h', text: 'Mẫu nến đơn và đôi phổ biến' },
      { type: 'figure', name: 'candle-patterns', caption: 'Doji, búa, sao băng, nhấn chìm tăng và nhấn chìm giảm.' },
      { type: 'p', text: 'Muốn hai người nhìn cùng một nến và gọi cùng một tên, mẫu nến phải có ngưỡng số. Các ngưỡng dưới đây là quy ước của khóa, không phải chuẩn chung của thị trường. "Sau nhịp giảm" nghĩa là đáy của mẫu nến thấp nhất trong 10 nến gần nhất; "sau nhịp tăng" là đỉnh của nó cao nhất trong 10 nến.' },
      { type: 'table', head: ['Mẫu nến', 'Nhận diện', 'Ý nghĩa gốc', 'Điều kiện để đáng chú ý'], rows: [
        ['Doji', 'Thân không quá 5% biên độ. Xét doji trước các mẫu khác', 'Do dự, hai phe giằng co', 'Xuất hiện sau chuỗi nến thân dài; doji giữa các nến thân nhỏ thì không quan trọng'],
        ['Búa (hammer)', 'Bóng dưới từ 2 lần thân, bóng trên không quá 10% biên độ, thân trên 5% biên độ. Màu nến không quan trọng', 'Bị bán mạnh nhưng được mua lên lại', 'Sau nhịp giảm, tại vùng hỗ trợ. Cùng hình dạng này sau nhịp tăng gọi là người treo cổ (hanging man)'],
        ['Sao băng (shooting star)', 'Bóng trên từ 2 lần thân, bóng dưới không quá 10% biên độ, thân trên 5% biên độ', 'Được mua lên cao nhưng bị bán xuống', 'Sau nhịp tăng, tại vùng kháng cự'],
        ['Nhấn chìm tăng (bullish engulfing)', 'Nến xanh đóng trên giá mở của nến đỏ liền trước, thân trùm kín thân nến đỏ', 'Phe mua giành lại quyền kiểm soát', 'Sau nhịp giảm, tại vùng hỗ trợ'],
        ['Nhấn chìm giảm (bearish engulfing)', 'Nến đỏ đóng dưới giá mở của nến xanh liền trước, thân trùm kín thân nến xanh', 'Phe bán giành lại quyền kiểm soát', 'Sau nhịp tăng, tại vùng kháng cự']
      ] },
      { type: 'calc', title: 'Kiểm tra một cây nến có đạt chuẩn búa không (giá giả định)', rows: [
        ['Dữ liệu nến H4', 'Mở 80.000 · Cao 80.150 · Thấp 78.800 · Đóng 80.100'],
        ['Thân', '80.100 − 80.000 = 100'],
        ['Bóng dưới', '80.000 − 78.800 = 1.200'],
        ['Bóng trên', '80.150 − 80.100 = 50'],
        ['Biên độ', '80.150 − 78.800 = 1.350'],
        ['Thân so với biên độ', '100 ÷ 1.350 ≈ 7,4% (trên 5%, không phải doji)'],
        ['Bóng dưới so với thân', '1.200 ÷ 100 = 12 lần (từ 2 lần: đạt)'],
        ['Bóng trên so với biên độ', '50 ÷ 1.350 ≈ 3,7% (không quá 10%: đạt)']
      ], result: 'Về hình dạng, đây là cây búa. Nó chỉ đáng chú ý nếu đáy 78.800 thấp nhất trong 10 nến gần nhất và nằm tại vùng hỗ trợ bạn đã đánh dấu từ trước.' },
      { type: 'example', title: 'Hình búa nhưng không phải búa (BTCUSDT, 22/09/2026)', text: 'Nến D1 ngày 22/09/2026 trên Binance: mở 86.578,8, cao 86.699,9, thấp 85.080, đóng 86.158,6. Bóng dưới 1.078,6 dài gấp 2,6 lần thân, bóng trên 7,5% biên độ: đủ hình dạng búa. Nhưng đáy 85.080 không phải đáy thấp nhất 10 nến: nến này nằm ngay sau đỉnh 87.385 của một nhịp tăng, nên không có nhịp giảm nào để đảo. Hai ngày sau giá xuống 82.832. Ai chỉ nhìn hình dạng đã mua ở gần đỉnh.' },

      { type: 'h', text: 'Vì sao mẫu nến đơn lẻ dễ lừa bạn' },
      { type: 'p', text: 'Mẫu nến rất dễ học, nên cũng rất dễ bị lạm dụng. StockCharts ChartSchool nhấn mạnh ba điều mà người mới hay bỏ qua:' },
      { type: 'list', ordered: true, items: [
        '<strong>Cần xu hướng trước đó.</strong> Một mẫu đảo chiều tăng chỉ có nghĩa khi có một xu hướng giảm để đảo. Cây búa xuất hiện giữa vùng đi ngang không đảo chiều cái gì cả.',
        '<strong>Cần xác nhận.</strong> ChartSchool gợi ý xác nhận nên đến trong 1 đến 3 nến sau mẫu. Quy tắc của khóa với cây búa: trong 3 nến tiếp theo phải có nến đóng trên đỉnh cây búa, không có thì bỏ.',
        '<strong>Hiệu lực ngắn.</strong> Mẫu nến là tín hiệu ngắn hạn, thường chỉ có tác dụng trong khoảng 1 đến 2 tuần trên nến ngày. Nó không dự báo xu hướng vài tháng.'
      ] },
      { type: 'callout', tone: 'risk', title: 'Mua ngay khi thấy búa là cách mất tiền phổ biến', text: 'Trong xu hướng giảm mạnh, bạn sẽ thấy nhiều cây búa liên tiếp, cây sau thấp hơn cây trước. Nếu mỗi lần thấy búa bạn lại mua, bạn đang bắt dao rơi nhiều lần. Mẫu nến là bộ lọc để xác nhận một vùng giá bạn đã chọn từ trước, không phải lý do độc lập để vào lệnh.' },
      { type: 'analogy', text: 'Mẫu nến giống một câu nói tách khỏi đoạn hội thoại. Câu "được thôi" có thể là đồng ý, cũng có thể là mỉa mai. Bạn chỉ hiểu đúng khi biết cả đoạn trước và sau. Xu hướng và vùng giá chính là đoạn hội thoại của cây nến.' },

      { type: 'h', text: 'Quy trình đọc nến có bối cảnh' },
      { type: 'steps', items: [
        { title: 'Xác định bối cảnh trên khung lớn', text: 'Trên D1, cấu trúc đang tăng, giảm hay không rõ? Bài [[c2-b2]] cho bạn quy tắc gắn nhãn.' },
        { title: 'Kiểm tra vị trí', text: 'Nến có nằm tại vùng hỗ trợ hoặc kháng cự đã đánh dấu từ trước không (bài [[c2-b3]])? Nến đẹp nằm giữa hai vùng thì bỏ qua.' },
        { title: 'Chờ nến đóng', text: 'Chỉ đánh giá khi nến đã đóng theo giờ của khung đó. Với D1 là sau 07:00 sáng giờ Việt Nam.' },
        { title: 'Chờ xác nhận', text: 'Trong 3 nến tiếp theo phải có nến đóng trên đỉnh cây búa. Hết 3 nến mà không có thì bỏ mẫu này.' },
        { title: 'Đặt điểm sai', text: 'Dừng lỗ nằm ngoài bóng nến, cộng một khoảng đệm nhỏ. Với cây búa ở trên là dưới 78.800 trừ đệm; bài [[c2-b3]] dạy cách tính đệm. Giá xuống tới đó nghĩa là lực mua đỡ giá đã hết.' }
      ] },
      { type: 'scenario', title: 'Cây búa trên H1 lúc 22:00', setup: 'BTC giảm liên tục 3 ngày trên D1 (giả định từ 86.000 xuống 80.000). Trên H1 xuất hiện một cây búa đẹp tại 80.000.', bad: 'Vy thấy "búa đảo chiều" liền mua bằng toàn bộ vốn, không đặt dừng lỗ vì tin đáy đã đến. Hai giờ sau giá thủng 79.000 và xuất hiện một cây búa khác thấp hơn. Vy mua thêm để hạ giá vốn.', good: 'Nam ghi nhận D1 đang giảm nên không tìm lệnh mua trên H1. Nam ghi cây búa vào nhật ký, chờ nến D1 đóng lúc 07:00 sáng và chờ cấu trúc D1 thay đổi rồi mới xem xét. Không có lệnh cũng là một quyết định.' },
      { type: 'checklist', key: 26, title: 'Trước khi tin vào một mẫu nến', doneText: 'Mẫu nến này đáng ghi vào kế hoạch. Nó chưa phải là lệnh.', waitText: 'Thiếu một dòng thì coi như chưa có mẫu nến.', items: [
        'Nến đã đóng theo đúng giờ của khung thời gian',
        'Đáy (đỉnh) của mẫu thấp nhất (cao nhất) trong 10 nến gần nhất',
        'Mẫu nến nằm tại vùng giá đã đánh dấu từ trước',
        'Trong 3 nến sau đó đã có nến đóng qua đỉnh (đáy) của mẫu',
        'Biết giá nào thì ý tưởng sai và đặt dừng lỗ ở đó'
      ] }
    ],
    keyPoints: [
      'Mỗi nến gồm bốn giá OHLC; thân là từ mở đến đóng, bóng là tới giá cao nhất và thấp nhất.',
      'Nến D1 trên Binance đóng lúc 00:00 UTC, tức 07:00 sáng giờ Việt Nam; chỉ đánh giá nến khi đã đóng.',
      'Búa: bóng dưới từ 2 lần thân, bóng trên không quá 10% biên độ, và nằm sau nhịp giảm. Sau nhịp tăng, cùng hình dạng đó là người treo cổ.',
      'Mẫu nến cần bối cảnh (cấu trúc, vùng giá) và nến xác nhận trong 3 nến sau.',
      'Mẫu nến là bộ lọc xác nhận, không phải tín hiệu vào lệnh độc lập.'
    ],
    practice: [
      'Mở BTCUSDT Perpetual D1 trên Binance, tính thân, bóng trên, bóng dưới, biên độ của 5 nến từ 22 đến 26/09/2026. Đáp số: 22/09 là 420,2 / 121,1 / 1.078,6 / 1.619,9; 23/09 là 1.803,5 / 1.088,7 / 905 / 3.797,2; 24/09 là 14,8 / 531,6 / 1.523,2 / 2.069,6; 25/09 là 314,1 / 853,9 / 925,9 / 2.093,9; 26/09 là 347,3 / 55,3 / 306 / 708,6.',
      'Rà 12 tháng nến D1 của BTC và ETH, ghi mọi cây búa đạt đủ ngưỡng của bài. Với mỗi cây ghi: 3 nến sau có xác nhận không, 10 nến sau giá cao hơn hay thấp hơn. Mẫu đạt chuẩn khá hiếm: 12 tháng tới 26/09/2026, BTC có 5 cây và ETH có 4 cây.'
    ],
    quiz: [
      { q: 'Nến D1 có giá Mở 3.000, Cao 3.090, Thấp 2.940, Đóng 3.060 (giả định). Bóng dưới dài bao nhiêu?', options: ['120', '150', '30', '60'], answer: 3, explain: 'Nến tăng nên đáy thân là giá mở 3.000. Bóng dưới = 3.000 − 2.940 = 60. 120 là lấy giá đóng trừ giá thấp nhất (3.060 − 2.940), nhầm đáy thân của nến tăng; 30 là bóng trên (3.090 − 3.060); 150 là biên độ (3.090 − 2.940).' },
      { q: '20:00 thứ Tư giờ Việt Nam, nến D1 đang chạy trông giống cây búa. Sớm nhất khi nào bạn được đánh giá nó?', options: ['07:00 sáng thứ Năm, khi nến D1 đóng', '23:00 tối nay, khi nến H4 kế tiếp đóng', '00:00 đêm nay, khi Việt Nam sang ngày mới', 'Ngay lúc 20:00, vì nến đã chạy được 13 giờ'], answer: 0, explain: 'Nến D1 đóng lúc 00:00 UTC, tức 07:00 sáng giờ Việt Nam. 23:00 là giờ đóng của một nến H4, không phải D1. Nửa đêm Việt Nam mới là 17:00 UTC. Nến đã chạy 13 giờ vẫn còn 11 giờ để đổi hình dạng.' },
      { q: 'Một cây búa hoàn hảo xuất hiện trên H4 khi giá đang đi ngang ở giữa biên độ, không gần hỗ trợ nào. Cách xử lý hợp lý nhất?', options: ['Mua ngay khi nến búa đóng cửa, vì búa là tín hiệu đảo chiều tăng', 'Bỏ qua, vì thiếu xu hướng giảm trước đó và vùng giá quan trọng', 'Bán khống, vì búa xuất hiện giữa vùng đi ngang là tín hiệu giảm', 'Mua thử với đòn bẩy nhỏ, dừng lỗ dưới bóng dưới của búa'], answer: 1, explain: 'Mẫu đảo chiều cần có xu hướng để đảo và nên nằm tại vùng giá đã đánh dấu. Mua ngay hay mua thử đều là dùng mẫu nến như tín hiệu độc lập. Búa không phải tín hiệu giảm.' },
      { q: 'Sau một nhịp giảm, nến H4 tại hỗ trợ có Mở 3.000, Cao 3.050, Thấp 2.940, Đóng 3.010 (giả định). Theo ngưỡng của bài, đây có phải cây búa không?', options: ['Phải, vì bóng dưới dài gấp 6 lần thân nến', 'Phải, vì nến ở hỗ trợ sau một nhịp giảm', 'Không, vì bóng trên dài khoảng 36% biên độ', 'Không, vì cây búa bắt buộc phải là nến đỏ'], answer: 2, explain: 'Thân 10, bóng dưới 60, bóng trên 40, biên độ 110. Bóng dưới đạt, vị trí đạt, nhưng bóng trên 40 ÷ 110 ≈ 36%, vượt mức 10%. Nến này bị đẩy từ cả hai phía nên không cho thấy bên mua thắng thế. Màu nến không phải điều kiện.' }
    ],
    sources: [
      { title: 'A Beginner’s Guide to Candlestick Charts', url: 'https://www.binance.com/en/academy/articles/a-beginners-guide-to-candlestick-charts', note: 'Binance Academy, tiếng Anh' },
      { title: 'Introduction to Candlesticks', url: 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/candlestick-charts/introduction-to-candlesticks', note: 'StockCharts ChartSchool, tiếng Anh' },
      { title: 'Candlestick Bullish Reversal Patterns', url: 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/candlestick-charts/candlestick-bullish-reversal-patterns', note: 'StockCharts ChartSchool, tiếng Anh' },
      { title: 'Market Data endpoints: Kline/Candlestick data', url: 'https://developers.binance.com/docs/binance-spot-api-docs/rest-api/market-data-endpoints', note: 'Binance Open Platform, tài liệu API chính thức (khung thời gian, múi giờ UTC)' }
    ],
    updated: '2026-12'
  },

  'c2-b2': {
    duration: 8,
    level: 'Cơ bản',
    summary: 'Xác định xu hướng bằng quy tắc đỉnh đáy HH/HL, LH/LL thay vì cảm giác, và chỉ ra đúng mức giá làm nhãn đó sai.',
    goals: [
      'Đánh dấu đỉnh và đáy (swing high/low) theo một quy tắc cố định',
      'Gắn nhãn tăng, giảm hoặc không rõ bằng tiêu chí người khác kiểm tra được',
      'Nhận biết khi nào cấu trúc xu hướng bị phá vỡ',
      'Hiểu vì sao thủng đường xu hướng chưa phải là phá cấu trúc'
    ],
    blocks: [
      { type: 'h', text: 'Xu hướng là gì: đỉnh và đáy' },
      { type: 'p', text: 'Nhiều người nói "BTC đang tăng" chỉ vì giá hôm nay cao hơn hôm qua, hoặc vì nhóm chat đang hào hứng. Đó là cảm giác. Phân tích kỹ thuật định nghĩa xu hướng bằng <strong>cấu trúc đỉnh và đáy</strong>, một ý tưởng có từ Lý thuyết Dow (Dow Theory) hơn 100 năm trước.' },
      { type: 'list', items: [
        '<strong>Xu hướng tăng (uptrend)</strong>: chuỗi đỉnh cao hơn (Higher High, HH) và đáy cao hơn (Higher Low, HL).',
        '<strong>Xu hướng giảm (downtrend)</strong>: chuỗi đỉnh thấp hơn (Lower High, LH) và đáy thấp hơn (Lower Low, LL).',
        '<strong>Đi ngang (range)</strong>: đỉnh và đáy không theo trật tự rõ, giá dao động trong một biên độ. Khi gắn nhãn, khóa học gộp trường hợp này vào "không rõ".'
      ] },
      { type: 'figure', name: 'trend-structure', caption: 'Xu hướng tăng với HH/HL, xu hướng giảm với LH/LL, và thị trường đi ngang.' },
      { type: 'p', text: 'Trước khi nói đỉnh cao hơn hay thấp hơn, bạn cần biết thế nào là một "đỉnh". Nếu không có quy tắc, bạn sẽ tự chọn những đỉnh đáy hợp với điều mình muốn thấy. Hãy dùng quy tắc cố định sau:' },
      { type: 'callout', tone: 'note', title: 'Quy tắc đánh dấu đỉnh đáy (swing point)', text: '<strong>Đỉnh (swing high)</strong>: một nến có giá cao nhất lớn hơn giá cao nhất của 2 nến bên trái và 2 nến bên phải. <strong>Đáy (swing low)</strong>: một nến có giá thấp nhất nhỏ hơn giá thấp nhất của 2 nến mỗi bên. Vì cần 2 nến bên phải, một đỉnh chỉ được xác nhận sau khi 2 nến tiếp theo đã đóng. Mới có 1 nến bên phải thì chưa được đánh dấu.' },
      { type: 'p', text: 'Đỉnh và đáy không cần xen kẽ. Có lúc hai đỉnh swing đứng liền nhau mà giữa chúng không có đáy nào, có lúc một nến biên độ rộng vừa là đỉnh vừa là đáy (nến BTC ngày 28/08/2026 là một ví dụ: đỉnh 81.500, đáy 76.853). Cứ đánh dấu đủ, đừng bỏ điểm nào vì trông thừa: chỗ bạn tự ý bỏ điểm chính là chỗ cảm giác chen vào.' },

      { type: 'h', text: 'Phân loại xu hướng bằng quy tắc' },
      { type: 'p', text: 'Khóa học dùng một quy tắc duy nhất, giống hệt quy tắc máy chấm trong phòng luyện. Bạn chỉ cần 2 đỉnh swing gần nhất, 2 đáy swing gần nhất và các giá đóng cửa.' },
      { type: 'table', head: ['Trạng thái', 'Điều kiện trên khung D1'], rows: [
        ['Tăng', 'Đỉnh sau cao hơn đỉnh trước, đáy sau cao hơn đáy trước, và từ đáy gần nhất chưa có nến nào đóng dưới đáy đó'],
        ['Giảm', 'Đỉnh sau thấp hơn đỉnh trước, đáy sau thấp hơn đáy trước, và từ đỉnh gần nhất chưa có nến nào đóng trên đỉnh đó'],
        ['Không rõ', 'Mọi trường hợp còn lại: đỉnh và đáy đi ngược nhau, giá đi ngang, hoặc cấu trúc vừa bị phá']
      ] },
      { type: 'p', text: '"Không rõ" không phải là thất bại khi đọc biểu đồ. Áp quy tắc này lên nến D1 từ tháng 3/2020 tới 26/09/2026, nhãn không rõ chiếm khoảng 46% số ngày với cả BTC và ETH; nhãn tăng khoảng 32%, nhãn giảm khoảng 22%. Gần một nửa thời gian, câu trả lời đúng là đứng ngoài.' },
      { type: 'example', title: 'Đọc cấu trúc ETH trên D1 (giá giả định)', text: 'Các đáy và đỉnh lần lượt: đáy 2.800 → đỉnh 3.100 → đáy 2.900 → đỉnh 3.250 → đáy 2.980 → đỉnh 3.400. Lấy 2 đỉnh gần nhất: 3.400 > 3.250, đỉnh cao hơn (HH). Lấy 2 đáy gần nhất: 2.980 > 2.900, đáy cao hơn (HL). Từ đáy 2.980 tới nay chưa nến nào đóng dưới 2.980. Kết luận: nhãn tăng. Mức làm nhãn này sai là 2.980: một nến D1 đóng dưới đó thì nhãn chuyển sang không rõ.' },
      { type: 'p', text: 'Để ý rằng xu hướng tăng không có nghĩa là giá chỉ đi lên. Trong ví dụ, giá giảm từ 3.250 xuống 2.980, tức mất 270 USDT (khoảng 8,3%), mà xu hướng vẫn là tăng. Những nhịp điều chỉnh như vậy là bình thường. Lý thuyết Dow mô tả nhịp điều chỉnh thứ cấp thường lấy lại khoảng 1/3 đến 2/3 nhịp tăng trước đó.' },
      { type: 'calc', title: 'Nhịp điều chỉnh lấy lại bao nhiêu phần nhịp tăng (ví dụ trên)', rows: [
        ['Nhịp tăng', 'Từ đáy 2.900 lên đỉnh 3.250 = 350 USDT'],
        ['Nhịp điều chỉnh', 'Từ 3.250 xuống 2.980 = 270 USDT'],
        ['Tỷ lệ điều chỉnh', '270 ÷ 350 ≈ 77%'],
        ['Mức giảm tính theo %', '270 ÷ 3.250 ≈ 8,3%']
      ], result: 'Nhịp điều chỉnh sâu (77%, vượt 2/3), nhưng đáy 2.980 vẫn cao hơn 2.900 nên cấu trúc tăng chưa bị phá. Điều chỉnh sâu là dấu hiệu cần thận trọng hơn, không phải tín hiệu bán.' },

      { type: 'h', text: 'Phá vỡ cấu trúc: khi nào xu hướng kết thúc' },
      { type: 'p', text: 'Theo Lý thuyết Dow, xu hướng tăng vẫn còn hiệu lực cho đến khi có bằng chứng ngược lại: giá tạo một đỉnh thấp hơn rồi phá xuống dưới đáy gần nhất. Khóa học dùng bản đơn giản hơn, chỉ cần vế sau: nến đóng dưới đáy swing gần nhất. Ta gọi đó là <strong>phá vỡ cấu trúc (market structure break, viết tắt MSB)</strong>.' },
      { type: 'steps', items: [
        { title: 'Hụt đỉnh', text: 'Giá không vượt được đỉnh cũ, tạo một đỉnh thấp hơn (LH). Khi đỉnh này được xác nhận, nhãn đã là không rõ: không mở lệnh mua mới. Lệnh đang giữ vẫn chạy theo dừng lỗ, vì đáy chưa bị phá.' },
        { title: 'Phá vỡ', text: 'Một nến D1 đóng cửa dưới đáy cao hơn gần nhất (HL). Chỉ tính giá đóng cửa, không tính bóng nến chọc thủng rồi rút lên.' },
        { title: 'Chuyển trạng thái', text: 'Từ lúc này nhãn là "không rõ", dù trước đó có hụt đỉnh hay không. Không vội gọi là xu hướng giảm. Phải chờ đỉnh sau thấp hơn và đáy sau thấp hơn được xác nhận.' }
      ] },
      { type: 'p', text: 'Vì sao không đổi thẳng sang "giảm"? Từ tháng 3/2020 tới 26/09/2026, BTC và ETH mỗi coin có 36 lần nhãn tăng trên D1 bị phá. Mười ngày sau, giá thấp hơn giá đóng của nến phá chỉ trong 42% số lần với BTC và 47% với ETH. Phá cấu trúc cho bạn biết lý do mua đã hết. Nó không cho bạn lý do bán khống.' },
      { type: 'callout', tone: 'risk', title: 'Đừng giữ lệnh mua khi cấu trúc đã phá', text: 'Nếu bạn mua theo xu hướng tăng với lý do "đang tạo HH/HL", thì khi nến D1 đóng dưới HL gần nhất, lý do vào lệnh đã mất. Giữ lệnh vì hy vọng là cách một khoản lỗ nhỏ biến thành khoản lỗ lớn. Đặt dừng lỗ dưới HL ngay từ đầu để thị trường tự đóng lệnh khi bạn sai.' },
      { type: 'p', text: 'Có hai lỗi đối xứng cần tránh. Lỗi thứ nhất là thấy một nến đỏ lớn liền nói "hết tăng rồi", trong khi đáy chưa bị thủng. Lỗi thứ hai là thấy cấu trúc đã phá nhưng vẫn tự nhủ "chỉ là điều chỉnh". Quy tắc giá đóng cửa giúp bạn tránh cả hai.' },

      { type: 'h', text: 'Đường xu hướng chỉ là công cụ phụ' },
      { type: 'p', text: 'Đường xu hướng (trend line) là đường thẳng nối các đáy trong xu hướng tăng, hoặc nối các đỉnh trong xu hướng giảm. Giá có thể thủng đường này rồi đi ngang, trong khi các đáy vẫn cao dần. Vì vậy thủng đường xu hướng chỉ là cảnh báo: ghi vào sổ, giữ nguyên nhãn và dừng lỗ. Nhãn chỉ đổi khi có nến đóng qua đáy swing gần nhất.' },
      { type: 'more', title: 'Cách vẽ đường xu hướng không ép', blocks: [
      { type: 'p', text: 'Theo ChartSchool: cần 2 điểm để vẽ, điểm thứ 3 mới xác nhận đường đó có giá trị.' },
      { type: 'list', items: [
        'Xu hướng tăng: nối các đáy, đáy sau phải cao hơn đáy trước. Xu hướng giảm: nối các đỉnh, đỉnh sau thấp hơn đỉnh trước.',
        'Đường càng dốc thì càng dễ bị phá và càng ít giá trị.',
        'Hai điểm neo cách nhau ít nhất 10 nến (quy ước của khóa). Gần hơn thì đường chỉ mô tả một nhịp ngắn.',
        'Nối bóng nến với bóng nến ở mọi điểm, không đổi sang thân nến để đường vừa hơn.'
      ] },
      { type: 'callout', tone: 'warn', title: 'Dấu hiệu bạn đang ép đường', text: 'Bạn phải xoay đường nhiều lần để né các nến cắt qua; bạn vẽ lại đường mỗi khi giá phá; bạn có 3 đường xu hướng khác nhau cho cùng một đoạn giá. Khi đó hãy xóa hết và quay về cấu trúc đỉnh đáy.' }
      ] },

      { type: 'h', text: 'Dùng cấu trúc như bộ lọc giao dịch' },
      { type: 'p', text: 'Mục đích thực dụng của bài này là một bộ lọc: bạn chỉ tìm lệnh cùng chiều với cấu trúc khung lớn. Khi D1 tăng, bạn chỉ tìm lệnh mua ở nhịp điều chỉnh. Khi D1 giảm, người giao dịch Spot đứng ngoài; lệnh bán khống trên Futures chỉ tập trên Demo Trading, sau khi học phần futures. Khi D1 không rõ, đứng ngoài. Bạn có thể luyện gắn nhãn trên nến thật ở <a href="/luyen-tap/cau-truc">trang luyện cấu trúc</a>.' },
      { type: 'scenario', title: 'Nến đỏ lớn trong xu hướng tăng', setup: 'BTC đang có nhãn tăng trên D1, đáy swing gần nhất 76.000 (giả định). Một nến D1 giảm từ 82.000 xuống 78.500, mạng xã hội tràn ngập tin "sập".', bad: 'Huy hoảng, bán hết Spot ở 78.500, rồi mở lệnh bán khống đòn bẩy cao vì "xu hướng đã đảo". Hai ngày sau giá hồi về 81.000. Huy đóng lệnh bán với khoản lỗ và mua lại Spot ở giá cao hơn.', good: 'Thảo kiểm tra quy tắc: giá đóng 78.500 vẫn trên đáy 76.000, cấu trúc chưa phá. Thảo giữ lệnh với dừng lỗ đã đặt dưới 76.000, ghi nhật ký, và chỉ đổi nhãn khi có nến D1 đóng dưới 76.000. Nếu điều đó xảy ra, Thảo thoát và đứng ngoài.' },
      { type: 'checklist', key: 25, title: 'Kiểm tra xu hướng mỗi sáng sau 07:00', doneText: 'Xong. Nhãn này dùng tới khi nến D1 tiếp theo đóng.', waitText: 'Làm đủ các dòng rồi mới mở khung nhỏ hơn.', items: [
        'Đánh dấu các đỉnh đáy D1 theo quy tắc 2 nến mỗi bên',
        'So 2 đỉnh gần nhất với nhau và 2 đáy gần nhất với nhau',
        'Ghi nhãn: tăng, giảm hoặc không rõ',
        'Ghi mức làm nhãn sai: đáy gần nhất nếu tăng, đỉnh gần nhất nếu giảm',
        'Chỉ tìm lệnh cùng chiều nhãn D1'
      ] }
    ],
    keyPoints: [
      'Chỉ có ba nhãn: tăng, giảm, không rõ. Không rõ chiếm gần một nửa thời gian và nghĩa là đứng ngoài.',
      'Đánh dấu đỉnh đáy bằng quy tắc cố định (2 nến mỗi bên) để không tự chọn điểm theo cảm xúc.',
      'Nhãn tăng: đỉnh sau cao hơn, đáy sau cao hơn (lấy 2 đỉnh và 2 đáy gần nhất), chưa có nến đóng dưới đáy gần nhất. Nhãn giảm thì ngược lại.',
      'Mức làm nhãn sai là đáy gần nhất (nhãn tăng) hoặc đỉnh gần nhất (nhãn giảm), tính theo giá đóng, không tính bóng nến.',
      'Phá cấu trúc nghĩa là lý do mua đã hết, chưa phải tín hiệu bán khống. Thủng đường xu hướng chỉ là cảnh báo.'
    ],
    practice: [
      'Mở BTCUSDT Perpetual D1 trên Binance, đánh dấu mọi đỉnh đáy swing trong 60 nến từ 29/07 đến 26/09/2026. Đáp số có 16 điểm. Đỉnh: 31/07 65.391, 09/08 65.483, 21/08 79.556, 25/08 81.271, 28/08 81.500, 03/09 82.283, 11/09 79.860, 14/09 79.571, 21/09 87.385. Đáy: 01/08 62.229, 14/08 62.484, 28/08 76.853, 02/09 76.152, 11/09 76.000, 15/09 74.909, 24/09 82.832. Nhãn cuối kỳ: tăng, mức làm nhãn sai 82.832.',
      'Tìm nến D1 phá cấu trúc tăng của BTC trong tháng 6/2026. Đáp số: 24/06 đóng 61.051, dưới đáy 62.232; mười nến sau giá đóng 63.115, cao hơn lúc phá.'
    ],
    quiz: [
      { q: 'Trên D1, các đáy swing lần lượt là 70.000, 73.000, 74.000; các đỉnh là 78.000, 80.000, 79.000. Giá đóng hiện tại 76.500 (giả định). Nhãn theo quy tắc của khóa là gì?', options: ['Tăng, vì đáy sau cao hơn và giá đang trên 74.000', 'Giảm, vì đỉnh 79.000 thấp hơn đỉnh 80.000', 'Không rõ, vì đáy cao hơn nhưng đỉnh lại thấp hơn', 'Tăng, vì đỉnh 80.000 từng cao hơn đỉnh 78.000'], answer: 2, explain: 'Hai đáy gần nhất 73.000 → 74.000: cao hơn. Hai đỉnh gần nhất 80.000 → 79.000: thấp hơn. Một bên tăng, một bên giảm nên nhãn là không rõ. Nhãn tăng cần cả đỉnh lẫn đáy cao hơn; nhãn giảm cần cả hai thấp hơn; cặp đỉnh 78.000 → 80.000 đã cũ, không còn được xét.' },
      { q: 'Xu hướng tăng có HL gần nhất 2.900. Một nến D1 chọc xuống 2.850 nhưng đóng cửa ở 2.940. Theo quy tắc khóa học, cấu trúc tăng thế nào?', options: ['Vẫn còn, vì giá đóng 2.940 nằm trên 2.900', 'Đã phá, vì bóng nến đã xuống 2.850, dưới HL 2.900', 'Đã chuyển thành xu hướng giảm sau một lần thủng HL', 'Không đánh giá được nếu không có RSI'], answer: 0, explain: 'Quy tắc dùng giá đóng cửa D1 để tránh bị bóng nến đánh lừa. Bóng xuống 2.850 không phá cấu trúc. Kể cả khi nến đóng dưới 2.900, nhãn cũng chỉ chuyển sang không rõ, chưa phải giảm. RSI không cần để đọc cấu trúc.' },
      { q: 'Bạn đang giữ lệnh mua BTC, nhãn D1 tăng, đáy swing gần nhất 76.000, dừng lỗ đặt dưới đó. Nến D1 vừa đóng ở 77.200, thủng đường xu hướng bạn vẽ (giả định). Bạn làm gì?', options: ['Đóng lệnh ngay, vì đường xu hướng đã bị phá', 'Đổi nhãn sang giảm và tìm lệnh bán khống', 'Vẽ lại đường cho vừa giá rồi mua thêm', 'Giữ lệnh và dừng lỗ cũ, ghi cảnh báo vào sổ'], answer: 3, explain: '77.200 vẫn trên đáy 76.000 nên cấu trúc chưa phá, lý do vào lệnh còn nguyên. Thủng đường xu hướng chỉ là cảnh báo. Đổi nhãn sang giảm là bỏ qua quy tắc; vẽ lại đường cho vừa giá rồi mua thêm là tự tạo lý do.' },
      { q: 'Nhịp tăng từ 2.900 lên 3.250, sau đó điều chỉnh về 3.040 (giả định). Nhịp điều chỉnh lấy lại khoảng bao nhiêu phần nhịp tăng?', options: ['7,2%', '60%', '40%', '6,5%'], answer: 1, explain: 'Nhịp tăng 3.250 − 2.900 = 350. Nhịp điều chỉnh 3.250 − 3.040 = 210. 210 ÷ 350 = 60%. 40% là phần chưa bị lấy lại (140 ÷ 350); 7,2% là chia cho giá đáy (210 ÷ 2.900); 6,5% là chia cho giá đỉnh (210 ÷ 3.250). Mẫu số đúng là độ dài nhịp tăng.' }
    ],
    sources: [
      { title: 'Dow Theory', url: 'https://chartschool.stockcharts.com/table-of-contents/market-analysis/dow-theory', note: 'StockCharts ChartSchool, tiếng Anh' },
      { title: 'Trend Lines', url: 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/trend-lines', note: 'StockCharts ChartSchool, tiếng Anh' }
    ],
    updated: '2026-12'
  },

  'c2-b3': {
    duration: 9,
    level: 'Cơ bản',
    summary: 'Đánh dấu hỗ trợ và kháng cự như vùng giá trên khung lớn, hiểu đổi vai trò và phá vỡ giả, tránh vẽ quá nhiều đường.',
    goals: [
      'Vẽ vùng hỗ trợ và kháng cự từ các đỉnh đáy swing, dày không quá 1 ATR',
      'Nhận biết đổi vai trò: kháng cự bị phá thành hỗ trợ',
      'Phân biệt phá vỡ hợp lệ và phá vỡ giả bằng một quy tắc duy nhất',
      'Giới hạn số vùng trên biểu đồ để không bị rối'
    ],
    blocks: [
      { type: 'h', text: 'Hỗ trợ, kháng cự là vùng, không phải đường' },
      { type: 'p', text: '<strong>Hỗ trợ (support)</strong> là vùng giá mà lực mua đủ mạnh để chặn đà giảm. <strong>Kháng cự (resistance)</strong> là vùng mà lực bán đủ mạnh để chặn đà tăng. Chúng hình thành vì con người nhớ giá: người lỡ mua ở đỉnh cũ muốn bán hòa vốn khi giá quay lại; người lỡ cơ hội ở đáy cũ muốn mua khi giá về lại đó.' },
      { type: 'figure', name: 'support-resistance', caption: 'Vùng hỗ trợ và kháng cự: giá chạm nhiều lần nhưng không dừng đúng một mức.' },
      { type: 'p', text: 'Giá hiếm khi dừng đúng một con số. Lần một đảo chiều ở 84.600, lần hai ở 84.900, lần ba bóng nến chạm 85.200. Nếu bạn vẽ một đường ở 85.000, bạn sẽ thấy nó "bị phá" liên tục. Vì vậy ta vẽ một vùng (zone), có cạnh trên và cạnh dưới.' },
      { type: 'callout', tone: 'note', title: 'Ba thước đo dùng từ đây tới cuối khóa', text: '<strong>ATR(14)</strong>: biên độ trung bình của một nến, lấy theo 14 nến gần nhất, có sẵn trên mọi biểu đồ. Ngày 26/09/2026, ATR(14) của BTC khoảng 2.369 USDT trên D1 (2,8% giá) và 775 USDT trên H4 (0,9%). <strong>R</strong>: số tiền bạn mất nếu dừng lỗ bị chạm. Vốn 1.000 USDT, rủi ro 1% thì 1R = 10 USDT. <strong>R:R</strong>: quãng đường tới mục tiêu chia cho khoảng dừng lỗ. Dừng lỗ cách 100, mục tiêu cách 200 thì R:R là 1:2, tức lãi 2R nếu đạt.' },
      { type: 'calc', title: 'Xác định vùng kháng cự từ 3 lần chạm (giá giả định, D1)', rows: [
        ['Lần chạm 1', 'Giá cao nhất 84.600, đóng 84.300'],
        ['Lần chạm 2', 'Giá cao nhất 84.900, đóng 84.400'],
        ['Lần chạm 3', 'Giá cao nhất 85.200, đóng 84.500'],
        ['Cạnh dưới vùng', 'Giá đóng thấp nhất trong các lần chạm: 84.300'],
        ['Cạnh trên vùng', 'Giá cao nhất của các lần chạm: 85.200'],
        ['Độ dày vùng', '85.200 − 84.300 = 900 USDT'],
        ['So với ATR(14) D1, giả định 2.300', '900 ÷ 2.300 ≈ 0,39 ATR (không quá 1: đạt)']
      ], result: 'Vùng kháng cự 84.300–85.200. Mọi giá trong vùng này đều là "đang ở kháng cự".' },
      { type: 'callout', tone: 'tip', title: 'Khi vùng dày hơn 1 ATR', text: 'Giữ nguyên cạnh ngoài (bóng nến xa nhất), kéo cạnh trong lại cho đủ 1 ATR(14) của khung đó. Nếu sau khi kéo mà trong vùng chỉ còn một đỉnh hoặc một đáy swing, bạn đang gộp hai vùng khác nhau: bỏ và vẽ lại.' },

      { type: 'h', text: 'Cách đánh dấu vùng trên khung lớn' },
      { type: 'steps', items: [
        { title: 'Bắt đầu từ W1 và D1', text: 'Vùng trên khung lớn chứa nhiều giao dịch hơn và được nhiều người nhìn thấy hơn. Vùng chỉ thấy trên M15 thường yếu.' },
        { title: 'Tìm các swing cùng loại', text: 'Đánh dấu đỉnh và đáy theo quy tắc ở bài [[c2-b2]]. Kháng cự ghép từ các đỉnh, hỗ trợ ghép từ các đáy. Không trộn đỉnh với đáy.' },
        { title: 'Đòi ít nhất 2 swing, cách nhau từ 5 nến', text: 'Hai đỉnh sát nhau 2–3 nến chỉ là một lần phản ứng. Cách nhau từ 5 nến trở lên mới tính là giá đã quay lại và bị chặn lần nữa.' },
        { title: 'Vẽ hai cạnh', text: 'Cạnh ngoài là bóng nến xa nhất. Cạnh trong là giá đóng cửa: thấp nhất trong các lần chạm kháng cự, cao nhất trong các lần chạm hỗ trợ. Dày không quá 1 ATR(14).' },
        { title: 'Giới hạn số vùng', text: 'Giữ tối đa 2 vùng phía trên giá và 2 vùng phía dưới giá hiện tại trên D1. Chuyển sang H4 chỉ để tinh chỉnh, không thêm vùng mới tùy ý.' }
      ] },
      { type: 'example', title: 'Hai vùng D1 của BTC ngày 26/09/2026 (BTCUSDT Perpetual)', text: 'Đáy swing 28/08, 02/09, 11/09 và 15/09 nằm trong khoảng 74.909–76.853. Cạnh ngoài là 74.909. Giá đóng cao nhất của bốn nến đó là 77.806, làm vùng dày 2.897, quá 1 ATR (2.369), nên cạnh trong kéo về 77.279. Vùng hỗ trợ: 74.909–77.279. Làm tương tự với ba đỉnh 25/08, 28/08, 03/09: vùng 79.914–82.283, đã bị phá lên nên giờ là hỗ trợ ứng viên. Phía trên giá chỉ có đỉnh 87.385 mới chạm một lần, chưa đủ thành vùng.' },
      { type: 'p', text: '<strong>Số tròn</strong> như 80.000, 90.000, 100.000 USDT với BTC hay 3.000 USDT với ETH thường thu hút lệnh chờ và tin tức, nên hay trùng với vùng phản ứng. Nhưng số tròn không tự động là hỗ trợ. Hãy coi nó là yếu tố cộng thêm khi đã có phản ứng giá thật ở gần đó, không phải lý do độc lập.' },
      { type: 'callout', tone: 'warn', title: 'Lỗi vẽ quá nhiều đường', text: 'Khi biểu đồ có 15 đường, giá lúc nào cũng "đang ở hỗ trợ" hoặc "đang ở kháng cự". Bạn sẽ luôn tìm được lý do để mua và lý do để bán. Đó là dấu hiệu công cụ đang phục vụ cảm xúc chứ không phải kế hoạch. Xóa mọi vùng không có đủ 2 swing cùng loại trên D1.' },

      { type: 'h', text: 'Đổi vai trò: kháng cự thành hỗ trợ' },
      { type: 'p', text: 'Khi giá phá lên qua kháng cự và đứng được, vùng đó có thể trở thành hỗ trợ. Ngược lại, hỗ trợ bị phá xuống có thể trở thành kháng cự. Hiện tượng này gọi là <strong>đổi vai trò (role reversal)</strong>. Lý do: người bán ở vùng cũ đã bị hấp thụ, còn người lỡ mua lúc phá vỡ sẽ muốn mua khi giá quay lại.' },
      { type: 'figure', name: 'breakout-retest', caption: 'Giá phá kháng cự, quay lại kiểm tra (retest), kháng cự cũ thành hỗ trợ mới.' },
      { type: 'example', title: 'Hỗ trợ bị phá thành kháng cự (giá giả định)', text: 'ETH có vùng hỗ trợ 2.950–3.000 trên D1, giá đã bật lên từ đây 3 lần. Rồi một nến D1 đóng ở 2.880, dưới vùng. Năm ngày sau giá hồi lên 2.990 nhưng không đóng được trên 3.000, để lại bóng trên dài và quay đầu. Vùng 2.950–3.000 giờ đóng vai kháng cự. Người đã mua ở hỗ trợ và đang lỗ có xu hướng bán hòa vốn khi giá quay lại, tạo áp lực bán tại đúng vùng cũ. Với người chỉ giao dịch Spot, đây là tín hiệu không mua lại trong vùng này cho đến khi giá đóng D1 trở lại trên 3.000.' },
      { type: 'p', text: 'Nhịp giá quay lại chạm vùng vừa phá gọi là <strong>kiểm tra lại (retest)</strong>. Retest cho bạn điểm vào gần vùng hơn, nên dừng lỗ ngắn hơn. Nhược điểm: không phải lúc nào giá cũng quay lại, bạn có thể lỡ nhịp tăng. Chấp nhận lỡ cơ hội rẻ hơn nhiều so với mua đuổi.' },
      { type: 'calc', title: 'Mua ngay khi phá vỡ hay chờ retest? (tài khoản giả định 1.000 USDT, rủi ro 1%)', rows: [
        ['Số tiền rủi ro (1R)', '1.000 × 1% = 10 USDT'],
        ['Dừng lỗ chung', 'Dưới cạnh dưới vùng 84.300, đệm 0,3 × ATR H4 800 = 240 → 84.060'],
        ['Cách A: mua khi nến đóng trên vùng', 'Vào 85.800, khoảng dừng lỗ 1.740'],
        ['Khối lượng A', '10 ÷ 1.740 ≈ 0,00575 BTC (giá trị ≈ 493 USDT)'],
        ['Cách B: chờ retest cạnh trên vùng', 'Vào 85.300, khoảng dừng lỗ 1.240'],
        ['Khối lượng B', '10 ÷ 1.240 ≈ 0,00806 BTC (giá trị ≈ 688 USDT)'],
        ['Kháng cự kế tiếp 88.000', 'A: 2.200 ÷ 1.740 ≈ 1,26R (≈ 12,6 USDT). B: 2.700 ÷ 1.240 ≈ 2,18R (≈ 21,8 USDT)']
      ], result: 'Cùng rủi ro 10 USDT, nhưng cách A chỉ có 1,26R tới vật cản nên không vào. Cách B đạt mức tối thiểu 2R của khóa. Đổi lại, có những lần giá không quay lại và bạn không có lệnh. Bảng chưa tính phí; bài [[c6-b1]] sẽ thêm phí vào công thức.' },
      { type: 'tool', name: 'position-size', note: 'Đặt phí bằng 0 rồi nhập hai cách A và B để khớp bảng. Sau đó thử phí 0,1% (Spot) để thấy khối lượng nhỏ đi.' },

      { type: 'h', text: 'Phá vỡ hợp lệ và phá vỡ giả' },
      { type: 'p', text: '<strong>Phá vỡ giả (false breakout)</strong> là khi giá vượt khỏi vùng rồi nhanh chóng quay lại bên trong. Quanh các vùng dễ thấy có nhiều lệnh dừng lỗ và lệnh chờ. Giá chọc qua, kích hoạt các lệnh đó, rồi có thể quay đầu.' },
      { type: 'figure', name: 'false-breakout', caption: 'Phá vỡ giả: giá vượt vùng kháng cự, không giữ được và quay đầu vào trong.' },
      { type: 'steps', items: [
        { title: 'Nến H4 đóng ngoài vùng', text: 'Chỉ tính giá đóng cửa H4. Bóng nến vượt vùng, hoặc chỉ có nến H1 đóng ngoài, đều chưa phải phá vỡ.' },
        { title: 'Có xác nhận', text: 'Volume của nến đó từ 1,5 lần trung bình 20 nến liền trước (cách tính ở bài [[c2-b4]]). Nếu thiếu volume, nến H4 kế tiếp cũng phải đóng ngoài vùng.' },
        { title: 'Theo dõi 3 nến tiếp theo', text: 'Trong 3 nến H4 sau đó, có nến nào đóng lại vào vùng thì gọi là phá vỡ giả. Chưa vào thì bỏ, đã vào thì lý do vào lệnh đã mất.' }
      ] },
      { type: 'p', text: 'Phá vỡ hợp lệ vẫn thất bại thường xuyên. Đo trên nến H4 của BTC và ETH từ 2020 tới 26/09/2026, có 283 lần giá đóng vượt một vùng kháng cự ghép từ 2 đỉnh swing trở lên. 116 lần (41%) đóng lại vào vùng trong 3 nến. Đó là lý do khóa học chờ retest và luôn có dừng lỗ, thay vì mua ngay khi thấy phá vỡ.' },
      { type: 'callout', tone: 'risk', title: 'Dừng lỗ đặt ngay ở mép vùng dễ bị quét', text: 'Nếu bạn mua ở hỗ trợ và đặt dừng lỗ đúng cạnh dưới vùng, rất nhiều người khác cũng đặt ở đó. Một cú chọc bóng là đủ quét tất cả. Hãy đặt dừng lỗ dưới vùng một khoảng đệm 0,3 × ATR(14) H4 (cho phép 0,2–0,5), và tính khối lượng theo khoảng cách đó để số tiền rủi ro không đổi.' },
      { type: 'scenario', title: 'BTC vượt 85.200 lúc 2 giờ sáng', setup: 'Vùng kháng cự 84.300–85.200 (giả định). Một nến H1 chọc lên 85.700, mạng xã hội hô "phá đỉnh".', bad: 'Ngân mua đuổi ở 85.650 bằng lệnh thị trường, không đặt dừng lỗ. Nến H4 đóng lại ở 84.800, bên trong vùng. Ngân chờ "về bờ", đến khi giá xuống 82.000 thì cắt lỗ trong hoảng loạn.', good: 'Khoa chờ nến H4 đóng. Nến đóng 84.800, bên trong vùng, nên chưa có phá vỡ nào và Khoa không làm gì. Kế hoạch của Khoa: chỉ mua khi nến H4 đóng trên 85.200 có xác nhận và giá quay lại kiểm tra cạnh trên vùng, dừng lỗ 84.060.' }
    ],
    keyPoints: [
      'Hỗ trợ và kháng cự là vùng giá; vẽ cạnh trong theo giá đóng, cạnh ngoài theo bóng nến.',
      'Một vùng cần từ 2 swing cùng loại, cách nhau từ 5 nến, dày không quá 1 ATR(14) của khung đó. Giữ tối đa 2 vùng mỗi phía.',
      'Kháng cự bị phá có thể thành hỗ trợ (đổi vai trò); retest cho dừng lỗ ngắn hơn nhưng có thể lỡ nhịp.',
      'Phá vỡ hợp lệ: nến H4 đóng ngoài vùng với volume từ 1,5 lần trung bình, hoặc hai nến H4 liên tiếp đóng ngoài. Đóng lại vào vùng trong 3 nến sau là phá vỡ giả.',
      'Dừng lỗ nằm ngoài vùng một khoảng đệm 0,2–0,5 ATR(14) H4, không đặt đúng mép vùng.'
    ],
    practice: [
      'Vẽ hai vùng của ví dụ 26/09/2026 lên BTCUSDT Perpetual D1. Đáp số: 74.909–77.279 và 79.914–82.283, lệch dưới 100 USDT là đạt. Rồi vẽ vùng gần nhất phía dưới và phía trên giá hôm nay theo cùng quy tắc.',
      'Trên H4, tìm 10 lần liên tiếp giá đóng vượt một vùng, không bỏ lần nào. Với mỗi lần ghi volume tương đối và có đóng lại vào vùng trong 3 nến không. Xong khi bạn có hai tỷ lệ phá vỡ giả: nhóm volume từ 1,5 lần và nhóm dưới 1,5 lần.'
    ],
    quiz: [
      { q: 'Ba lần giá chạm kháng cự có giá cao nhất 3.080, 3.110, 3.120 và giá đóng 3.040, 3.060, 3.050 (giả định). Theo cách vẽ của bài, vùng kháng cự là?', options: ['3.080–3.120', '3.110 chính xác', '3.060–3.080', '3.040–3.120'], answer: 3, explain: 'Cạnh dưới theo giá đóng thấp nhất (3.040), cạnh trên theo giá cao nhất (3.120). 3.080–3.120 chỉ dùng bóng nến; 3.110 là một đường chứ không phải vùng; 3.060–3.080 bỏ sót phần lớn phản ứng giá.' },
      { q: 'Tài khoản 1.000 USDT, rủi ro 1%. Bạn mua BTC ở 85.500, dừng lỗ 84.500 (giả định). Khối lượng đúng là?', options: ['0,1 BTC', '0,01 BTC', '0,0117 BTC', '0,001 BTC'], answer: 1, explain: 'Rủi ro 1.000 × 1% = 10 USDT. Khoảng cách 85.500 − 84.500 = 1.000. Khối lượng 10 ÷ 1.000 = 0,01 BTC. 0,1 BTC gấp 10 lần mức rủi ro; 0,001 BTC chỉ rủi ro 1 USDT; 0,0117 là 1.000 ÷ 85.500, tức dồn cả vốn vào lệnh và rủi ro 11,7 USDT.' },
      { q: 'Một nến H1 đóng trên kháng cự, nhưng nến H4 chứa nó đóng lại trong vùng. Theo quy tắc của bài, đây là gì?', options: ['Đã phá vỡ, vì nến H1 đóng trên kháng cự', 'Phá vỡ giả, nên vào lệnh bán khống ngay', 'Chưa phá vỡ, vì nến H4 đóng trong vùng', 'Kháng cự đã đổi vai trò thành hỗ trợ mới'], answer: 2, explain: 'Quy tắc chỉ tính giá đóng cửa H4. H4 đóng trong vùng nên chưa có phá vỡ, và không có gì để làm. Đổi vai trò chỉ xét sau khi có phá vỡ hợp lệ. Cú chọc hụt cũng không phải tín hiệu bán khống.' },
      { q: 'Bạn mua ETH ở 3.010, dựa vào vùng hỗ trợ 2.950–3.000. ATR(14) H4 là 40 (giả định). Dừng lỗ nào đúng quy tắc của bài?', options: ['2.935, dưới mép vùng 15 USDT', '2.950, đúng mép dưới của vùng', '2.975, giữa vùng để lỗ ít hơn', '2.870, dưới mép vùng 80 USDT'], answer: 0, explain: 'Đệm 0,2–0,5 × 40 = 8–20 USDT, nên dừng lỗ hợp lệ nằm trong 2.930–2.942. 2.950 là chỗ nhiều lệnh khác cũng đặt, một bóng nến là đủ quét. 2.975 nằm trong vùng: giá chạm đó mà hỗ trợ vẫn chưa hỏng. 2.870 cách mép 2 ATR, xa mà không có lý do.' }
    ],
    sources: [
      { title: 'Support & Resistance', url: 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/support-and-resistance', note: 'StockCharts ChartSchool, tiếng Anh' },
      { title: 'Symmetrical Triangle (phá vỡ tính theo giá đóng cửa)', url: 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/chart-patterns/symmetrical-triangle', note: 'StockCharts ChartSchool, tiếng Anh' },
      { title: 'Average True Range (ATR) and Average True Range Percent (ATRP)', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/average-true-range-atr-and-average-true-range-percent-atrp', note: 'StockCharts ChartSchool, tiếng Anh (Wilder, 1978)' }
    ],
    updated: '2026-12'
  },

  'c2-b4': {
    duration: 5,
    level: 'Trung cấp',
    summary: 'Dùng khối lượng tương đối để xác nhận hoặc nghi ngờ một cú phá vỡ, và biết giới hạn của con số volume trên màn hình.',
    goals: [
      'Đánh giá một nhịp tăng hay phá vỡ có được volume ủng hộ không bằng quy tắc cụ thể',
      'Tính volume tương đối từ đúng 20 nến liền trước nến phá vỡ',
      'Biết làm gì khi giá đã đóng ngoài vùng mà volume không đủ',
      'Phân biệt volume một sàn và volume tổng hợp'
    ],
    blocks: [
      { type: 'h', text: 'Volume cho biết gì' },
      { type: 'p', text: 'Khối lượng giao dịch (volume) là tổng số tài sản được khớp trong mỗi cây nến, ví dụ số BTC khớp trong một nến H4. Trên biểu đồ nó thường là các cột ở dưới cùng, cột xanh cho nến tăng, cột đỏ cho nến giảm. Mỗi giao dịch có một người mua và một người bán, nên volume không cho biết "phe mua nhiều hơn". Nó cho biết <strong>mức độ tham gia</strong>: bao nhiêu tiền sẵn sàng giao dịch ở mức giá đó.' },
      { type: 'p', text: 'Lý thuyết Dow nêu nguyên tắc: trong xu hướng tăng lành mạnh, volume nên lớn hơn ở các nhịp tăng và nhỏ đi ở các nhịp điều chỉnh. Ý tưởng đơn giản: chuyển động có nhiều người tham gia đáng tin hơn chuyển động chỉ có vài lệnh đẩy.' },
      { type: 'table', head: ['Giá', 'Volume', 'Cách đọc thận trọng'], rows: [
        ['Tăng', 'Tăng', 'Nhịp tăng được xác nhận, nhiều người tham gia'],
        ['Tăng', 'Giảm dần', 'Đà tăng có thể đang yếu đi, chưa phải tín hiệu bán'],
        ['Giảm', 'Tăng mạnh', 'Áp lực bán thật; hoặc bán tháo cuối nhịp nếu kèm bóng dưới dài tại hỗ trợ'],
        ['Giảm', 'Thấp', 'Nhịp điều chỉnh yên ắng, phù hợp với xu hướng tăng còn nguyên']
      ] },
      { type: 'example', title: 'Nến bán tháo tại hỗ trợ (giá giả định)', text: 'BTC giảm 5 nến D1 liên tiếp từ 86.000 về vùng hỗ trợ 76.000–77.000. Nến thứ 6 chọc xuống 74.800 với volume gấp 3 lần trung bình 20 nến, nhưng đóng cửa ở 76.900, để lại bóng dưới dài. Volume rất lớn cộng bóng dưới dài tại hỗ trợ gợi ý nhiều người đã bán hoảng loạn và có người mua hấp thụ. Đây chỉ là cảnh báo nhịp giảm có thể đang cạn, chưa phải tín hiệu mua. Nhãn D1 (bài [[c2-b2]]) chưa chuyển sang tăng thì bạn vẫn đứng ngoài.' },
      { type: 'callout', tone: 'warn', title: 'Volume không có hướng', text: 'Một cột volume đỏ lớn không có nghĩa "cá mập đang bán". Nó chỉ có nghĩa nhiều giao dịch khớp trong một nến giảm. Luôn đọc volume cùng với vị trí giá (vùng hỗ trợ, kháng cự) và cấu trúc xu hướng.' },

      { type: 'h', text: 'Breakout có volume: quy tắc cụ thể' },
      { type: 'p', text: 'Ở bài [[c2-b3]] bạn đã biết phá vỡ tính theo giá đóng cửa H4. Volume là phần xác nhận. Muốn vượt kháng cự, cần đủ người mua để khớp hết lượng bán chờ ở đó, nên volume nến phá vỡ thường cao hơn hẳn mức bình thường.' },
      { type: 'figure', name: 'volume-breakout', caption: 'Breakout có volume lớn vượt trung bình so với breakout volume yếu.' },
      { type: 'formula', title: 'Tỷ lệ volume tương đối', expr: 'Volume tương đối = Volume nến hiện tại ÷ Trung bình volume 20 nến trước', vars: [['Volume nến hiện tại', 'Volume của nến phá vỡ, chỉ tính khi nến đã đóng'], ['Trung bình 20 nến trước', 'Đọc đường MA 20 của volume tại nến <strong>liền trước</strong> nến phá vỡ. Tại chính nến phá vỡ, đường này đã gồm cả volume của nó nên làm tỷ lệ nhỏ đi']], note: 'Quy tắc khóa học: phá vỡ được volume xác nhận khi volume tương đối từ 1,5 lần trở lên. Đây là ngưỡng quy ước, không phải hằng số thị trường.' },
      { type: 'calc', title: 'Đánh giá hai lần phá vỡ trên H4 (số liệu giả định)', rows: [
        ['Trung bình volume 20 nến H4', '1.500 BTC'],
        ['Phá vỡ A: volume nến đóng trên vùng', '3.300 BTC'],
        ['Volume tương đối A', '3.300 ÷ 1.500 = 2,2 lần (≥ 1,5: đạt)'],
        ['Phá vỡ B: volume nến đóng trên vùng', '1.650 BTC'],
        ['Volume tương đối B', '1.650 ÷ 1.500 = 1,1 lần (< 1,5: không đạt)']
      ], result: 'Phá vỡ A có volume ủng hộ. Phá vỡ B chưa được xác nhận: chờ nến H4 kế tiếp. Nến đó cũng đóng ngoài vùng thì phá vỡ hợp lệ, đóng lại vào vùng thì bỏ.' },
      { type: 'table', head: ['283 lần phá lên vùng kháng cự H4, BTC và ETH, 2020 – 26/09/2026', 'Số lần', 'Đóng lại vào vùng trong 3 nến'], rows: [
        ['Volume từ 1,5 lần trung bình', '183', '30%'],
        ['Volume dưới 1,5 lần', '100', '61%'],
        ['Volume dưới 1,5 lần, nhưng nến kế tiếp cũng đóng ngoài', '68', '47%']
      ] },
      { type: 'p', text: 'Đọc bảng này cho đúng: volume giúp loại bớt phá vỡ giả, nhưng 10 lần đủ volume vẫn có khoảng 3 lần giả, và cách xác nhận bằng nến thứ hai yếu hơn hẳn. Cũng trong mẫu này, sau 6 nến H4 giá cao hơn giá đóng của nến phá vỡ chỉ khoảng 53% số lần. Phá vỡ có volume là một điều kiện, chưa phải lợi thế.' },
      { type: 'callout', tone: 'risk', title: 'Volume cao không bảo đảm giá tiếp tục', text: 'Volume đột biến cũng xuất hiện ở đỉnh, khi người đến sau mua đuổi và người vào sớm chốt lời. Ví dụ thật: nến H4 mở lúc 07:00 ngày 25/08/2026, BTC đóng 80.458, vượt vùng có cạnh trên 79.975 với volume 2,15 lần trung bình. Ngay nến sau, giá đóng 79.662, trở lại trong vùng. Lệnh vẫn cần dừng lỗ và khối lượng tính theo rủi ro.' },

      { type: 'more', title: 'Volume profile: POC và value area', blocks: [
      { type: 'p', text: 'Volume thông thường đo theo <em>thời gian</em> (mỗi nến bao nhiêu). <strong>Volume profile</strong> đo theo <em>giá</em>: trong một khoảng thời gian, mỗi mức giá đã khớp bao nhiêu. Kết quả là biểu đồ cột nằm ngang bên cạnh giá. StockCharts gọi công cụ tương tự là Volume-by-Price.' },
      { type: 'list', items: [
        '<strong>POC (Point of Control)</strong>: mức giá có volume khớp lớn nhất trong khoảng thời gian đang xét. Đây là nơi thị trường "đồng ý" về giá nhiều nhất.',
        '<strong>Value area</strong>: vùng giá chứa một tỷ lệ phần trăm nhất định của tổng volume, thường đặt mặc định là 70%. Cạnh trên gọi là VAH, cạnh dưới là VAL.',
        '<strong>Vùng volume thấp</strong>: giá thường đi qua nhanh vì ít người giao dịch ở đó trước kia.'
      ] },
      { type: 'example', title: 'Đọc volume profile đơn giản (giả định)', text: 'Trong 30 ngày, BTC dao động 76.000–86.000. POC nằm ở 80.500, value area 78.000–83.000. Giá hiện tại 84.500, trên VAH. Nếu giá điều chỉnh, vùng 83.000 (VAH) và 80.500 (POC) là hai nơi đáng theo dõi phản ứng. Bạn kết hợp với vùng hỗ trợ đã vẽ ở bài [[c2-b3]]; nơi hai công cụ trùng nhau là vùng đáng tin hơn.' },
      { type: 'callout', tone: 'note', title: 'Giới hạn của volume profile', text: 'Kết quả phụ thuộc vào khoảng thời gian bạn chọn: đổi từ 30 ngày sang 90 ngày, POC có thể dời hẳn. Bản Volume-by-Price của StockCharts chỉ dựa trên giá đóng cửa, nên các mức chỉ có bóng nến sẽ không hiện ra. Hãy chọn một khoảng thời gian cố định và ghi lại, thay vì đổi khoảng cho đến khi thấy điều mình muốn. Khóa học không dùng volume profile trong quy tắc vào lệnh.' }
      ] },

      { type: 'h', text: 'Volume của sàn nào?' },
      { type: 'p', text: 'Chứng khoán có một sàn trung tâm. Crypto thì khác: cùng cặp BTC/USDT giao dịch trên hàng chục sàn, Spot và Futures tách riêng. Volume bạn thấy trên biểu đồ Binance Spot chỉ là volume của Binance Spot. Một nhịp tăng có thể đến từ Futures trong khi Spot rất yên. Vì vậy khi so sánh, hãy so trên cùng một sàn, cùng một thị trường, và biết rằng các trang tổng hợp có thể cộng dồn volume từ nhiều nguồn với chất lượng khác nhau.' },
      { type: 'p', text: 'Quy tắc 1,5 lần chỉ có nghĩa khi volume là thật. Như bài [[c1-b3]] đã nói, trên các sàn không được quản lý, nghiên cứu của Cong và cộng sự (Management Science, 2023) ước tính khối lượng giả trung bình vượt 70% volume báo cáo. Vì vậy chỉ áp quy tắc này cho cặp có thanh khoản lớn trên sàn lớn, và kiểm tra thêm spread cùng độ sâu sổ lệnh.' },

      { type: 'h', text: 'Đưa volume vào quy trình' },
      { type: 'scenario', title: 'Phá vỡ lúc cuối tuần', setup: 'ETH phá kháng cự 3.100 (giả định) vào tối Chủ nhật. Nến H4 đóng ở 3.140, nhưng volume chỉ 0,9 lần trung bình 20 nến.', bad: 'Phúc thấy giá xanh, dồn cả 1.000 USDT mua Spot ở 3.140 vì sợ lỡ, không đặt dừng lỗ. Sáng thứ Hai giá rơi về 3.050, Phúc bán. Giá chỉ giảm 2,9% nhưng Phúc mất khoảng 29 USDT, gần gấp 3 mức 1% vốn mà Phúc tự đặt ra.', good: 'Hiền ghi: giá đóng trên vùng (đạt), volume tương đối 0,9 (không đạt). Theo quy tắc, Hiền chờ nến H4 kế tiếp. Nến đó đóng 3.090, trở lại trong vùng, nên đây là phá vỡ giả và Hiền không có lệnh nào.' },
      { type: 'checklist', key: 24, title: 'Kiểm tra volume của một phá vỡ', doneText: 'Phá vỡ hợp lệ. Còn phải có nhãn D1, điểm vào và R:R trước khi thành lệnh.', waitText: 'Chưa phải phá vỡ hợp lệ. Chờ hoặc bỏ.', items: [
        'Nến H4 phá vỡ đã đóng ngoài vùng',
        'Volume từ 1,5 lần trung bình 20 nến liền trước, hoặc nến H4 kế tiếp cũng đóng ngoài',
        'So sánh trên cùng sàn và cùng thị trường (Spot với Spot)',
        'Trong các nến H4 sau đó (tối đa 3) chưa có nến đóng lại vào vùng',
        'Token có thanh khoản thật: spread hẹp, sổ lệnh đủ sâu'
      ] }
    ],
    keyPoints: [
      'Volume đo mức độ tham gia, không cho biết hướng; luôn đọc cùng vị trí giá và cấu trúc.',
      'Phá vỡ được xác nhận khi volume từ 1,5 lần trung bình 20 nến liền trước. Thiếu volume thì nến H4 kế tiếp cũng phải đóng ngoài vùng.',
      'Đọc MA 20 của volume tại nến liền trước nến phá vỡ, không phải tại chính nến phá vỡ.',
      'Đủ volume vẫn có khoảng 30% phá vỡ giả (đo trên BTC, ETH H4), nên vẫn cần dừng lỗ.',
      'So volume trên cùng một sàn, cùng một thị trường; đừng tin volume của sàn nhỏ.'
    ],
    practice: [
      'Mở BTCUSDT Perpetual H4 trên Binance, bật MA 20 của volume. Tính volume tương đối và xem 3 nến sau của hai nến phá vỡ (giờ mở nến, giờ Việt Nam): 11:00 ngày 21/07/2026 (cạnh trên vùng 65.788) và 23:00 ngày 03/09/2026 (cạnh trên vùng 81.500). Đáp số: 27.188 ÷ 15.738 ≈ 1,73 lần, cả 3 nến sau đều đóng ngoài vùng; 43.040 ÷ 26.931 ≈ 1,60 lần, nến ngay sau đóng 81.231, là phá vỡ giả.'
    ],
    quiz: [
      { q: 'Trung bình volume 20 nến H4 là 2.000 ETH. Nến phá vỡ có volume 2.600 ETH. Theo quy tắc 1,5 lần của khóa, kết luận?', options: ['Chưa đạt, vì 2.600 ÷ 2.000 = 1,3 lần', 'Đạt, vì volume nến phá vỡ cao hơn mức trung bình 20 nến', 'Đạt, vì 2.600 lớn hơn 1.500', 'Không đánh giá được nếu không có RSI'], answer: 0, explain: 'Volume tương đối = 2.600 ÷ 2.000 = 1,3 lần, dưới ngưỡng 1,5. Chỉ cần cao hơn trung bình là chưa đủ theo quy tắc. So với 1.500 là nhầm con số. RSI không liên quan tới quy tắc volume.' },
      { q: 'Nến H4 vừa đóng trên kháng cự với volume tương đối 1,1 lần. Theo quy tắc của khóa, bước tiếp theo là gì?', options: ['Coi là phá vỡ hợp lệ, vì giá đã đóng ngoài vùng', 'Coi là phá vỡ giả và tìm điểm vào bán khống', 'Chờ nến H4 kế tiếp, nến đó cũng phải đóng ngoài', 'Chờ tới khi volume cả ngày đủ 1,5 lần trung bình'], answer: 2, explain: 'Thiếu volume thì phải có nến H4 thứ hai cũng đóng ngoài vùng. Đóng ngoài một nến với volume thấp là chưa đủ: trong mẫu đo của bài, nhóm này đóng lại vào vùng tới 61%. Nhưng chưa đóng lại vào vùng thì cũng chưa phải phá vỡ giả. Quy tắc so volume của một nến H4, không cộng cả ngày.' },
      { q: 'Nến phá vỡ có volume 3.000. Đường MA 20 của volume là 2.000 tại nến liền trước và 2.075 tại chính nến phá vỡ (giả định). Volume tương đối là bao nhiêu?', options: ['1,45 lần, không đạt', '1,50 lần, vừa đủ đạt', '0,67 lần, không đạt', '1,04 lần, không đạt'], answer: 1, explain: 'Dùng trung bình 20 nến liền trước: 3.000 ÷ 2.000 = 1,50. Số 2.075 đã gồm volume của nến phá vỡ nên cho 1,45, thấp hơn thật. 0,67 là chia ngược (2.000 ÷ 3.000); 1,04 là chia hai đường trung bình cho nhau.' },
      { q: 'Giá tăng lên kháng cự trong khi volume các nến tăng giảm dần. Cách hiểu thận trọng nhất?', options: ['Chắc chắn sắp đảo chiều giảm, nên bán khống ngay tại kháng cự', 'Bình thường, vì volume không ảnh hưởng gì tới giá', 'Tín hiệu mua mạnh, vì giá vẫn tăng dù ít người tham gia', 'Đà tăng có thể yếu đi; chờ giá xác nhận rồi mới hành động'], answer: 3, explain: 'Volume giảm trong nhịp tăng gợi ý sự tham gia yếu đi, nhưng không phải tín hiệu bán chắc chắn. Nói volume không liên quan là sai; coi đó là tín hiệu mua mạnh là bỏ qua cảnh báo.' }
    ],
    sources: [
      { title: 'Volume-by-Price', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-overlays/volume-by-price', note: 'StockCharts ChartSchool, tiếng Anh' },
      { title: 'Volume profile indicators: basic concepts (phần đọc thêm)', url: 'https://www.tradingview.com/support/solutions/43000502040-volume-profile-indicators-basic-concepts/', note: 'TradingView Help Center, tiếng Anh (định nghĩa POC, value area 70%)' },
      { title: 'Crypto Wash Trading (Cong, Li, Tang, Yang)', url: 'https://ideas.repec.org/a/inm/ormnsc/v69y2023i11p6427-6454.html', note: 'Management Science 69(11), 2023, tiếng Anh' },
      { title: 'Dow Theory', url: 'https://chartschool.stockcharts.com/table-of-contents/market-analysis/dow-theory', note: 'StockCharts ChartSchool, tiếng Anh (volume xác nhận xu hướng)' }
    ],
    updated: '2026-12'
  },

  'c2-b5': {
    duration: 8,
    level: 'Trung cấp',
    summary: 'Hiểu SMA và EMA, dùng EMA 50 trên D1 làm bộ lọc cùng với nhãn cấu trúc, và biết vì sao MA vô dụng khi thị trường đi ngang.',
    goals: [
      'Tính được SMA và EMA bằng tay với số liệu nhỏ',
      'Kết hợp giá đóng D1 so với EMA 50 và nhãn cấu trúc để biết được phép giao dịch hướng nào',
      'Giải thích vì sao tín hiệu giao cắt luôn đến muộn',
      'Nhận ra lúc giá cắt qua lại EMA 50 liên tục và MA không còn giúp gì'
    ],
    blocks: [
      { type: 'h', text: 'SMA và EMA: hai cách lấy trung bình' },
      { type: 'p', text: 'Đường trung bình động (moving average, MA) làm mượt giá bằng cách lấy trung bình của N nến gần nhất và vẽ thành một đường. Nó giúp bạn nhìn hướng đi chung thay vì từng nến nhiễu. Có hai loại phổ biến:' },
      { type: 'formula', title: 'SMA (trung bình đơn giản)', expr: 'SMA(N) = (Giá đóng 1 + Giá đóng 2 + ... + Giá đóng N) ÷ N', vars: [['N', 'Số nến, ví dụ 20, 50, 200'], ['Giá đóng', 'Giá đóng cửa của từng nến']], note: 'Mọi nến trong N nến có trọng số bằng nhau.' },
      { type: 'formula', title: 'EMA (trung bình lũy thừa)', expr: 'EMA hôm nay = (Giá đóng hôm nay − EMA hôm qua) × k + EMA hôm qua, với k = 2 ÷ (N + 1)', vars: [['k', 'Hệ số trọng số cho giá mới nhất'], ['EMA hôm qua', 'Giá trị EMA của nến trước; lần đầu dùng SMA làm giá trị khởi đầu, nên EMA tự tính từ ít nến sẽ lệch một chút so với biểu đồ']], note: 'Theo ChartSchool, EMA 10 kỳ đặt trọng số 2 ÷ 11 ≈ 18,18% cho giá mới nhất. EMA bám giá sát hơn và đổi hướng sớm hơn SMA cùng độ dài.' },
      { type: 'calc', title: 'Tính SMA 5 và EMA 5 (giá đóng BTC giả định)', rows: [
        ['Giá đóng 5 nến', '80.000; 80.400; 80.200; 80.800; 81.100'],
        ['Tổng', '80.000 + 80.400 + 80.200 + 80.800 + 81.100 = 402.500'],
        ['SMA 5', '402.500 ÷ 5 = 80.500 (dùng làm EMA khởi đầu)'],
        ['Hệ số k của EMA 5', '2 ÷ (5 + 1) ≈ 0,3333'],
        ['Nến mới đóng ở 81.700: SMA 5 mới', '(402.500 − 80.000 + 81.700) ÷ 5 = 404.200 ÷ 5 = 80.840'],
        ['EMA 5 mới', '(81.700 − 80.500) × 0,3333 + 80.500 ≈ 80.900']
      ], result: 'Sau một nến tăng mạnh, EMA 5 lên 80.900 còn SMA 5 lên 80.840. EMA phản ứng nhanh hơn vì đặt trọng số lớn hơn cho giá mới.' },
      { type: 'p', text: 'Không có loại nào "tốt hơn" tuyệt đối. EMA nhanh hơn nên báo sớm hơn nhưng cũng bị nhiễu nhiều hơn. SMA chậm hơn và ít bị một nến đột biến kéo đi. Khóa học dùng EMA 50 cho bộ lọc; bạn không cần thử thêm loại khác.' },

      { type: 'h', text: 'EMA 50 trên D1 làm bộ lọc' },
      { type: 'table', head: ['Đường', 'Vai trò thường gặp', 'Trên D1 tương ứng'], rows: [
        ['EMA/SMA 20', 'Xu hướng ngắn hạn, nhịp điều chỉnh nông', 'Khoảng 3 tuần'],
        ['EMA/SMA 50', 'Xu hướng trung hạn', 'Khoảng 7 tuần'],
        ['SMA 200', 'Xu hướng dài hạn, được nhiều người theo dõi', 'Khoảng 6,5 tháng']
      ] },
      { type: 'p', text: 'Cùng một con số N cho ý nghĩa khác nhau trên từng khung. EMA 50 trên H4 là trung bình của 50 × 4 = 200 giờ, tức khoảng 8,3 ngày, ngắn hơn nhiều so với EMA 50 trên D1 (50 ngày). Vì vậy khi nói "giá trên EMA 50", luôn ghi kèm khung thời gian. Trong khóa này, bộ lọc là EMA 50 trên <strong>D1</strong>. EMA trên H4 chỉ là yếu tố cộng thêm khi tìm vùng giá (bài [[c2-b7]]).' },
      { type: 'figure', name: 'moving-averages', caption: 'Giá với EMA 20 và EMA 50: khi giá trên cả hai và EMA 20 trên EMA 50, xu hướng ngắn và trung hạn cùng tăng.' },
      { type: 'p', text: 'MA ở đây không phải tín hiệu mua bán mà là <strong>bộ lọc</strong>: nó trả lời câu hỏi "hôm nay được phép tìm lệnh hướng nào". Quy tắc của khóa cần hai điều kiện cùng lúc:' },
      { type: 'list', ordered: true, items: [
        '<strong>Được tìm lệnh mua</strong> khi nhãn cấu trúc D1 là tăng (bài [[c2-b2]]) <strong>và</strong> giá đóng D1 trên EMA 50.',
        '<strong>Được tìm lệnh bán</strong> (Futures, tập trên Demo Trading trước) khi nhãn D1 là giảm <strong>và</strong> giá đóng D1 dưới EMA 50.',
        '<strong>Mọi trường hợp còn lại: đứng ngoài.</strong> Gồm nhãn không rõ, hoặc nhãn và EMA 50 trái nhau.'
      ] },
      { type: 'p', text: 'Hai điều kiện này không trùng nhau. Trên nến D1 từ tháng 3/2020 tới 26/09/2026, trong những ngày có nhãn tăng hoặc giảm rõ, khoảng một phần tư số ngày giá đóng nằm ở phía ngược lại của EMA 50 (BTC 24%, ETH 23%). Đó là những ngày bộ lọc bảo bạn chờ.' },
      { type: 'callout', tone: 'note', title: 'Độ dốc của EMA 50 là thông tin thêm', text: 'Bạn có thể so EMA 50 hôm nay với 5 nến trước để biết nó đang dốc lên, dốc xuống hay gần như nằm ngang (chênh dưới 0,5%). Ghi vào sổ, nhưng độ dốc không cho phép và cũng không cấm lệnh nào. Các mức 0,5% và 5 nến là quy ước của khóa, không phải ngưỡng đã được chứng minh.' },
      { type: 'example', title: 'Đọc bộ lọc ngày 26/09/2026 (BTCUSDT Perpetual, D1)', text: 'Giá đóng 84.403,3, EMA 50 là 76.732,5: giá ở trên. Nhãn cấu trúc: tăng, mức làm nhãn sai 82.832. Hai điều kiện cùng hướng nên được phép tìm lệnh mua. "Được phép tìm" chưa phải là mua: bạn còn cần vùng giá, điểm vào và R:R. EMA 50 cao hơn 5 nến trước 2,3%, ghi thêm vào sổ là đang dốc lên.' },
      { type: 'callout', tone: 'tip', title: 'MA như vùng động', text: 'Trong xu hướng tăng, giá có lúc lùi về gần EMA 20 hoặc EMA 50 rồi đi tiếp. Đó chỉ là yếu tố cộng thêm khi trùng với một vùng hỗ trợ hợp lệ (bài [[c2-b3]]), không phải lý do mua khi giá vừa chạm đường.' },

      { type: 'h', text: 'Giao cắt luôn đến muộn' },
      { type: 'p', text: '<strong>Golden cross</strong> là khi MA ngắn cắt lên trên MA dài, phổ biến nhất là MA 50 cắt lên MA 200. <strong>Death cross</strong> là khi MA ngắn cắt xuống dưới MA dài. MA tính từ giá quá khứ nên khi hai đường cắt nhau, giá thường đã đi xa. Hãy ghi nó làm bối cảnh, đừng dùng làm điểm vào: bạn sẽ mua muộn và phải đặt dừng lỗ rất xa.' },
      { type: 'more', title: 'Hai lần golden cross gần đây của BTC, đo bằng số', blocks: [
      { type: 'p', text: 'Dùng SMA 50 và SMA 200 trên BTCUSDT Perpetual D1, "đáy" là giá thấp nhất kể từ lần death cross liền trước. Ngày 22/05/2025: giá đóng 111.662,7, đáy trước đó 74.457, tức giá đã tăng 50% rồi hai đường mới cắt. Ngày 08/09/2026: giá đóng 78.425,6, đáy 57.758,6, đã tăng 35,8%.' },
      { type: 'p', text: '200 nến D1 của crypto là 200 ngày lịch, vì thị trường chạy 7 ngày mỗi tuần. Với chứng khoán, 200 phiên là khoảng 9–10 tháng. Khi đọc tài liệu chứng khoán về MA 200, nhớ khác biệt này.' }
      ] },

      { type: 'h', text: 'Vì sao MA thua trong thị trường đi ngang' },
      { type: 'p', text: 'Khi giá đi ngang, MA nằm ngang giữa biên độ. Giá cắt lên, cắt xuống liên tục, và các đường MA cũng giao cắt nhau liên tục. ChartSchool gọi đó là <strong>whipsaw</strong>: tín hiệu liên tục đảo ngược, mỗi lần theo là một khoản lỗ nhỏ cộng thêm phí.' },
      { type: 'calc', title: 'Chi phí của whipsaw (giả định)', rows: [
        ['Tài khoản', '1.000 USDT, mỗi lệnh rủi ro 1% = 10 USDT'],
        ['Trong 2 tháng đi ngang, theo giao cắt trên H4', '6 tín hiệu giao cắt EMA 20/50, 5 lệnh thua đủ 1R, 1 lệnh thắng 1R'],
        ['Lỗ từ lệnh thua', '5 × 10 = 50 USDT'],
        ['Lãi từ lệnh thắng', '1 × 10 = 10 USDT'],
        ['Giá trị mỗi lệnh (giả định)', 'Khoảng 400 USDT (dừng lỗ cách giá vào 2,5%: 10 ÷ 2,5% = 400)'],
        ['Phí spot 0,1% mỗi chiều (vào + ra)', '400 × 0,1% × 2 = 0,8 USDT mỗi lệnh; 6 × 0,8 = 4,8 USDT'],
        ['Kết quả ròng', '−50 + 10 − 4,8 = −44,8 USDT, tức −4,48% tài khoản']
      ], result: 'Không lệnh nào lỗ lớn, nhưng cộng lại mất gần 4,5% vốn. Dấu hiệu cảnh báo: giá đóng cắt qua EMA 50 từ 3 lần trong 20 nến. Khi đó nhãn cấu trúc thường cũng không rõ, và quy tắc bảo bạn đứng ngoài.' },
      { type: 'scenario', title: 'Giá cắt EMA 50 lần thứ tư', setup: 'ETH đi ngang 2.800–3.200 (giả định) suốt 6 tuần. Giá đóng cửa vừa cắt EMA 50 lần thứ tư trong 20 nến D1. Đỉnh gần nhất cao hơn đỉnh trước nhưng đáy gần nhất thấp hơn đáy trước.', bad: 'Trang đã thua 3 lệnh giao cắt trước, lần này tăng gấp ba khối lượng "để gỡ". Giá lên 3.150 rồi quay về 2.850. Một lệnh này lỗ bằng cả ba lệnh trước cộng lại.', good: 'Đức gắn nhãn: đỉnh cao hơn, đáy thấp hơn, tức không rõ. Vậy là đứng ngoài, dù giá đang trên EMA 50. Đức ghi thêm "cắt 4 lần trong 20 nến" và đặt cảnh báo ở hai cạnh 2.800 và 3.200.' },
      { type: 'callout', tone: 'risk', title: 'Đừng tăng khối lượng sau chuỗi thua', text: 'Chuỗi thua trong thị trường đi ngang là bình thường với mọi công cụ theo xu hướng. Tăng khối lượng để gỡ biến một giai đoạn bất lợi thành thiệt hại lớn. Giữ nguyên % rủi ro mỗi lệnh.' },
      { type: 'p', text: 'Một điều nữa: đừng tối ưu tham số MA cho đến khi quá khứ trông hoàn hảo. Bạn luôn có thể tìm được một cặp như EMA 17/43 cho kết quả đẹp trên 6 tháng dữ liệu cũ, nhưng cặp đó thường chỉ khớp với nhiễu của giai đoạn đó.' },
      { type: 'checklist', key: 25, title: 'Kiểm tra bộ lọc mỗi sáng trên D1', doneText: 'Xong. Trạng thái này dùng tới khi nến D1 tiếp theo đóng.', waitText: 'Làm đủ các dòng rồi mới tìm vùng giá trên H4.', items: [
        'Đã gắn nhãn cấu trúc: tăng, giảm hoặc không rõ',
        'Đã ghi giá đóng D1 nằm trên hay dưới EMA 50',
        'Đã so nhãn với EMA 50: cùng hướng hay trái nhau',
        'Đã ghi thông tin thêm: độ dốc EMA 50, số lần cắt trong 20 nến',
        'Đã ghi trạng thái cuối: được mua, được bán, hoặc đứng ngoài'
      ] }
    ],
    keyPoints: [
      'SMA cho trọng số bằng nhau; EMA dùng k = 2 ÷ (N + 1) nên phản ứng nhanh hơn với giá mới.',
      'Chỉ tìm lệnh mua khi nhãn D1 tăng và giá đóng D1 trên EMA 50; lệnh bán thì ngược lại. Hai điều kiện trái nhau hoặc nhãn không rõ: đứng ngoài.',
      'Độ dốc EMA 50 chỉ là thông tin thêm, không cho phép và không cấm lệnh.',
      'Golden cross và death cross là xác nhận muộn vì MA tính từ giá quá khứ.',
      'Thị trường đi ngang gây whipsaw: nhiều lệnh lỗ nhỏ cộng phí. Giá cắt EMA 50 từ 3 lần trong 20 nến là dấu hiệu cảnh báo.'
    ],
    practice: [
      'Trên BTCUSDT Perpetual D1, tính SMA 5 ngày 26/09/2026 từ năm giá đóng, và tính EMA 50 ngày 26/09 từ EMA 50 ngày 25/09 (76.419,4) với giá đóng 84.403,3. Đáp số: SMA 5 là 84.668,6; EMA 50 là 76.732,5. So với biểu đồ, lệch dưới 0,1% là đạt.',
      'Bật EMA 50 trên D1 của BTC và ETH hôm nay. Với mỗi coin ghi ba dòng: nhãn cấu trúc, giá đóng trên hay dưới EMA 50, trạng thái cuối. Xong khi mỗi trạng thái được suy ra đúng từ hai dòng trên.'
    ],
    quiz: [
      { q: 'Nhãn cấu trúc D1 của ETH là tăng. Giá đóng D1 là 2.940, EMA 50 trên D1 là 3.010 (giả định). Hôm nay bạn được phép làm gì?', options: ['Tìm lệnh mua, vì nhãn cấu trúc vẫn là tăng', 'Đứng ngoài, vì nhãn và EMA 50 trái nhau', 'Tìm lệnh bán, vì giá đã nằm dưới EMA 50', 'Mua nửa khối lượng, vì đạt một điều kiện'], answer: 1, explain: 'Quy tắc cần cả hai điều kiện cùng hướng. Nhãn tăng nhưng giá đóng dưới EMA 50 nên chưa được mua; giá dưới EMA 50 nhưng nhãn không phải giảm nên cũng chưa được bán. Đạt một nửa điều kiện không cho phép vào nửa khối lượng.' },
      { q: 'EMA 5 hôm qua là 3.000, giá đóng hôm nay 3.060 (giả định). EMA 5 hôm nay là?', options: ['3.020', '3.060', '3.030', '3.012'], answer: 0, explain: 'k = 2 ÷ 6 ≈ 0,3333. EMA = (3.060 − 3.000) × 0,3333 + 3.000 ≈ 3.020. 3.060 là giá đóng, không phải EMA; 3.030 là lấy trung bình hai số; 3.012 là dùng k = 0,2.' },
      { q: 'Nhãn D1 là tăng, giá đóng D1 trên EMA 50. EMA 50 hôm nay thấp hơn 5 nến trước 0,8% (giả định). Theo quy tắc của khóa, bạn làm gì?', options: ['Đứng ngoài, vì EMA 50 đang dốc xuống', 'Tìm lệnh bán, vì giá trung bình đang giảm', 'Mua ngay, vì hai điều kiện đã đủ cả rồi', 'Được tìm lệnh mua, ghi lại độ dốc'], answer: 3, explain: 'Hai điều kiện đều đạt nên được phép tìm lệnh mua. Độ dốc chỉ là thông tin thêm, không cấm lệnh. Nhưng được phép tìm chưa phải là mua ngay: còn cần vùng giá, điểm vào và R:R. Muốn tìm lệnh bán thì nhãn phải là giảm.' },
      { q: 'BTC vừa có golden cross trên D1. Giá đã tăng 36% từ đáy và đang cách vùng hỗ trợ gần nhất 12% (giả định). Cách xử lý hợp lý nhất?', options: ['Mua ngay, vì golden cross xác nhận xu hướng tăng', 'Bán khống, vì giao cắt đến muộn là dấu hiệu đỉnh', 'Ghi nhận bối cảnh tăng, chờ giá lùi về vùng', 'Mua ngay, dừng lỗ dưới SMA 200 cho chắc chắn'], answer: 2, explain: 'Golden cross nói về đoạn đường đã qua. Mua ở đây thì dừng lỗ dưới vùng hỗ trợ cách hơn 12%, khó đạt R:R 1:2. Đến muộn không có nghĩa là sắp giảm, nên bán khống cũng không có căn cứ. Dừng lỗ dưới SMA 200 còn xa hơn nữa.' }
    ],
    sources: [
      { title: 'Moving Averages - Simple and Exponential', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-overlays/moving-averages-simple-and-exponential', note: 'StockCharts ChartSchool, tiếng Anh' },
      { title: 'Dow Theory', url: 'https://chartschool.stockcharts.com/table-of-contents/market-analysis/dow-theory', note: 'StockCharts ChartSchool, tiếng Anh (kết hợp MA với cấu trúc đỉnh đáy)' }
    ],
    updated: '2026-12'
  },

  'c2-b6': {
    duration: 6,
    level: 'Trung cấp',
    summary: 'Hiểu RSI đo cái gì, vì sao "quá mua" vẫn có thể tăng tiếp, cách đọc phân kỳ như một cảnh báo và giới hạn chung của mọi chỉ báo.',
    goals: [
      'Tính được RSI từ lãi và lỗ trung bình, hiểu cách làm mượt của Wilder',
      'Giải thích bằng số vì sao không bán chỉ vì RSI trên 70',
      'Nhận ra phân kỳ đúng cách và biết nó chỉ là cảnh báo',
      'Chọn tối đa hai chỉ báo khác loại thay vì chồng nhiều chỉ báo giống nhau'
    ],
    blocks: [
      { type: 'h', text: 'RSI: đo tốc độ tăng giảm' },
      { type: 'p', text: 'Chỉ số sức mạnh tương đối (Relative Strength Index, RSI) do J. Welles Wilder giới thiệu trong sách <em>New Concepts in Technical Trading Systems</em> năm 1978. RSI là chỉ báo động lượng (momentum), dao động từ 0 đến 100, mặc định 14 kỳ.' },
      { type: 'formula', title: 'Công thức RSI', expr: 'RS = Lãi trung bình ÷ Lỗ trung bình; RSI = 100 − 100 ÷ (1 + RS)', vars: [['Lãi trung bình', 'Trung bình mức tăng của các nến tăng trong 14 kỳ (nến giảm tính là 0)'], ['Lỗ trung bình', 'Trung bình mức giảm của các nến giảm trong 14 kỳ, lấy giá trị dương']], note: 'Làm mượt kiểu Wilder: Lãi trung bình mới = (Lãi trung bình cũ × 13 + Lãi hiện tại) ÷ 14. Lỗ trung bình tính tương tự.' },
      { type: 'calc', title: 'Tính RSI 14 qua hai nến (số liệu giả định, đơn vị USDT)', rows: [
        ['Hiện tại', 'Lãi trung bình 600, lỗ trung bình 300'],
        ['RS', '600 ÷ 300 = 2'],
        ['RSI', '100 − 100 ÷ (1 + 2) = 100 − 33,33 ≈ 66,67'],
        ['Nến tiếp theo tăng 900', 'Lãi TB mới = (600 × 13 + 900) ÷ 14 = 8.700 ÷ 14 ≈ 621,43'],
        ['Lỗ của nến này là 0', 'Lỗ TB mới = (300 × 13 + 0) ÷ 14 = 3.900 ÷ 14 ≈ 278,57'],
        ['RS mới', '621,43 ÷ 278,57 ≈ 2,2308'],
        ['RSI mới', '100 − 100 ÷ 3,2308 ≈ 69,05']
      ], result: 'Một nến tăng mạnh chỉ đẩy RSI từ 66,67 lên 69,05 vì cách làm mượt của Wilder. RSI phản ánh tốc độ đi của giá trong 14 kỳ, không phải một dự báo.' },
      { type: 'figure', name: 'rsi-divergence', caption: 'Giá và RSI với vùng 70/30; giá tạo đỉnh cao hơn trong khi RSI tạo đỉnh thấp hơn là phân kỳ giảm.' },

      { type: 'h', text: 'Quá mua không có nghĩa là sắp giảm' },
      { type: 'p', text: 'Cách hiểu truyền thống: RSI trên 70 là quá mua (overbought), dưới 30 là quá bán (oversold). Nhiều người mới dịch thẳng thành "trên 70 thì bán, dưới 30 thì mua". Số liệu không ủng hộ cách dịch đó.' },
      { type: 'table', head: ['RSI 14 trên D1 vượt lên trên 70, từ 2020 tới 26/09/2026', 'BTC', 'ETH'], rows: [
        ['Số lần', '55', '46'],
        ['10 nến sau, giá cao hơn', '69% số lần', '54% số lần'],
        ['Để so sánh: một ngày bất kỳ, 10 nến sau giá cao hơn', '55%', '54%'],
        ['Chuỗi dài nhất RSI nằm trên 70', '25 nến', '31 nến']
      ] },
      { type: 'p', text: 'Sau khi RSI vượt 70, giá không có xu hướng giảm. Với BTC nó còn tăng tiếp thường xuyên hơn mức bình thường, với ETH thì không khác ngày thường. Bảng này cũng không phải lý do để mua: nhiều lần vượt 70 nằm chung một đợt tăng nên không độc lập với nhau.' },
      { type: 'p', text: 'RSI trên 70 chỉ có nghĩa là giá đã tăng nhanh trong 14 kỳ gần đây. Trong xu hướng tăng mạnh, giá có thể tăng nhanh rất lâu. ChartSchool dẫn quan sát của Constance Brown: trong xu hướng tăng, RSI thường dao động 40–90 và nhịp điều chỉnh hay dừng ở vùng 40–50; trong xu hướng giảm, RSI thường dao động 10–60 và nhịp hồi hay dừng ở vùng 50–60. Đây là quan sát, các vùng có thể lệch tùy tài sản.' },
      { type: 'table', head: ['Bối cảnh D1', 'Cách dùng RSI như bộ lọc'], rows: [
        ['Nhãn tăng, giá trên EMA 50', 'Không bán chỉ vì RSI trên 70. RSI về 40–50 khi giá lùi vào vùng hỗ trợ hợp lệ là yếu tố cộng thêm.'],
        ['Nhãn giảm, giá dưới EMA 50', 'Không mua chỉ vì RSI dưới 30.'],
        ['Không rõ', 'Theo ChartSchool, ngưỡng 70/30 hợp với thị trường đi ngang hơn. Nhưng quy tắc của khóa vẫn là đứng ngoài.']
      ] },
      { type: 'callout', tone: 'risk', title: 'Bán khống vì RSI quá mua trong xu hướng tăng', text: 'Mở lệnh bán Futures chỉ vì RSI D1 trên 70 trong khi cấu trúc vẫn tăng là đi ngược xu hướng với một tín hiệu yếu. Với đòn bẩy 10x, một nhịp tăng tiếp gần 10% là đủ để bị thanh lý. RSI không bao giờ là lý do duy nhất để vào lệnh.' },

      { type: 'h', text: 'Phân kỳ: cảnh báo, không phải lệnh' },
      { type: 'p', text: '<strong>Phân kỳ giảm (bearish divergence)</strong>: giá tạo đỉnh cao hơn nhưng RSI tạo đỉnh thấp hơn. <strong>Phân kỳ tăng (bullish divergence)</strong>: giá tạo đáy thấp hơn nhưng RSI tạo đáy cao hơn. Theo Wilder, phân kỳ cho thấy động lượng không xác nhận giá, nên có thể là điểm đảo chiều tiềm năng.' },
      { type: 'p', text: 'Nhưng ChartSchool cảnh báo: một xu hướng tăng mạnh có thể có nhiều phân kỳ giảm liên tiếp trước khi thật sự tạo đỉnh, và phân kỳ tăng cũng xuất hiện nhiều lần trong xu hướng giảm mà giá vẫn giảm tiếp. Vì vậy quy tắc của khóa là:' },
      { type: 'list', ordered: true, items: [
        'Phân kỳ phải nối hai đỉnh (hoặc hai đáy) swing đã xác nhận trên <strong>giá</strong>. Đọc RSI ở đúng hai nến đó, không đi tìm đỉnh riêng của RSI.',
        'Phân kỳ chỉ là <strong>cảnh báo</strong>: không mở thêm lệnh cùng chiều. Lệnh đang có thì giữ theo kế hoạch; nếu lệnh đã lãi từ 1R và đã có đáy swing mới cao hơn giá vào, dời dừng lỗ lên dưới đáy đó, trừ đệm.',
        'Không vào lệnh ngược chiều vì phân kỳ. Khi cấu trúc bị phá thật (bài [[c2-b2]]), nhãn chuyển sang không rõ và bạn đứng ngoài.'
      ] },
      { type: 'calc', title: 'Kiểm tra một phân kỳ giảm (giá giả định, D1)', rows: [
        ['Đỉnh swing thứ nhất', 'Giá 84.000, RSI của nến đó 76'],
        ['Đỉnh swing thứ hai, 14 nến sau', 'Giá 86.500, RSI của nến đó 68'],
        ['So sánh', 'Giá: 86.500 > 84.000, cao hơn. RSI: 68 < 76, thấp hơn'],
        ['Đáy swing gần nhất', '81.200, chưa có nến D1 nào đóng dưới']
      ], result: 'Có phân kỳ giảm, nhưng nhãn vẫn là tăng vì 81.200 chưa bị phá. Việc cần làm: không mua thêm, ghi cảnh báo, giữ mức làm nhãn sai 81.200.' },

      { type: 'more', title: 'MACD: hai đường trung bình thành một chỉ báo', blocks: [
      { type: 'p', text: 'MACD (Moving Average Convergence/Divergence) do Gerald Appel phát triển cuối thập niên 1970. Nó biến hai đường EMA (công cụ theo xu hướng, bài [[c2-b5]]) thành một chỉ báo động lượng.' },
      { type: 'formula', title: 'Ba thành phần của MACD (12, 26, 9)', expr: 'Đường MACD = EMA 12 − EMA 26; Đường tín hiệu = EMA 9 của đường MACD; Histogram = Đường MACD − Đường tín hiệu', vars: [['MACD dương', 'EMA 12 nằm trên EMA 26: động lượng ngắn hạn mạnh hơn'], ['Histogram', 'Khoảng cách giữa MACD và đường tín hiệu; thu hẹp nghĩa là động lượng chậm lại']] },
      { type: 'calc', title: 'Đọc MACD tại một thời điểm (giá BTC giả định)', rows: [
        ['EMA 12', '81.000'],
        ['EMA 26', '80.400'],
        ['Đường MACD', '81.000 − 80.400 = 600'],
        ['Đường tín hiệu', '450'],
        ['Histogram', '600 − 450 = 150 (dương, MACD trên tín hiệu)']
      ], result: 'MACD dương và trên đường tín hiệu: động lượng đang nghiêng về tăng. Nếu histogram thu hẹp dần từ 150 về 0, động lượng đang chậm lại, dù giá có thể vẫn tăng.' },
      { type: 'figure', name: 'macd', caption: 'Giá, đường MACD, đường tín hiệu và histogram.' },
      { type: 'list', items: [
        'MACD không có giới hạn trên dưới như RSI, nên ChartSchool nhận định nó không phù hợp để xác định quá mua quá bán.',
        'Giá trị MACD phụ thuộc giá tài sản: MACD 600 của BTC không so được với MACD của ETH.',
        'Giao cắt với đường tín hiệu tạo nhiều whipsaw khi không có xu hướng mạnh, giống giao cắt MA ở bài [[c2-b5]].',
        'Khóa học không dùng MACD trong quy tắc vào lệnh. Bạn chỉ cần biết để đọc hiểu khi người khác nhắc tới.'
      ] }
      ] },

      { type: 'h', text: 'Giới hạn chung của chỉ báo' },
      { type: 'p', text: 'RSI, MACD và MA đều được tính từ cùng một dữ liệu: giá quá khứ. Chúng là <strong>dẫn xuất của giá</strong>, nên không chứa thông tin mới mà giá không có, và luôn đi sau giá ít nhiều. Chúng giúp bạn đo và mô tả, không giúp bạn nhìn thấy tương lai.' },
      { type: 'callout', tone: 'warn', title: 'Năm chỉ báo động lượng không phải năm lần xác nhận', text: 'RSI, Stochastic, CCI, MACD, Momentum cùng đo tốc độ giá. Khi cả năm cùng báo "quá mua", bạn không có năm bằng chứng độc lập, bạn có một bằng chứng lặp lại năm lần. Quy tắc của khóa: tối đa một chỉ báo xu hướng (MA) và một chỉ báo động lượng (RSI hoặc MACD), cộng với cấu trúc giá và volume.' },
      { type: 'scenario', title: 'RSI D1 lên 78', setup: 'BTC có nhãn tăng trên D1, giá trên EMA 50 (giả định). RSI D1 lên 78. Cả hai người đang giữ một lệnh mua đã lãi 1,5R.', bad: 'Tùng thấy "quá mua cực độ", bán hết Spot và mở lệnh bán khống 20x. Giá tăng thêm 8% trong 5 ngày, RSI vẫn quanh 75. Lệnh bán khống bị thanh lý, Tùng mua lại Spot ở giá cao hơn.', good: 'Mai ghi nhận: nhãn và EMA 50 vẫn cho phép mua, RSI cao chỉ nói giá vừa tăng nhanh. Mai không mua thêm vì giá xa vùng hỗ trợ. Đáy swing mới vừa xác nhận nằm trên giá vào, nên Mai dời dừng lỗ lên dưới đáy đó, trừ đệm, rồi để lệnh chạy.' },
      { type: 'checklist', key: 24, title: 'Dùng chỉ báo động lượng đúng vai trò', doneText: 'RSI đang được dùng đúng chỗ: mô tả, không ra lệnh.', waitText: 'Thiếu dòng nào thì tạm ẩn RSI và đọc lại giá.', items: [
        'Đã xác định bối cảnh D1 bằng cấu trúc giá trước khi nhìn RSI hoặc MACD',
        'Không mở lệnh chỉ vì RSI trên 70 hoặc dưới 30',
        'Phân kỳ đọc RSI ở đúng hai nến tạo đỉnh hoặc đáy swing trên giá',
        'Không vào lệnh ngược chiều vì phân kỳ',
        'Trên biểu đồ chỉ có một chỉ báo động lượng'
      ] },
      { type: 'p', text: 'Cuối cùng, đừng đổi tham số liên tục để chỉ báo "khớp" với quá khứ. Giữ RSI 14, ghi vào nhật ký và chờ đủ dữ liệu: 30 lệnh mới đủ để kiểm tra bạn có làm đúng quy tắc không, và phải từ 100 lệnh trở lên mới bắt đầu nói được một cách làm có lợi thế hay không.' }
    ],
    keyPoints: [
      'RSI do Wilder giới thiệu năm 1978, mặc định 14 kỳ; RSI = 100 − 100 ÷ (1 + RS).',
      'RSI trên 70 chỉ nói giá vừa tăng nhanh. Trên D1 của BTC, sau những lần đó giá thường không giảm.',
      'Phân kỳ đọc RSI ở đúng hai nến tạo đỉnh (đáy) swing. Nó là cảnh báo, không phải lệnh ngược chiều.',
      'Chỉ báo là dẫn xuất của giá nên trễ; dùng tối đa một chỉ báo xu hướng và một chỉ báo động lượng.'
    ],
    practice: [
      'Bật RSI 14 trên một coin khác BTC và ETH, khung D1. Lấy 10 lần liên tiếp RSI vượt lên 70, không bỏ lần nào, ghi giá 10 nến sau cao hơn hay thấp hơn. Xong khi bạn có một tỷ lệ và so được với bảng trong bài.',
      'Dọn biểu đồ của bạn: chỉ giữ nến, volume và MA 20 của volume, EMA 50, RSI 14. Xong khi không còn hai chỉ báo nào cùng đo động lượng.'
    ],
    quiz: [
      { q: 'Lãi trung bình 14 kỳ là 400, lỗ trung bình là 100 (giả định). RSI bằng bao nhiêu?', options: ['75', '25', '80', '4'], answer: 2, explain: 'RS = 400 ÷ 100 = 4. RSI = 100 − 100 ÷ (1 + 4) = 100 − 20 = 80. 75 là nhầm thành 100 − 100 ÷ 4 (quên cộng 1); 25 là 100 ÷ 4; 4 chỉ là RS, chưa đổi ra RSI.' },
      { q: 'Lãi trung bình 14 kỳ đang là 600, lỗ trung bình 300, RSI 66,7. Nến tiếp theo giảm 900 (giả định). RSI mới khoảng bao nhiêu?', options: ['66,7', '50,0', '69,0', '61,9'], answer: 3, explain: 'Lãi TB mới = 600 × 13 ÷ 14 ≈ 557,1. Lỗ TB mới = (300 × 13 + 900) ÷ 14 ≈ 342,9. RSI = 100 − 100 ÷ (1 + 557,1 ÷ 342,9) ≈ 61,9. 69,0 là tính nhầm thành nến tăng; 50,0 là lấy trung bình của 300 và 900 thay vì làm mượt kiểu Wilder; 66,7 là quên cập nhật.' },
      { q: 'BTC có nhãn tăng trên D1, giá trên EMA 50, và RSI D1 xuất hiện phân kỳ giảm. Theo quy tắc khóa học, hành động hợp lý là?', options: ['Không mua thêm, giữ lệnh cũ theo kế hoạch, theo dõi đáy swing', 'Mở lệnh short ngay, vì phân kỳ giảm báo đỉnh đã hình thành', 'Bỏ qua hoàn toàn, vì phân kỳ trong xu hướng mạnh không có ý nghĩa', 'Mua thêm, vì RSI vẫn trên 50 nghĩa là động lượng còn tăng'], answer: 0, explain: 'Phân kỳ là cảnh báo: không tăng vị thế, và chờ xem đáy swing gần nhất có bị phá không. Short ngay là coi phân kỳ như lệnh độc lập khi cấu trúc chưa phá. Bỏ qua hoàn toàn thì phí thông tin cảnh báo. Mua thêm là đi ngược cảnh báo.' },
      { q: 'Biểu đồ của bạn có RSI, Stochastic, CCI và Momentum cùng báo quá mua. Nhận định nào đúng?', options: ['Bốn xác nhận độc lập nhau, nên xác suất giá giảm sắp tới rất cao', 'Cả bốn cùng đo động lượng từ giá, gần như một thông tin lặp lại', 'Nên thêm MACD để có năm xác nhận trước khi vào lệnh bán', 'Dùng càng nhiều chỉ báo thì tín hiệu càng ít bị trễ'], answer: 1, explain: 'Các chỉ báo này đều tính từ giá và đều đo tốc độ, nên không độc lập. Thêm MACD không đổi bản chất. Chồng chỉ báo không làm giảm độ trễ vì chúng đều là dẫn xuất của giá.' }
    ],
    sources: [
      { title: 'Relative Strength Index (RSI)', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/relative-strength-index-rsi', note: 'StockCharts ChartSchool, tiếng Anh' },
      { title: 'MACD (Moving Average Convergence/Divergence Oscillator), phần đọc thêm', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/macd-moving-average-convergence-divergence-oscillator', note: 'StockCharts ChartSchool, tiếng Anh' },
      { title: 'Average True Range (ATR) and Average True Range Percent (ATRP)', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/average-true-range-atr-and-average-true-range-percent-atrp', note: 'StockCharts ChartSchool, tiếng Anh (ATR cùng sách New Concepts in Technical Trading Systems, 1978)' }
    ],
    updated: '2026-12'
  },

  'c2-b7': {
    duration: 7,
    level: 'Trung cấp',
    summary: 'Dùng Fibonacci như yếu tố cộng thêm, hiểu mô hình giá thật ra là cấu trúc, và phân vai D1, H4, H1 để ghép thành một kế hoạch.',
    goals: [
      'Vẽ Fibonacci thoái lui trên một sóng và tính các mức 38,2%, 50%, 61,8%',
      'Biết một mô hình giá chỉ có nghĩa khi có nến đóng qua mức xác nhận',
      'Chọn bộ ba khung thời gian hợp lý và phân vai cho từng khung',
      'Đếm đúng điều kiện bắt buộc và yếu tố cộng thêm của một vùng'
    ],
    blocks: [
      { type: 'h', text: 'Fibonacci thoái lui: vùng tham khảo, không phải phép màu' },
      { type: 'p', text: 'Sau một sóng tăng, giá thường điều chỉnh lại một phần trước khi đi tiếp. Công cụ Fibonacci thoái lui (Fibonacci retracement) chia sóng đó thành các mức phần trăm để bạn biết giá đã điều chỉnh sâu bao nhiêu. Các mức phổ biến: 23,6%, 38,2%, 50%, 61,8% và đôi khi 78,6%.' },
      { type: 'p', text: 'Các tỷ lệ 23,6%, 38,2%, 61,8% xuất phát từ dãy Fibonacci và tỷ lệ vàng. Riêng 50% <strong>không phải</strong> số Fibonacci; ChartSchool giải thích nó đến từ nhận định của Lý thuyết Dow rằng giá thường lấy lại khoảng một nửa nhịp trước. Điều này nhắc bạn rằng các mức này là quy ước được nhiều người dùng, không phải quy luật tự nhiên của thị trường.' },
      { type: 'figure', name: 'fibonacci', caption: 'Fibonacci thoái lui 0,382 / 0,5 / 0,618 trên một sóng tăng.' },
      { type: 'formula', title: 'Mức thoái lui trên sóng tăng', expr: 'Mức thoái lui = Đỉnh sóng − (Đỉnh sóng − Đáy sóng) × Tỷ lệ', vars: [['Đáy sóng, Đỉnh sóng', 'Swing low và swing high đã xác nhận (bài [[c2-b2]])'], ['Tỷ lệ', '0,382; 0,5; 0,618']] },
      { type: 'p', text: 'Chọn sóng nào? Quy tắc của khóa: lấy đỉnh swing D1 gần nhất đã xác nhận và đáy swing liền trước nó. Không đổi sang sóng khác để mức Fibonacci rơi vào chỗ bạn muốn mua.' },
      { type: 'calc', title: 'Fibonacci trên sóng BTC 70.000 → 90.000 (giả định)', rows: [
        ['Độ dài sóng', '90.000 − 70.000 = 20.000'],
        ['Mức 38,2%', '90.000 − 20.000 × 0,382 = 90.000 − 7.640 = 82.360'],
        ['Mức 50%', '90.000 − 20.000 × 0,5 = 80.000'],
        ['Mức 61,8%', '90.000 − 20.000 × 0,618 = 90.000 − 12.360 = 77.640'],
        ['Vùng tham khảo', 'Khoảng 77.640–82.360']
      ], result: 'Fibonacci không cho bạn một điểm mua, nó cho bạn một vùng rộng khoảng 4.700 USDT. Phần đáng chú ý chỉ là chỗ vùng này trùng với một vùng hỗ trợ hợp lệ đã vẽ ở bài [[c2-b3]].' },
      { type: 'callout', tone: 'warn', title: 'Fibonacci luôn "đúng" khi nhìn lại', text: 'Với 5 mức cách nhau vài phần trăm, giá gần như luôn phản ứng ở đâu đó gần một mức. Nhìn lại quá khứ thì mức nào cũng "chuẩn". ChartSchool nhấn mạnh các mức này không phải điểm đảo chiều cứng, chỉ là vùng cảnh báo, cần thêm nến, động lượng, volume hoặc mô hình để xác nhận. Quy tắc của khóa: vùng hỗ trợ hợp lệ là bắt buộc, Fibonacci chỉ là yếu tố cộng thêm. Có Fibonacci mà không có vùng thì chưa có gì.' },

      { type: 'h', text: 'Mô hình giá: tên gọi khác của cấu trúc' },
      { type: 'p', text: 'Vai đầu vai, tam giác, cờ là tên gọi cho những hình dạng hay gặp. Bạn sẽ thấy chúng khắp nơi, nên cần biết hai điều. Một: mô hình chỉ có nghĩa khi có nến đóng qua mức xác nhận, trước đó nó chỉ là "có thể". Hai: mức xác nhận ấy thường chính là đáy swing hoặc cạnh vùng mà bạn đã đánh dấu. Ví dụ, vai đầu vai có vai phải thấp hơn đầu (đỉnh thấp hơn), và phá đường viền cổ chính là đóng dưới đáy swing gần nhất, tức phá cấu trúc ở bài [[c2-b2]].' },
      { type: 'p', text: 'Vì vậy khóa học không có quy tắc vào lệnh riêng cho mô hình giá. Nếu bạn đã gắn nhãn và vẽ vùng đúng, bạn không cần nhớ tên hình. Phần đọc thêm dưới đây dành cho lúc bạn gặp các tên này trong tài liệu khác.' },
      { type: 'more', title: 'Vai đầu vai, tam giác và cờ', blocks: [
      { type: 'p', text: 'Vai đầu vai (head and shoulders) là mô hình đảo chiều xuất hiện sau xu hướng tăng. Nó gồm ba đỉnh: đỉnh giữa (đầu) cao nhất, hai đỉnh hai bên (vai) thấp hơn và gần bằng nhau. Đường nối hai đáy giữa ba đỉnh gọi là <strong>đường viền cổ (neckline)</strong>.' },
      { type: 'figure', name: 'head-shoulders', caption: 'Vai trái, đầu, vai phải và đường viền cổ; mô hình chỉ hoàn thành khi giá phá đường viền cổ.' },
      { type: 'list', items: [
        '<strong>Mô hình chưa hoàn thành cho đến khi phá đường viền cổ</strong>, lý tưởng là nến đóng dưới đường viền cổ với volume tăng. Trước đó, nó chỉ là "có thể là vai đầu vai".',
        'Sau khi phá, giá hay quay lại kiểm tra đường viền cổ từ bên dưới; hỗ trợ cũ thành kháng cự (bài [[c2-b3]]).',
        'Hai vai không cần đối xứng hoàn hảo. Quan trọng nhất là đường viền cổ và xác nhận bằng volume.'
      ] },
      { type: 'calc', title: 'Mục tiêu giá đo được của vai đầu vai (giả định)', rows: [
        ['Đỉnh đầu', '88.000'],
        ['Đường viền cổ', '80.000'],
        ['Chiều cao mô hình', '88.000 − 80.000 = 8.000'],
        ['Mục tiêu đo được', '80.000 − 8.000 = 72.000'],
        ['Dừng lỗ cho lệnh bán (ví dụ)', 'Trên vai phải 84.500, thêm đệm 400 → 84.900'],
        ['Tỷ lệ R:R nếu bán ở 79.500', 'Rủi ro 84.900 − 79.500 = 5.400; lợi nhuận 79.500 − 72.000 = 7.500; 7.500 ÷ 5.400 ≈ 1,39, dưới 2 nên bỏ']
      ], result: 'Mục tiêu đo được chỉ là ước lượng thô. Bán ngay lúc phá thì không đủ R:R. Nếu giá hồi lên kiểm tra đường viền cổ rồi quay xuống, bán ở 79.800 với dừng lỗ 81.200 thì R:R là 7.800 ÷ 1.400 ≈ 5,6. Nhưng không phải lần nào giá cũng quay lại.' },
      { type: 'callout', tone: 'risk', title: 'Bán khống trước khi đường viền cổ bị phá', text: 'Nhiều người thấy "vai phải đang hình thành" rồi bán khống sớm để có giá đẹp. Nếu giá không phá đường viền cổ mà quay lên vượt đầu, đó không còn là vai đầu vai và lệnh bán ngược xu hướng tăng sẽ lỗ nhanh. Với Futures, chỉ luyện các lệnh này trên Demo Trading trước.' },

      { type: 'table', head: ['Mô hình', 'Hình dạng', 'Điều kiện xác nhận'], rows: [
        ['Tam giác cân (symmetrical)', 'Đỉnh thấp dần và đáy cao dần, hội tụ; cần ít nhất 4 điểm chạm (2 mỗi cạnh)', 'Nến đóng ngoài cạnh tam giác, volume tăng khi phá; hướng phá không đoán trước được'],
        ['Tam giác tăng (ascending)', 'Cạnh trên nằm ngang, cạnh dưới dốc lên', 'Nến đóng trên cạnh ngang, volume tăng'],
        ['Tam giác giảm (descending)', 'Cạnh dưới nằm ngang, cạnh trên dốc xuống', 'Nến đóng dưới cạnh ngang, volume tăng'],
        ['Cờ tăng (bull flag)', 'Nhịp tăng mạnh (cán cờ), sau đó đi ngang hoặc hơi giảm trong kênh hẹp', 'Nến đóng trên cạnh trên của cờ, cùng chiều xu hướng khung lớn']
      ] },
      { type: 'p', text: 'ChartSchool dẫn Edwards và Magee rằng khoảng 75% tam giác cân là mô hình tiếp diễn, số còn lại là đảo chiều. Nghĩa là cứ 4 lần thì khoảng 1 lần đi ngược kỳ vọng. Trong tam giác, volume thường giảm dần khi biên độ co lại, và phá vỡ thật thường đi kèm volume tăng. Binance Academy tóm lại: xác nhận quan trọng hơn cái tên của mô hình.' }
      ] },

      { type: 'h', text: 'Phân tích đa khung thời gian' },
      { type: 'p', text: 'Cùng một lúc, BTC có thể đang tăng trên D1, điều chỉnh trên H4 và giảm mạnh trên M15. Không khung nào "sai". Phân tích đa khung (multiple timeframe analysis) giải quyết mâu thuẫn này bằng cách phân vai rõ ràng cho từng khung.' },
      { type: 'figure', name: 'multi-timeframe', caption: 'Ba khung: D1 định hướng, H4 tìm vùng giá, H1 tìm điểm vào.' },
      { type: 'p', text: 'Alexander Elder đề xuất các khung cách nhau khoảng 5 lần, và bỏ qua mọi tín hiệu ngược chiều khung lớn. Trong thực tế, tỷ lệ 4–6 lần giữa các khung là hợp lý. Khóa học dùng bộ D1, H4, H1.' },
      { type: 'table', head: ['Kiểu giao dịch', 'Khung định hướng', 'Khung vùng giá', 'Khung vào lệnh', 'Tỷ lệ'], rows: [
        ['Giữ vài tuần', 'W1', 'D1', 'H4', '7 lần và 6 lần'],
        ['Giữ vài ngày (khóa học này)', 'D1', 'H4', 'H1', '6 lần và 4 lần'],
        ['Trong ngày', 'H4', 'H1', 'M15', '4 lần và 4 lần']
      ] },
      { type: 'steps', items: [
        { title: 'D1: định hướng', text: 'Gắn nhãn cấu trúc (bài [[c2-b2]]) và so giá đóng với EMA 50 (bài [[c2-b5]]). Hai điều kiện cùng hướng mới được tìm lệnh. Còn lại đứng ngoài.' },
        { title: 'H4: vùng giá', text: 'Bắt buộc có một vùng hợp lệ theo bài [[c2-b3]], gồm cả vùng kháng cự vừa bị phá lên. Fibonacci 38,2–61,8% và EMA 50 H4 trùng vào đó chỉ là yếu tố cộng thêm.' },
        { title: 'Kích hoạt: giá phải quay đầu', text: 'Bản chuẩn của khóa dùng ngay H4: chờ một nến H4 đóng trên đỉnh nến H4 liền trước. Muốn vào sớm hơn, bạn có thể dùng H1: nến búa hoặc nhấn chìm tăng đã đóng trong vùng, hoặc nến H1 đóng trên đỉnh swing H1 gần nhất của nhịp lùi.' },
        { title: 'Dừng lỗ: vẫn theo H4', text: 'Dù vào bằng khung nào, dừng lỗ đặt dưới đáy nhịp lùi, trừ 0,3 × ATR(14) H4. Không đặt dưới một nến H1 nhỏ.' }
      ] },
      { type: 'callout', tone: 'note', title: 'Bản H1 chưa được kiểm chứng', text: 'Phòng luyện và phần kiểm chứng của khóa chỉ dùng kích hoạt H4. Cách vào bằng H1 cho dừng lỗ ngắn hơn trên lý thuyết, nhưng chưa có số liệu backtest nào trong khóa học này. Nếu dùng H1, ghi riêng thành một nhóm trong nhật ký.' },
      { type: 'callout', tone: 'warn', title: 'Đừng nhảy khung để tìm lý do', text: 'Khi D1 không cho tín hiệu, rất dễ mở M5 để "tìm cơ hội". Khi lệnh đang lỗ trên H1, rất dễ mở D1 để tự nhủ "dài hạn vẫn tăng". Cả hai đều là đổi khung để phục vụ cảm xúc. Viết bộ ba khung vào kế hoạch và không đổi giữa chừng.' },

      { type: 'h', text: 'Ghép lại thành một kế hoạch' },
      { type: 'scenario', title: 'ETH điều chỉnh sau sóng tăng', setup: 'Giả định: nhãn D1 tăng, giá trên EMA 50. Sóng tăng 2.600 → 3.400, Fibonacci 50% ở 3.000. Vùng hỗ trợ H4 hợp lệ 2.950–3.020. ATR(14) H4 là 50. Giá đang về 3.050.', bad: 'Quỳnh thấy giá "đã giảm nhiều" nên mua ngay ở 3.050, sau đó thấy vai đầu vai trên M5 nên bán cắt lỗ, rồi thấy nến búa trên M15 lại mua vào. Ba lệnh, ba lý do, không lệnh nào có dừng lỗ viết trước.', good: 'Long ghi: D1 cho phép mua; vùng 2.950–3.020 hợp lệ, trùng thêm Fibonacci 50%. Long chờ. Giá xuống 2.940 rồi một nến H4 đóng ở 2.995, trên đỉnh nến trước. Dừng lỗ 2.940 − 0,3 × 50 = 2.925, khoảng dừng lỗ 70. Đỉnh gần nhất 3.400 cách 405, tức 5,8R. Đủ điều kiện, khối lượng tính theo 1% vốn. Nếu nến kích hoạt không xuất hiện, Long không có lệnh.' },
      { type: 'checklist', key: 26, title: 'Kiểm tra trước lệnh theo đa khung', items: [
        'Nhãn D1 và EMA 50 cùng cho phép hướng này',
        'Giá đang ở một vùng H4 hợp lệ (từ 2 swing cùng loại, dày không quá 1 ATR)',
        'Nến kích hoạt đã đóng, không phải đang chạy',
        'Dừng lỗ dưới đáy (trên đỉnh) nhịp lùi, cộng đệm 0,3 × ATR(14) H4',
        'Từ giá vào tới đỉnh (đáy) gần nhất còn ít nhất 2R'
      ] },
      { type: 'p', text: 'Bạn đã có đủ mảnh ghép để ra quyết định. Hãy thử trên nến thật ở <a href="/luyen-tap/quyet-dinh">trang luyện quyết định</a>: long, short hay đứng ngoài, và vì sao.' }
    ],
    keyPoints: [
      'Fibonacci tính trên độ dài sóng, từ đỉnh swing gần nhất xuống. Nó là yếu tố cộng thêm, không thay được vùng hỗ trợ hợp lệ.',
      'Mô hình giá chỉ có nghĩa khi có nến đóng qua mức xác nhận, và mức đó thường là đáy swing bạn đã đánh dấu.',
      'D1 quyết định hướng, H4 quyết định vùng, nến kích hoạt quyết định thời điểm. Khung nhỏ không được phủ quyết khung lớn.',
      'Dừng lỗ luôn theo cấu trúc H4, kể cả khi vào bằng H1. Bản vào bằng H1 chưa được backtest.',
      'Không đổi khung giữa chừng để tìm lý do vào hoặc giữ lệnh.'
    ],
    practice: [
      'Trên BTCUSDT Perpetual D1, tính Fibonacci cho sóng từ đáy 15/09/2026 (74.909,4) tới đỉnh 21/09/2026 (87.385,1), rồi đối chiếu với công cụ Fibonacci trên biểu đồ. Đáp số: 38,2% là 82.619,4; 50% là 81.147,3; 61,8% là 79.675,1.',
      'Nếu bạn tin một mô hình giá nào đó, tìm 5 lần xuất hiện liên tiếp của nó trên D1, kể cả những lần thất bại. Ghi mức xác nhận, có nến đóng qua không, và giá có tới mục tiêu đo được không. Xong khi có tỷ lệ 5 lần, không chỉ những lần đẹp.'
    ],
    quiz: [
      { q: 'Sóng tăng từ 2.500 lên 3.500 (giả định). Mức Fibonacci thoái lui 61,8% nằm ở đâu?', options: ['3.118', '2.882', '3.000', '2.163'], answer: 1, explain: 'Độ dài sóng 1.000. Mức 61,8% = 3.500 − 1.000 × 0,618 = 2.882. 3.118 là cộng 618 từ đáy (2.500 + 618), tức chính là mức 38,2%; 3.000 là mức 50%; 2.163 là nhân nhầm giá đỉnh với tỷ lệ (3.500 × 0,618) thay vì nhân độ dài sóng.' },
      { q: 'Giá lùi về 2.900, nơi Fibonacci 61,8% trùng EMA 50 H4. Quanh đó không có vùng nào đủ 2 đáy swing hay kháng cự vừa bị phá (giả định). Vùng này đạt chưa?', options: ['Đạt, vì có hai yếu tố trùng nhau', 'Đạt, vì 61,8% là mức mạnh nhất', 'Chưa đạt, vì thiếu vùng hợp lệ', 'Chưa đạt, vì cần RSI dưới 30'], answer: 2, explain: 'Vùng hợp lệ là điều kiện bắt buộc. Fibonacci và EMA chỉ là yếu tố cộng thêm, cộng bao nhiêu cũng không thay được. Không mức Fibonacci nào mạnh hơn mức khác theo quy luật, và RSI không nằm trong điều kiện vùng.' },
      { q: 'Nhãn D1 của ETH là giảm. Trên H4 giá chạm một vùng hỗ trợ hợp lệ, trên H1 vừa có nến nhấn chìm tăng. Bạn chỉ giao dịch Spot. Làm gì?', options: ['Mua, vì vùng H4 và tín hiệu H1 đều đã đủ', 'Mua nửa khối lượng, vì hai trên ba khung ủng hộ', 'Mở M15 để tìm điểm mua có dừng lỗ ngắn hơn', 'Không mua, vì khung định hướng D1 đang giảm'], answer: 3, explain: 'D1 quyết định hướng. Hai khung nhỏ đồng ý với nhau không phủ quyết được D1, vì đây không phải bỏ phiếu. Vào nửa khối lượng vẫn là vào sai điều kiện. Mở thêm M15 là đổi khung để tìm lý do.' },
      { q: 'Vai phải đang hình thành nhưng giá chưa phá đường viền cổ. Điều nào đúng?', options: ['Chưa hoàn thành; chưa có tín hiệu bán, chỉ theo dõi', 'Mô hình đã hoàn thành, nên bán khống ngay để có giá tốt', 'Mục tiêu đo từ đầu xuống đường viền cổ đã chắc chắn sẽ đạt', 'Nên mua thêm vì vai phải thấp hơn đầu'], answer: 0, explain: 'Vai đầu vai chỉ hoàn thành khi nến đóng dưới đường viền cổ. Bán sớm là đoán trước. Mục tiêu đo được không bao giờ chắc chắn. Vai phải thấp hơn đầu là một đỉnh thấp hơn, tức cảnh báo cho lệnh mua, không phải lý do mua thêm.' }
    ],
    sources: [
      { title: 'Fibonacci Retracements', url: 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/chart-annotation-tools/fibonacci-retracements', note: 'StockCharts ChartSchool, tiếng Anh' },
      { title: 'Head and Shoulders Top', url: 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/chart-patterns/head-and-shoulders-top', note: 'StockCharts ChartSchool, tiếng Anh' },
      { title: 'Symmetrical Triangle', url: 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/chart-patterns/symmetrical-triangle', note: 'StockCharts ChartSchool, tiếng Anh' },
      { title: 'A Beginner’s Guide to Classical Chart Patterns', url: 'https://www.binance.com/en/academy/articles/a-beginners-guide-to-classical-chart-patterns', note: 'Binance Academy, tiếng Anh' },
      { title: 'Elder Impulse System (khung tuần định hướng cho tín hiệu khung ngày)', url: 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/chart-types/elder-impulse-system', note: 'StockCharts ChartSchool, tiếng Anh' }
    ],
    updated: '2026-12'
  }
};

export default lessons;
