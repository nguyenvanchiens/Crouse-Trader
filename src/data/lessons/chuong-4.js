const lessons = {
  'c4-b1': {
    duration: 10,
    level: 'Cơ bản',
    summary: 'DCA là mua định kỳ một số tiền cố định. Bài này chỉ cách tính giá vốn trung bình, khi nào DCA có ích và vì sao nó không cứu được đồng coin đi về 0.',
    goals: [
      'Hiểu DCA là gì và nó khác mua một lần (lump sum) ở điểm nào',
      'Tự tính được giá vốn trung bình sau nhiều lần mua',
      'Viết được một kế hoạch DCA có điều kiện: mua gì, bao nhiêu, bao lâu, khi nào dừng và bán ra thế nào'
    ],
    blocks: [
      { type: 'h', text: 'DCA là gì và vì sao nhiều người cần nó' },
      { type: 'p', text: 'DCA (dollar-cost averaging, mua trung bình giá định kỳ) là cách mua một <strong>số tiền cố định</strong> vào một tài sản theo <strong>lịch cố định</strong>, ví dụ 100 USDT mỗi tuần hoặc 2 triệu đồng mỗi tháng, bất kể giá đang lên hay xuống. Bạn không cố đoán đáy. Bạn chỉ làm đúng lịch.' },
      { type: 'p', text: 'Vì số tiền mỗi lần bằng nhau, khi giá thấp bạn mua được nhiều đơn vị hơn, khi giá cao bạn mua được ít hơn. Kết quả là giá vốn trung bình của bạn thường thấp hơn trung bình cộng các mức giá bạn đã mua. Đây không phải phép màu, chỉ là toán học.' },
      { type: 'p', text: 'Lợi ích lớn nhất của DCA không nằm ở con số. Nó nằm ở hành vi. Người từng thua lỗ vì cảm tính thường mắc hai lỗi: mua dồn khi giá đang tăng nóng vì sợ lỡ (FOMO) và bán tháo khi giá giảm vì hoảng. Một lịch mua cố định, tốt nhất là tự động, cắt bớt cả hai lỗi này.' },
      { type: 'figure', name: 'dca', caption: 'Mua cùng một số tiền mỗi kỳ: giá thấp mua được nhiều đơn vị hơn, nên giá vốn trung bình bị kéo xuống.' },
      { type: 'analogy', text: 'DCA giống việc đổ xăng mỗi tuần 500.000 đồng. Tuần xăng rẻ bạn được nhiều lít hơn, tuần xăng đắt được ít lít hơn. Bạn không cần đoán hôm nào xăng rẻ nhất, và cũng không bao giờ phải đổ cả năm một lần vào đúng ngày giá cao nhất.' },

      { type: 'h', text: 'Tính giá vốn trung bình: ví dụ 6 lần mua' },
      { type: 'formula', title: 'Giá vốn trung bình', expr: 'Giá vốn trung bình = Tổng số tiền đã bỏ ra ÷ Tổng số đơn vị đã mua', vars: [['Tổng số tiền', 'Cộng tất cả các lần mua (nên cộng cả phí)'], ['Tổng số đơn vị', 'Cộng số coin nhận được ở mỗi lần = Số tiền lần đó ÷ Giá lần đó']], note: 'Không lấy trung bình cộng các mức giá. Cách đó chỉ đúng khi mỗi lần bạn mua cùng một số lượng coin, không phải cùng một số tiền.' },
      { type: 'calc', title: 'DCA 100 USDT mỗi tháng vào BTC trong 6 tháng (giá giả định, bỏ qua phí)', rows: [
        ['Tháng 1: giá 80.000', '100 ÷ 80.000 = 0,001250 BTC'],
        ['Tháng 2: giá 72.000', '100 ÷ 72.000 ≈ 0,001389 BTC'],
        ['Tháng 3: giá 64.000', '100 ÷ 64.000 ≈ 0,001563 BTC'],
        ['Tháng 4: giá 70.000', '100 ÷ 70.000 ≈ 0,001429 BTC'],
        ['Tháng 5: giá 85.000', '100 ÷ 85.000 ≈ 0,001176 BTC'],
        ['Tháng 6: giá 76.000', '100 ÷ 76.000 ≈ 0,001316 BTC'],
        ['Tổng tiền và tổng BTC', '600 USDT; ≈ 0,008122 BTC'],
        ['Giá vốn trung bình', '600 ÷ 0,008122 ≈ 73.871 USDT'],
        ['So với trung bình cộng 6 mức giá', '(80.000 + 72.000 + 64.000 + 70.000 + 85.000 + 76.000) ÷ 6 = 74.500'],
        ['Giá trị ở giá 76.000', '0,008122 × 76.000 ≈ 617,29 USDT']
      ], result: 'Giá vốn trung bình khoảng 73.871, thấp hơn trung bình cộng 74.500. Ở giá 76.000 danh mục lãi khoảng 17,29 USDT, tức +2,88%, dù giá cuối kỳ vẫn thấp hơn giá lần mua đầu tiên.' },
      { type: 'tool', name: 'dca', note: 'Nhập lại 6 mức giá ở trên để tự kiểm tra, sau đó thử kịch bản giá giảm liên tục để thấy giới hạn của DCA.' },
      { type: 'callout', tone: 'tip', title: 'Đừng quên phí', text: 'Với khoản mua nhỏ, phí có thể ăn đáng kể. Phí 0,1% mỗi lần trên 100 USDT là 0,1 USDT, không lớn. Nhưng nếu bạn mua qua kênh có phí cố định hoặc chênh lệch giá mua bán cao, chia nhỏ quá mức (mua mỗi ngày 5 USDT) có thể tốn hơn lợi ích. Chọn tần suất tuần hoặc tháng là đủ.' },

      { type: 'h', text: 'DCA so với mua một lần' },
      { type: 'p', text: 'Nếu bạn đang có sẵn một khoản tiền lớn, câu hỏi thật sự là: đổ hết ngay hay chia ra mua dần? Nghiên cứu của Vanguard trên thị trường cổ phiếu ở nhiều khu vực, giai đoạn 1976–2022, cho thấy mua một lần thắng cách chia làm 3 phần mua trong 3 tháng ở khoảng <strong>61,6% đến 73,7% số trường hợp</strong> (so sánh lợi nhuận trên các giai đoạn 1 năm cuộn liên tiếp; tỷ lệ khác nhau theo từng thị trường). Thời gian chia nhỏ càng dài, mua một lần càng hay thắng hơn. Lý do: thị trường đó có xu hướng tăng dài hạn, nên chờ đợi thường nghĩa là mua ở giá cao hơn. Ngược lại, trong những kịch bản xấu nhất, chia nhỏ giúp lỗ ít hơn một chút.' },
      { type: 'callout', tone: 'warn', title: 'Đó là dữ liệu cổ phiếu, không phải crypto', text: 'Kết quả của Vanguard dựa trên chỉ số cổ phiếu đa dạng hóa, vốn có xu hướng tăng dài hạn. Crypto biến động mạnh hơn nhiều, lịch sử ngắn hơn, và phần lớn altcoin không có xu hướng tăng dài hạn nào cả. Đừng mang con số này áp nguyên sang crypto.' },
      { type: 'table', head: ['Tiêu chí', 'Mua một lần', 'DCA'], rows: [
        ['Phù hợp khi', 'Đã có khoản tiền lớn, chịu được biến động ngay', 'Có thu nhập đều, muốn tích lũy dần'],
        ['Rủi ro thời điểm', 'Cao: có thể mua đúng đỉnh', 'Thấp hơn: giá vốn trải trên nhiều mốc'],
        ['Khi giá tăng đều', 'Thường lãi nhiều hơn', 'Lãi ít hơn vì mua sau ở giá cao'],
        ['Khi giá giảm rồi hồi', 'Chịu lỗ sâu hơn trong lúc giảm', 'Giá vốn được kéo xuống'],
        ['Tác động tâm lý', 'Dễ hối hận, dễ bán hoảng', 'Dễ giữ kỷ luật hơn']
      ] },
      { type: 'p', text: 'Với người đi làm, câu hỏi này thường không đặt ra: bạn nhận lương mỗi tháng, nên mua định kỳ từ phần tiền nhàn rỗi mỗi tháng chính là DCA tự nhiên. Điều cần quyết định là mua <em>cái gì</em> và <em>điều kiện nào thì dừng</em>.' },

      { type: 'h', text: 'DCA không cứu được đồng coin đi về 0' },
      { type: 'p', text: 'Đây là hiểu lầm nguy hiểm nhất. Nhiều người nghĩ: cứ giá giảm là mua thêm, giá vốn thấp dần, rồi sẽ có ngày về bờ. Điều này chỉ đúng nếu giá <strong>quay lại</strong> trên giá vốn. Nếu tài sản chết dần, giá vốn giảm nhưng giá thị trường giảm nhanh hơn.' },
      { type: 'calc', title: 'DCA 100 USDT mỗi tháng vào một altcoin suy tàn (giá giả định)', rows: [
        ['Giá 6 tháng', '1,00 → 0,60 → 0,35 → 0,20 → 0,10 → 0,05 USDT'],
        ['Số token mua được', '100 + 166,67 + 285,71 + 500 + 1.000 + 2.000 = 4.052,38 token'],
        ['Giá vốn trung bình', '600 ÷ 4.052,38 ≈ 0,1481 USDT'],
        ['Giá trị ở giá 0,05', '4.052,38 × 0,05 ≈ 202,62 USDT, lỗ khoảng 66%'],
        ['Nếu giá tiếp tục về 0,01', '4.052,38 × 0,01 ≈ 40,52 USDT, lỗ khoảng 93%']
      ], result: 'Giá vốn đã giảm từ 1,00 xuống 0,1481, trông rất "đẹp", nhưng tài khoản vẫn mất gần hết. DCA chỉ trung bình hóa giá mua, không tạo ra giá trị cho tài sản.' },
      { type: 'callout', tone: 'risk', title: 'DCA vào tài sản sai = mất tiền có kỷ luật', text: 'Terra/LUNA sụp đổ tháng 5/2022 là ví dụ: ai "mua thêm để hạ giá vốn" khi LUNA lao dốc đều mất gần như toàn bộ. Rất nhiều altcoin sau mỗi chu kỳ không bao giờ quay lại đỉnh cũ. Trước khi DCA, hãy hỏi: nếu giá giảm 80% và không hồi trong 3 năm, tôi có chịu được không?' },
      { type: 'p', text: 'Cũng đừng nhầm DCA với "gồng lỗ rồi bình quân giá". DCA là kế hoạch lập <em>trước</em>, với số tiền cố định và tài sản đã chọn kỹ. Bình quân giá xuống trong một lệnh giao dịch ngắn hạn đã sai là phản ứng cảm tính <em>sau</em> khi thua, thường làm lệnh lỗ phình to. Các module Toán rủi ro và Futures nói kỹ vì sao không được làm vậy với lệnh có dừng lỗ.' },

      { type: 'h', text: 'Chọn tài sản và viết kế hoạch DCA có điều kiện' },
      { type: 'p', text: 'DCA hợp lý nhất với tài sản có khả năng tồn tại lâu dài, thanh khoản cao và không phụ thuộc vào một đội ngũ nhỏ. Đây không phải lời khuyên mua coin cụ thể: bạn tự lọc bằng danh sách dưới đây. Dòng về FDV dùng lại bài [[c1-b2]]: FDV là vốn hóa tính trên toàn bộ token sẽ có. FDV gấp nhiều lần vốn hóa nghĩa là còn rất nhiều token chờ ra thị trường. Cách đọc sâu một dự án nằm ở bài [[c3-b1]].' },
      { type: 'checklist', key: 23, title: 'Tài sản có đủ điều kiện để DCA không?', doneText: 'Tài sản này qua được vòng lọc. Bước tiếp theo là viết kế hoạch, chưa phải mua.', waitText: 'Thiếu một dòng thì không đưa vào kế hoạch DCA.', items: [
        'Đã giao dịch từ 4 năm và từng giảm hơn 70% mà mạng vẫn chạy',
        'Giao dịch trên nhiều sàn lớn, spread cặp USDT dưới 0,1%',
        'FDV ÷ vốn hóa dưới 1,5: phần lớn token đã lưu hành',
        'Bạn giải thích được trong 2 câu vì sao nó còn giá trị sau 5 năm',
        'Không có tỷ trọng quá lớn trong danh mục (xem bài [[c4-b4]])'
      ] },
      { type: 'steps', items: [
        { title: 'Chốt số tiền', text: 'Chỉ dùng tiền nhàn rỗi sau khi đã có quỹ dự phòng. Ví dụ: 2 triệu đồng mỗi tháng, tương đương 10% thu nhập.' },
        { title: 'Chốt lịch', text: 'Ngày cố định, ví dụ ngày 5 hằng tháng. Dùng tính năng mua định kỳ tự động nếu nền tảng hợp pháp bạn dùng có hỗ trợ, để không phải "quyết định" mỗi lần.' },
        { title: 'Chốt thời hạn', text: 'DCA có ý nghĩa với kỳ hạn dài, ví dụ 24–48 tháng. Nếu bạn cần tiền trong 6 tháng tới, đừng DCA vào crypto.' },
        { title: 'Chốt điều kiện dừng', text: 'Viết điều kiện mà người khác cũng kiểm tra được. Ví dụ: hai sàn lớn gỡ niêm yết; mạng ngừng tạo khối quá 24 giờ; dự án bị hack mà không bồi hoàn; tỷ trọng vượt trần đã đặt ở bài [[c4-b4]]. Điều kiện xảy ra thì ngừng mua ngay, không đợi giá hồi.' },
        { title: 'Chốt cách bán', text: 'Kế hoạch không có đường ra thì chưa xong. Hai cách đơn giản: trong 6 tháng cuối, mỗi tháng bán 1/6 số coin; hoặc chỉ bán phần vượt tỷ trọng mỗi lần tái cân bằng. Riêng khi điều kiện dừng là dự án hỏng, bán hết.' },
        { title: 'Ghi sổ và xem lại theo quý', text: 'Ghi mỗi lần mua: ngày, giá, số lượng, phí. Mỗi quý tính lại giá vốn. Không kiểm tra giá mỗi giờ.' }
      ] },
      { type: 'scenario', title: 'Giá giảm 20% trong tháng', setup: 'Oanh và Sơn cùng DCA được 4 tháng. Tháng này thị trường giảm 20%, mạng xã hội tràn ngập tin xấu.', bad: 'Sơn hoảng, bán hết để "cắt lỗ". Tháng sau giá hồi, Sơn sợ lỡ nên mua lại với số tiền gấp 3 lần kế hoạch, lấn vào tiền sinh hoạt. Giá vốn mới cao hơn giá vốn cũ.', good: 'Oanh mở lại danh sách điều kiện dừng: không sàn nào gỡ niêm yết, mạng vẫn chạy, tỷ trọng vẫn trong giới hạn. Oanh mua đúng 2 triệu vào ngày 5 như lịch và ghi sổ. Không tăng tiền, không bỏ kỳ.' },
      { type: 'callout', tone: 'note', title: 'Nhắc về pháp lý', text: 'Theo Nghị quyết 05/2025/NQ-CP, giao dịch tài sản mã hóa trong khuôn khổ thí điểm phải thực hiện bằng Đồng Việt Nam qua tổ chức được Bộ Tài chính cấp phép. Kế hoạch DCA dài hạn nên tính đến việc bạn sẽ mua và lưu ký ở đâu một cách hợp pháp. Xem bài [[c1-b6]] và luôn kiểm tra văn bản mới nhất.' }
    ],
    keyPoints: [
      'DCA là mua một số tiền cố định theo lịch cố định, giúp giảm quyết định theo cảm xúc.',
      'Giá vốn trung bình = Tổng tiền ÷ Tổng số đơn vị, không phải trung bình cộng các mức giá.',
      'Với tiền có sẵn, mua một lần thường thắng DCA trên thị trường cổ phiếu (Vanguard: 61,6–73,7% số trường hợp), nhưng DCA giảm rủi ro mua đúng đỉnh.',
      'DCA không cứu được tài sản giảm về 0: giá vốn thấp không có nghĩa là có lãi.',
      'Kế hoạch DCA phải có số tiền, lịch, thời hạn, điều kiện dừng kiểm tra được và cách bán, viết ra từ trước.'
    ],
    practice: [
      'Mở <a href="https://coinmarketcap.com/historical/20211107/">bảng xếp hạng ngày 07/11/2021 của CoinMarketCap</a>, lấy 5 đồng đứng ở các hạng chẵn từ 22 tới 30 (bấm Load More nếu chưa thấy; gặp stablecoin thì lấy đồng kế tiếp). Tra giá hôm nay của từng đồng và tính phần trăm thay đổi. Xong khi bạn có đủ 5 con số và trả lời được: mấy đồng trong 5 còn cao hơn giá năm 2021?',
      'Hỏi nơi bạn định mua: phí mỗi lần mua, chênh lệch giá mua và bán, có mua định kỳ tự động không. Xong khi bạn tính được chi phí cho một kỳ mua 2 triệu đồng.'
    ],
    quiz: [
      {
        q: 'Bạn DCA 3 lần, mỗi lần 300 USDT, ở giá 100, 50 và 150 (giả định). Giá vốn trung bình là bao nhiêu?',
        options: ['100', '75', 'Khoảng 116,7', 'Khoảng 81,8'],
        answer: 3,
        explain: 'Số đơn vị: 3 + 6 + 2 = 11. Giá vốn = 900 ÷ 11 ≈ 81,8. 100 là trung bình cộng ba mức giá, chỉ đúng khi mua cùng số lượng. 75 là tính nhầm lần mua ở 150 ra 3 đơn vị (tổng 12, 900 ÷ 12). 116,7 là lấy bình quân theo trọng số giá, (100 × 100 + 50 × 50 + 150 × 150) ÷ 300, ngược với DCA: giá thấp mới mua được nhiều đơn vị.'
      },
      {
        q: 'Một người DCA vào altcoin đã giảm 90% và nói: "Giá vốn của tôi giảm liên tục, sớm muộn sẽ lãi". Nhận định nào đúng?',
        options: ['Sai: giá vốn thấp chưa phải là lãi, giá có thể không bao giờ hồi', 'Đúng: kiên trì DCA đủ lâu thì chắc chắn sẽ có lãi trở lại', 'Đúng: giá vốn càng thấp thì khoản đầu tư càng an toàn, rủi ro càng nhỏ', 'Sai: DCA chỉ hiệu quả khi mua mỗi ngày thay vì mỗi tháng'],
        answer: 0,
        explain: 'DCA chỉ trung bình hóa giá mua. Nếu giá không quay lại trên giá vốn thì vẫn lỗ, thậm chí mất gần hết. Giá thị trường có thể giảm nhanh hơn giá vốn. Không có chiến lược nào "đảm bảo lãi", và tần suất mua hằng ngày không thay đổi bản chất vấn đề.'
      },
      {
        q: 'Bạn có sẵn 60 triệu đồng nhàn rỗi, phân vân mua BTC một lần hay chia 6 tháng. Nhận định nào đúng?',
        options: ['Chia 6 tháng thì chắc chắn lãi hơn mua một lần', 'Chia 6 tháng bớt rủi ro mua đỉnh, có thể lãi ít hơn', 'Mua một lần luôn tốt hơn, Vanguard đã chứng minh', 'Chờ giá giảm 20% rồi mua một lần là an toàn nhất'],
        answer: 1,
        explain: 'Chia nhỏ là đánh đổi: bớt rủi ro mua đúng đỉnh, nhưng nếu giá tăng đều thì lãi ít hơn. Vanguard đo trên cổ phiếu, mua một lần thắng khoảng 61,6–73,7% số trường hợp, không phải luôn luôn, và không đo crypto. Chờ giảm 20% là đoán thời điểm: giá có thể không về, hoặc về rồi giảm tiếp.'
      },
      {
        q: 'Kế hoạch DCA của bạn ghi điều kiện dừng: "hai sàn lớn gỡ niêm yết". Tuần này điều đó xảy ra, giá coin giảm 35%, và mai là ngày mua. Bạn làm gì?',
        options: ['Mua gấp đôi kỳ này, vì giá đang rẻ hơn 35%', 'Mua đúng lịch, vì kỷ luật là không bỏ kỳ nào', 'Ngừng mua, xử lý phần đang giữ theo kế hoạch', 'Chờ giá hồi về giá vốn rồi mới ngừng mua'],
        answer: 2,
        explain: 'Điều kiện dừng viết ra để dùng đúng lúc này. Kỷ luật là làm theo cả kế hoạch, gồm phần dừng, không chỉ phần mua. Giá rẻ hơn không sửa được luận điểm đã hỏng. Chờ về giá vốn là để giá mua cũ, thứ thị trường không quan tâm, quyết định thay bạn.'
      }
    ],
    sources: [
      { title: 'What Is Dollar-Cost Averaging (DCA)?', url: 'https://www.binance.com/en/academy/articles/dollar-cost-averaging-dca-explained', note: 'Binance Academy, tiếng Anh' },
      { title: 'The truth about cost averaging', url: 'https://www.vanguard.co.uk/professional/vanguard-365/financial-planning/financial-well-being/cost-averaging', note: 'Vanguard UK, nghiên cứu 1976–2022, tiếng Anh' },
      { title: 'Why Stablecoins Fail: An Economist’s Post-Mortem on Terra', url: 'https://www.richmondfed.org/publications/research/economic_brief/2022/eb_22-24', note: 'Federal Reserve Bank of Richmond, 2022, tiếng Anh' },
      { title: 'Toàn văn Nghị quyết 05/2025/NQ-CP', url: 'https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-quyet-so-5-2025-nq-cp-ve-trien-khai-thi-diem-thi-truong-tai-san-ma-hoa-tai-viet-nam-119250909184045221.htm', note: 'Cổng thông tin Chính phủ, 2025, tiếng Việt' }
    ],
    updated: '2026-12'
  },

  'c4-b2': {
    duration: 11,
    level: 'Trung cấp',
    summary: 'Chiến lược swing spot theo xu hướng: mua pullback và breakout-retest với điều kiện cụ thể, dừng lỗ theo cấu trúc, chốt lời từng phần, kèm một lệnh mẫu bằng số.',
    goals: [
      'Nhận diện hai setup swing spot: mua pullback trong xu hướng tăng và breakout-retest',
      'Viết được điều kiện vào lệnh rõ ràng, kiểm tra được bằng mắt trên biểu đồ',
      'Tính một lệnh hoàn chỉnh: vùng vào, dừng lỗ, 2 mục tiêu, khối lượng theo rủi ro 1%'
    ],
    blocks: [
      { type: 'h', text: 'Swing trading spot là gì' },
      { type: 'p', text: 'Swing trading (giao dịch theo sóng) là giữ lệnh từ vài ngày đến vài tuần để bắt một nhịp giá. Trên spot, bạn mua tài sản thật, không đòn bẩy, không bị thanh lý. Rủi ro lớn nhất là bạn tự giữ lệnh lỗ quá lâu, nên mọi lệnh vẫn cần dừng lỗ (stop loss).' },
      { type: 'p', text: 'Ý tưởng cốt lõi rất đơn giản: <strong>chỉ mua khi xu hướng khung lớn đang tăng</strong>, và mua ở chỗ rủi ro thấp, tức gần điểm mà nếu giá đi qua thì bạn biết mình sai. Bạn không mua ở đỉnh sóng, bạn chờ giá lùi lại. Bài này dùng D1 để định hướng, còn H4 lo cả vùng giá lẫn nến kích hoạt. Đó là bản rút gọn của bộ D1/H4/H1 ở bài [[c2-b7]], và cũng là bản phòng luyện dùng.' },
      { type: 'figure', name: 'trend-structure', caption: 'Xu hướng tăng là chuỗi đỉnh cao hơn (HH) và đáy cao hơn (HL). Swing spot chỉ mua trong cấu trúc này.' },
      { type: 'callout', tone: 'warn', title: 'Spot không có nghĩa là an toàn', text: 'Không đòn bẩy nghĩa là không bị thanh lý, nhưng altcoin vẫn có thể giảm 50–90%. Một lệnh spot không dừng lỗ có thể biến thành "đầu tư dài hạn bất đắc dĩ" và khóa vốn của bạn nhiều năm.' },
      { type: 'callout', tone: 'note', title: 'Hai setup dưới đây chưa chứng minh được lợi thế', text: 'Hệ mẫu ở bài [[c7-b1]], cùng ý tưởng theo xu hướng, cho trung bình +0,016R mỗi lệnh qua 455 lệnh, không hơn vào ngẫu nhiên. Bộ quy tắc của phòng luyện cho +0,085R qua 358 lệnh BTC, ETH, SOL 2020–2026, nhưng sai số chuẩn tới 0,095R nên chưa kết luận được gì. Hãy coi bài này là nơi học cách lập một lệnh có kiểm soát, rồi tự kiểm chứng trước khi dùng tiền thật.' },

      { type: 'h', text: 'Setup 1: mua pullback trong xu hướng tăng' },
      { type: 'p', text: 'Pullback (nhịp điều chỉnh) là đoạn giá lùi lại sau một sóng tăng, trước khi đi tiếp. Khi xu hướng còn nguyên, đáy của pullback cao hơn đáy trước. Mục tiêu của bạn là mua gần đáy mới đó, với dừng lỗ ngay dưới nó.' },
      { type: 'checklist', key: 7, title: 'Điều kiện vào lệnh pullback (phải đủ tất cả)', items: [
        'Bối cảnh: nhãn cấu trúc D1 là tăng và giá đóng D1 trên EMA 50',
        'Vùng: giá lùi về một vùng hỗ trợ hợp lệ, hoặc vùng kháng cự vừa bị phá lên (bài [[c2-b3]])',
        'Kích hoạt: nhịp lùi sâu từ 2 ATR(14) H4, rồi một nến H4 đóng trên đỉnh nến liền trước',
        'Dừng lỗ: dưới đáy nhịp lùi, trừ 0,3 × ATR(14) H4; khoảng dừng lỗ không quá 3 ATR',
        'R:R: từ giá vào tới đỉnh gần nhất còn ít nhất 2R',
        'Không dính danh sách cấm bên dưới'
      ] },
      { type: 'list', items: [
        '<strong>Danh sách cấm, phần tin tức:</strong> không mở lệnh từ 30 phút trước tới 30 phút sau tin lạm phát (CPI) và bảng lương Mỹ. Với ngày họp lãi suất của Fed (FOMC): chờ tới 30 phút sau khi họp báo bắt đầu. Bài [[c5-b9]] giải thích kỹ hơn.',
        '<strong>Danh sách cấm, phần tài khoản:</strong> không mở lệnh thứ ba, không để tổng rủi ro đang mở vượt 2R, và nghỉ hết ngày khi đã lỗ 2R hoặc thua 2 lệnh liên tiếp.',
        '<strong>Yếu tố cộng thêm, không bắt buộc:</strong> volume trung bình của nhịp lùi nhỏ hơn của sóng tăng; vùng trùng Fibonacci 38,2–61,8% hoặc EMA 20–50; nến kích hoạt là búa hoặc nhấn chìm tăng.'
      ] },
      { type: 'p', text: 'Thiếu một điều kiện thì không vào. Các lệnh "gần đủ" hãy ghi vào nhật ký như lệnh giả định, để sau 30 lệnh bạn biết việc bỏ qua chúng có lợi hay không. Điều kiện kích hoạt bắt bạn chờ giá quay lên thật, thay vì mua giữa lúc giá đang rơi.' },

      { type: 'h', text: 'Setup 2: phá vỡ và kiểm tra lại (breakout-retest)' },
      { type: 'p', text: 'Khi giá phá lên một vùng kháng cự, vùng đó có thể đổi vai trò thành hỗ trợ (bài [[c2-b3]]). Thay vì đuổi theo cây nến phá vỡ, bạn chờ giá quay lại kiểm tra (retest) vùng cũ rồi mới mua.' },
      { type: 'figure', name: 'breakout-retest', caption: 'Giá phá kháng cự, quay lại kiểm tra, vùng cũ giữ được và thành hỗ trợ. Điểm vào ở lần kiểm tra lại, dừng lỗ dưới đáy của nhịp retest.' },
      { type: 'list', ordered: true, items: [
        '<strong>Phá vỡ hợp lệ:</strong> nến H4 đóng ngoài vùng với volume từ 1,5 lần trung bình 20 nến liền trước. Thiếu volume thì nến H4 kế tiếp cũng phải đóng ngoài (bài [[c2-b4]]).',
        '<strong>Chờ retest:</strong> giá quay về vùng vừa phá trong vòng 30 nến H4 (5 ngày). Nếu giá chạy thẳng không quay lại, bạn bỏ lệnh. Không đuổi.',
        '<strong>Kích hoạt:</strong> như setup 1, nhịp lùi sâu từ 2 ATR và một nến H4 đóng trên đỉnh nến liền trước.',
        '<strong>Vào lệnh:</strong> đặt limit quanh giá đóng của nến kích hoạt. Lỡ giá thì chỉ vào khi từ giá mới tới mục tiêu vẫn còn ít nhất 2R.',
        '<strong>Hủy kịch bản:</strong> nến H4 đóng dưới cạnh dưới của vùng. Chưa vào thì bỏ, đã vào thì dừng lỗ lo phần còn lại.'
      ] },
      { type: 'scenario', title: 'ETH vừa phá kháng cự với nến tăng dài', setup: 'Giá phá vùng 2.900–2.950 (giả định), nến H4 tăng 5%, nhóm chat hô hào "lên 4.000".', bad: 'Yến mua market ngay ở đỉnh nến 3.080, không đặt dừng lỗ vì "phá vỡ rồi thì chỉ có lên". Giá quay về 2.900, Yến hoảng, bán lỗ, rồi nhìn giá đi lên lại.', good: 'Bảo đánh dấu vùng 2.900–2.950 và đặt cảnh báo giá. Giá quay về vùng, một nến H4 đóng trên đỉnh nến trước, Bảo mới vào ở 2.980 với dừng lỗ 2.840 và khối lượng theo rủi ro 1%. Nếu giá không quay lại, Bảo không có lệnh, và đó là kết quả đã tính trước.' },

      { type: 'h', text: 'Dừng lỗ theo cấu trúc và chốt lời từng phần' },
      { type: 'p', text: 'Dừng lỗ theo cấu trúc đặt ở nơi mà nếu giá tới đó, kịch bản của bạn không còn đúng. Với setup mua, đó là <strong>dưới đáy gần nhất</strong> của nhịp pullback hoặc nhịp retest, trừ thêm một khoảng đệm 0,3 × ATR(14) H4 (cho phép 0,2–0,5) để không bị một bóng nến ngắn quét. Không đặt đúng đáy, không đặt đúng số tròn. Bài [[c4-b3]] sẽ so sánh chi tiết cách đặt theo cấu trúc, theo % và theo ATR.' },
      { type: 'p', text: 'Khóa học dùng một cách quản lý duy nhất cho mọi lệnh:' },
      { type: 'list', items: [
        '<strong>Mục tiêu 1 (TP1):</strong> bán 50% ở 2R. Nếu đỉnh gần nhất còn chưa tới 2R thì lệnh này đã bị loại từ bước lập kế hoạch.',
        '<strong>Sau TP1:</strong> dời dừng lỗ của phần còn lại lên điểm hòa vốn, tức giá vào cộng phí hai chiều (0,2% trên Spot). Trong điều kiện bình thường, phần còn lại khó lỗ thêm ngoài phí. Nhưng đây không phải bảo đảm: nếu giá nhảy cóc (gap) hoặc sập rất nhanh qua mức dừng lỗ, lệnh có thể khớp thấp hơn giá vào, còn lệnh stop-limit thì có thể không khớp.',
        '<strong>Mục tiêu 2 (TP2):</strong> bán 50% còn lại ở 3R hoặc vùng kháng cự kế tiếp trên D1, hoặc dùng dừng lỗ kéo theo cấu trúc (trailing stop, bài [[c4-b3]]).',
        '<strong>Hết giờ:</strong> 12 nến H4 (2 ngày) mà giá chưa từng chạm 1R thì đóng lệnh. Quy ước này giữ cho vốn không bị giam trong một lệnh đứng yên.'
      ] },
      { type: 'callout', tone: 'tip', title: 'R là gì', text: 'R là số tiền bạn chấp nhận mất nếu dừng lỗ bị chạm. Lãi 2R nghĩa là lãi gấp đôi số tiền đã rủi ro. Quy mọi lệnh về R giúp bạn so sánh lệnh to và lệnh nhỏ trên cùng một thước đo.' },

      { type: 'h', text: 'Một lệnh swing spot hoàn chỉnh bằng số' },
      { type: 'example', title: 'Bối cảnh (tất cả là giả định)', text: 'Tài khoản 1.000 USDT. ETH có nhãn tăng trên D1, giá trên EMA 50. Vùng kháng cự 2.900–2.950 bị phá bằng một nến H4 đóng ở 3.080 với volume gấp đôi trung bình 20 nến trước. Giá lên tới 3.290 rồi lùi. Ba ngày sau khi phá vỡ, đáy nhịp lùi là 2.870 và một nến H4 đóng ở 2.975, trên đỉnh nến liền trước. ATR(14) H4 là 60. Không có tin lớn, không có lệnh nào đang mở. Phí Spot 0,1% mỗi chiều.' },
      { type: 'calc', title: 'Lệnh mua ETH theo setup breakout-retest', rows: [
        ['Kiểm tra nhịp lùi', '(3.290 − 2.870) ÷ 60 = 7 ATR (từ 2 trở lên: đạt)'],
        ['Giá vào', 'Limit mua 2.980, sát trên giá đóng nến kích hoạt để khớp ngay'],
        ['Dừng lỗ', '2.870 − 30 = 2.840 (đệm 0,5 × ATR H4, vừa đủ nằm dưới cả đáy lẫn vùng)'],
        ['Khoảng dừng lỗ', '2.980 − 2.840 = 140 USDT, tức 2,3 ATR (không quá 3: đạt)'],
        ['R:R tới đỉnh gần nhất', '(3.290 − 2.980) ÷ 140 ≈ 2,2R (từ 2: đạt)'],
        ['Số tiền rủi ro (1% tài khoản)', '1.000 × 1% = 10 USDT'],
        ['Chi phí mỗi ETH khi thua', '140 + (2.980 + 2.840) × 0,1% = 145,82 USDT'],
        ['Khối lượng', '10 ÷ 145,82 ≈ 0,06858; làm tròn xuống 0,0685 ETH (≈ 204 USDT)'],
        ['TP1 (2R), bán một nửa', '2.980 + 2 × 140 = 3.260, dưới đỉnh 3.290; lãi 0,0342 × 280 ≈ 9,58 USDT'],
        ['TP2 (3R), bán nửa còn lại', '2.980 + 3 × 140 = 3.400; lãi 0,0342 × 420 ≈ 14,36 USDT'],
        ['Phí nếu chạm cả hai mục tiêu', 'Mua ≈ 0,20; bán TP1 ≈ 0,11; bán TP2 ≈ 0,12; tổng ≈ 0,43 USDT']
      ], result: 'Ba kết cục đã trừ phí: (1) Dừng lỗ trước TP1: mất khoảng 10 USDT, tức −1R. (2) Chạm TP1 rồi quay về hòa vốn: lãi khoảng 9,4 USDT, tức +0,9R. (3) Chạm cả hai mục tiêu: lãi khoảng 23,5 USDT, tức +2,35R.' },
      { type: 'p', text: 'Khối lượng được tính <em>từ</em> khoảng dừng lỗ và phí, đúng công thức ở bài [[c6-b1]], không phải từ cảm giác "mua 500 USDT cho đẹp". Dừng lỗ xa thì mua ít, dừng lỗ gần thì mua nhiều, còn số tiền rủi ro luôn là 10 USDT.' },
      { type: 'callout', tone: 'risk', title: 'Đặt dừng lỗ ngay sau khi khớp', text: 'Trên spot, hãy đặt dừng lỗ lên sàn ngay khi lệnh mua khớp, bằng lệnh OCO (bài [[c1-b4]]) để có cả chốt lời lẫn dừng lỗ. Lưu ý: trên Binance Spot, chân dừng lỗ của OCO là lệnh <strong>stop-limit</strong> (giá kích hoạt + giá limit), và stop-market của Spot cũng gửi lệnh có giới hạn trượt giá. Nếu giá lao qua mức limit, lệnh có thể không khớp và bạn vẫn ôm coin. Quy tắc gợi ý: đặt giá limit thấp hơn giá kích hoạt khoảng 0,5–1% với BTC/ETH (2–3% với altcoin thanh khoản mỏng). Với lệnh mẫu: kích hoạt 2.840, limit 2.825. Nếu khớp ở đúng 2.825, bạn mất khoảng 11 USDT thay vì 10. Muốn chặt chẽ thì tính khối lượng theo giá limit: 10 ÷ (155 + 5,8) ≈ 0,0621 ETH. Không "giữ dừng lỗ trong đầu": khi giá lao nhanh lúc bạn đang ngủ, dừng lỗ trong đầu không bảo vệ được gì.' },
      { type: 'steps', items: [
        { title: 'Trước khi vào', text: 'Ghi setup, lý do, giá vào, dừng lỗ, TP1, TP2, khối lượng vào sổ. Kiểm tra lịch tin và số lệnh đang mở.' },
        { title: 'Khi khớp', text: 'Đặt ngay 2 lệnh OCO, mỗi lệnh 0,0342 ETH (phí mua trừ vào ETH nên bạn nhận 0,06843). OCO 1 chốt lời 3.260, OCO 2 chốt lời 3.400. Cả hai kích hoạt dừng lỗ 2.840, giá limit 2.825.' },
        { title: 'Khi chạm TP1', text: 'OCO 1 khớp. Hủy OCO 2 và đặt lại ngay: chốt lời 3.400, kích hoạt dừng lỗ 2.986 (giá vào cộng phí hai chiều 0,2%), giá limit 2.971. Đừng để phần còn lại nằm không có dừng lỗ, dù chỉ vài phút.' },
        { title: 'Sau khi đóng lệnh', text: 'Ghi kết quả bằng R, chụp biểu đồ, ghi một điều làm đúng quy tắc và một điều sai quy tắc.' }
      ] },
      { type: 'p', text: 'Muốn tập trọn quy trình này mà không mất tiền, dùng <a href="/luyen-tap/phong-luyen">phòng luyện</a>: bạn chạy lệnh từng nến trên dữ liệu thật và máy đối chiếu với kế hoạch chuẩn.' }
    ],
    keyPoints: [
      'Swing spot chỉ mua khi nhãn D1 tăng và giá đóng D1 trên EMA 50, mua ở pullback hoặc retest, không đuổi nến.',
      'Phải đủ cả bối cảnh, vùng, kích hoạt, R:R và không dính danh sách cấm. Thiếu một điều kiện là bỏ lệnh và ghi như lệnh giả định.',
      'Dừng lỗ dưới đáy nhịp lùi, trừ 0,3 × ATR(14) H4 (cho phép 0,2–0,5), khoảng dừng lỗ không quá 3 ATR.',
      'Chốt 50% ở 2R, dời dừng lỗ về hòa vốn gồm phí, phần còn lại ở 3R hoặc theo cấu trúc. 12 nến H4 chưa chạm 1R thì đóng.',
      'Khối lượng = Số tiền rủi ro ÷ (khoảng dừng lỗ + phí hai chiều), làm tròn xuống. Rủi ro 0,5–1% vốn mỗi lệnh.'
    ],
    practice: [
      'Tính lại lệnh mẫu nếu dừng lỗ là 2.780. Đáp số: khoảng dừng lỗ 200, khối lượng 10 ÷ 205,76 → 0,0486 ETH, TP1 3.380, TP2 3.580. Tới đỉnh 3.290 chỉ còn 1,55R, nên bỏ lệnh.',
      'Trên Binance Spot, mở form OCO của ETH/USDT và điền thử lệnh mẫu mà không bấm gửi. Xong khi bạn chỉ ra được ô nào là giá chốt lời, ô nào là giá kích hoạt, ô nào là giá limit của chân dừng lỗ.'
    ],
    quiz: [
      {
        q: 'Tài khoản 1.000 USDT, rủi ro 1%. Bạn mua ở 3.000, dừng lỗ 2.800 (giả định). Khối lượng đúng là bao nhiêu?',
        options: ['0,5 ETH', '0,1 ETH', '0,05 ETH', '0,333 ETH'],
        answer: 2,
        explain: 'Rủi ro 10 USDT, khoảng cách 200 USDT/ETH, khối lượng = 10 ÷ 200 = 0,05 ETH (tính cả phí thì khoảng 0,0486). 0,1 ETH là rủi ro 2%; 0,333 ETH là dùng toàn bộ tài khoản (1.000 ÷ 3.000); 0,5 ETH vượt số dư.'
      },
      {
        q: 'Giá vừa phá kháng cự bằng một nến H4 tăng mạnh, bạn chưa có lệnh. Theo setup breakout-retest, bạn làm gì?',
        options: ['Đánh dấu vùng vừa phá, chờ giá lùi về và có nến kích hoạt rồi mới vào', 'Mua market ngay để không lỡ nhịp, vì phá vỡ bằng nến mạnh hiếm khi quay lại', 'Bán khống vì giá đã tăng quá nhiều trong một nến, dễ bị kéo ngược lại', 'Mua ngay, không đặt dừng lỗ vì nến H4 đóng trên kháng cự đã xác nhận phá vỡ'],
        answer: 0,
        explain: 'Setup yêu cầu chờ retest để vào ở chỗ rủi ro thấp; nếu giá không quay lại thì bỏ qua, không đuổi theo. Mua đuổi làm dừng lỗ xa và R:R xấu. Bán khống không phải spot và ngược xu hướng. Không đặt dừng lỗ là vi phạm quy tắc cơ bản.'
      },
      {
        q: 'Với lệnh mẫu trong bài (vào 2.980, dừng lỗ 2.840), giá chạm TP1 rồi quay về điểm hòa vốn. Kết quả cả lệnh là gì (bỏ qua phí)?',
        options: ['Lỗ 1R', 'Hòa vốn, vì giá về đúng điểm vào', 'Lãi 2,5R', 'Lãi khoảng 1R'],
        answer: 3,
        explain: 'Nửa lệnh bán ở 2R cho lãi 0,5 × 2R = 1R, nửa còn lại đóng ở hòa vốn. Tổng khoảng +1R (sau phí khoảng +0,9R). "Hòa vốn" là quên phần nửa lệnh đã chốt lãi ở TP1. Lỗ 1R chỉ xảy ra khi dừng lỗ bị chạm trước TP1; 2,5R khi chạm cả hai mục tiêu.'
      },
      {
        q: 'Bối cảnh, vùng và nến kích hoạt đều đạt. Giá vào 3.010, dừng lỗ theo cấu trúc 2.930, đỉnh gần nhất 3.130 (giả định). Bạn làm gì?',
        options: ['Vào lệnh, đặt chốt lời 3.170 để đủ 2R', 'Bỏ lệnh, vì tới đỉnh gần nhất chỉ 1,5R', 'Kéo dừng lỗ lên 2.950 để đạt R:R 1:2', 'Vào nửa khối lượng, vì R:R chưa đủ 1:2'],
        answer: 1,
        explain: 'Khoảng dừng lỗ 80, tới đỉnh gần nhất 120, tức 1,5R. Chốt lời 3.170 nằm sau đỉnh 3.130, nơi giá có thể bị chặn trước. Kéo dừng lỗ lên 2.950 làm R:R đẹp trên giấy nhưng đặt nó vào giữa nhịp lùi. Giảm khối lượng không làm R:R tốt hơn.'
      }
    ],
    sources: [
      { title: 'Support & Resistance', url: 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/support-and-resistance', note: 'StockCharts ChartSchool, tiếng Anh' },
      { title: 'A Short Lesson on R and R-multiple', url: 'https://vantharp.com/wp-content/uploads/2018/06/A_Short_Lesson_on_R_and_R-multiple.pdf', note: 'Van Tharp Institute, tiếng Anh' },
      { title: 'How to Use Spot Trailing Stop Order?', url: 'https://www.binance.com/en/support/faq/how-to-use-spot-trailing-stop-order-339635f6260d43c5aefa4c3c921728ec', note: 'Binance Support, tiếng Anh' },
      { title: 'Different Order Types in Spot Trading', url: 'https://www.binance.com/en/support/faq/different-order-types-in-spot-trading-8a2973eef1de429dbfad38ab878aa3eb', note: 'Binance Support, tiếng Anh: OCO gồm một lệnh limit và một lệnh stop-limit' }
    ],
    updated: '2026-12'
  },

  'c4-b3': {
    duration: 10,
    level: 'Trung cấp',
    summary: 'Viết trading plan cho một lệnh trước khi bấm nút: điểm vô hiệu, dừng lỗ theo cấu trúc/%/ATR, mục tiêu theo vùng, trailing stop và quy tắc không dời dừng lỗ ra xa.',
    goals: [
      'Viết được kế hoạch một lệnh đầy đủ trước khi vào lệnh',
      'Xác định điểm vô hiệu (invalidation) và đặt dừng lỗ theo 3 cách: cấu trúc, %, ATR',
      'Quản lý lệnh đang chạy bằng trailing stop mà không bao giờ dời dừng lỗ ra xa'
    ],
    blocks: [
      { type: 'h', text: 'Vì sao phải viết kế hoạch trước khi vào lệnh' },
      { type: 'p', text: 'Trước khi vào lệnh, bạn còn tỉnh táo. Sau khi vào lệnh, mỗi nến đỏ đều kéo cảm xúc. Kế hoạch giao dịch (trading plan) cho một lệnh là bản cam kết bạn viết lúc còn tỉnh, để lúc bị cảm xúc kéo thì chỉ việc làm theo. Nếu không viết ra được, bạn chưa có lệnh, bạn chỉ có một cảm giác.' },
      { type: 'p', text: 'Một kế hoạch tốt trả lời 5 câu: <strong>Vì sao vào? Vào ở đâu? Sai ở đâu? Chốt ở đâu? Bao nhiêu tiền?</strong> Thứ tự quan trọng: bạn xác định chỗ sai (dừng lỗ) trước, rồi mới tính khối lượng. Không làm ngược lại.' },
      { type: 'figure', name: 'trade-plan', caption: 'Một kế hoạch lệnh: điểm vào, dừng lỗ ở điểm vô hiệu, các mục tiêu 1R/2R/3R.' },
      { type: 'steps', items: [
        { title: '1. Bối cảnh', text: 'Nhãn D1, giá đóng so với EMA 50, vùng giá đang xét, lịch tin 48 giờ tới. Ví dụ: "Nhãn D1 tăng, giá trên EMA 50, đang lùi về vùng hỗ trợ 78.300–79.200, không có CPI hay FOMC trong 2 ngày".' },
        { title: '2. Setup và điều kiện vào', text: 'Tên setup (pullback hoặc breakout-retest) và nến kích hoạt cụ thể. Ví dụ: "Nến H4 đóng trên 79.950, đỉnh của nến liền trước".' },
        { title: '3. Điểm vô hiệu và dừng lỗ', text: 'Giá nào chứng minh bạn sai. Dừng lỗ đặt ngoài đó một khoảng đệm. Ghi luôn loại lệnh: trên Binance Spot, chân dừng lỗ của OCO là stop-limit, giá limit thấp hơn giá kích hoạt 0,5–1% với BTC, ETH và 2–3% với altcoin mỏng (bài [[c4-b2]]). Giá lao qua mức limit thì lệnh có thể không khớp.' },
        { title: '4. Mục tiêu', text: 'TP1 ở 2R, TP2 theo vùng kháng cự kế tiếp. Kiểm tra: từ giá vào tới đỉnh hoặc vùng kháng cự gần nhất phải còn ít nhất 2R.' },
        { title: '5. Khối lượng', text: 'Số tiền rủi ro ÷ (khoảng dừng lỗ + phí hai chiều), làm tròn xuống theo bước của sàn (bài [[c6-b1]]).' },
        { title: '6. Quản lý lệnh', text: 'Chốt 50% ở 2R rồi dời phần còn lại về hòa vốn. Dời sớm hơn chỉ khi lệnh đã đạt 1R và đã có đáy swing mới cao hơn giá vào. Sau 12 nến H4 chưa chạm 1R thì đóng.' },
        { title: '7. Ghi sổ sau lệnh', text: 'Kết quả bằng R, có làm đúng kế hoạch không, ảnh chụp biểu đồ.' }
      ] },

      { type: 'h', text: 'Điểm vô hiệu: dừng lỗ bắt đầu từ câu hỏi "sai ở đâu"' },
      { type: 'p', text: 'Điểm vô hiệu (invalidation point) là mức giá mà khi đi tới đó, lý do vào lệnh của bạn không còn đúng. Với lệnh mua pullback, lý do là "đáy cao hơn đang hình thành". Nếu giá thủng đáy đó, cấu trúc HL bị phá, lý do biến mất. Vậy điểm vô hiệu là ngay dưới đáy đó.' },
      { type: 'p', text: 'Dừng lỗ không phải "mức lỗ tôi chịu được". Mức lỗ chịu được quyết định <em>khối lượng</em>. Còn vị trí dừng lỗ do <em>thị trường</em> quyết định. Nhầm hai thứ này là lỗi phổ biến: người ta đặt dừng lỗ gần chỉ vì muốn mua nhiều, rồi bị quét bởi nhiễu thông thường.' },
      { type: 'callout', tone: 'tip', title: 'Thêm vùng đệm', text: 'Ngay dưới các đáy dễ thấy thường có nhiều lệnh dừng lỗ, một bóng nến ngắn là đủ quét. Đặt dừng lỗ dưới điểm vô hiệu thêm 0,3 × ATR(14) H4 (cho phép 0,2–0,5), và tránh đúng số tròn như 80.000 hay 3.000.' },

      { type: 'h', text: 'Ba cách đặt dừng lỗ: cấu trúc, phần trăm, ATR' },
      { type: 'p', text: 'ATR (Average True Range, biên độ thực trung bình) đo biên độ dao động trung bình mỗi nến, mặc định 14 kỳ. Bạn đã dùng nó từ bài [[c2-b3]]; đây là cách nó được tính. True Range là giá trị lớn nhất trong ba số: Cao − Thấp, |Cao − Đóng cửa trước|, |Thấp − Đóng cửa trước|. ATR chỉ đo biến động, <strong>không cho biết hướng</strong>.' },
      { type: 'formula', title: 'ATR (Wilder)', expr: 'ATR hiện tại = [(ATR trước × 13) + TR hiện tại] ÷ 14', vars: [['TR', 'True Range = lớn nhất của (Cao − Thấp), |Cao − Đóng cửa trước|, |Thấp − Đóng cửa trước|'], ['14', 'Số kỳ mặc định']], note: 'ATR là số tuyệt đối theo giá, nên không so sánh trực tiếp giữa BTC và một altcoin giá 0,5 USDT. Muốn so thì dùng ATR% = ATR ÷ Giá.' },
      { type: 'p', text: 'Luôn dùng ATR của chính khung bạn vào và quản lý lệnh. Lệnh của khóa vào theo H4 nên dùng ATR H4. ATR D1 lớn gấp khoảng 3 lần; lấy nhầm nó làm đệm thì dừng lỗ xa một cách vô ích.' },
      { type: 'calc', title: 'So sánh 3 cách đặt dừng lỗ cho cùng một lệnh (giả định, chưa tính phí)', rows: [
        ['Bối cảnh', 'Tài khoản 1.000 USDT, rủi ro 1% = 10 USDT. Mua BTC ở 80.000. Đáy nhịp lùi 78.200. ATR(14) H4 = 800.'],
        ['Theo cấu trúc', '78.200 − 0,3 × 800 = 77.960; khoảng 2.040 (2,55 ATR); khối lượng 10 ÷ 2.040 ≈ 0,0049 BTC ≈ 392 USDT'],
        ['Theo % (5%)', '80.000 × 0,95 = 76.000; khoảng 4.000 (5 ATR); khối lượng 0,0025 BTC = 200 USDT'],
        ['Theo % (2%)', '80.000 × 0,98 = 78.400; khoảng 1.600 (2 ATR); khối lượng 0,00625 BTC = 500 USDT'],
        ['Theo ATR (3 × ATR)', '80.000 − 3 × 800 = 77.600; khoảng 2.400; khối lượng ≈ 0,00417 BTC ≈ 333 USDT']
      ], result: 'Cả bốn cách đều rủi ro đúng 10 USDT, nhưng khối lượng khác nhau. Dừng lỗ 2% ở 78.400 nằm TRÊN đáy 78.200: giá có thể chạm dừng lỗ mà đáy vẫn giữ, bạn bị loại dù ý tưởng chưa sai.' },
      { type: 'table', head: ['Cách đặt', 'Ưu điểm', 'Nhược điểm', 'Khi nào dùng'], rows: [
        ['Theo cấu trúc', 'Gắn với lý do vào lệnh; sai là biết ngay', 'Cần đọc biểu đồ; đáy rõ dễ bị quét nếu thiếu vùng đệm', 'Mặc định cho swing pullback và retest'],
        ['Theo % cố định', 'Đơn giản, nhanh', 'Không liên quan đến thị trường; dễ quá gần hoặc quá xa', 'Chỉ làm giới hạn tối đa, ví dụ "không bao giờ quá 8%"'],
        ['Theo ATR', 'Tự điều chỉnh theo biến động; hợp khi không có đáy rõ', 'Có thể không trùng điểm vô hiệu cấu trúc', 'Kiểm tra vùng đệm, trailing stop, thị trường biến động mạnh']
      ] },
      { type: 'p', text: 'Cách làm thực dụng: dùng cấu trúc làm chính, dùng ATR để tính đệm và để kiểm tra. Khoảng dừng lỗ quá 3 ATR thì bỏ lệnh. Dưới 1 ATR thì xem lại, vì một nến bình thường cũng đủ chạm. Nếu dừng lỗ theo cấu trúc làm R:R dưới 1:2, bỏ lệnh chứ không kéo dừng lỗ lại gần.' },
      { type: 'tool', name: 'position-size', note: 'Đặt phí bằng 0, nhập tài khoản 1.000, rủi ro 1%, giá vào 80.000 và lần lượt 4 mức dừng lỗ để khớp bảng. Sau đó đặt phí 0,1% (Spot): khối lượng thật phải nhỏ hơn.' },

      { type: 'h', text: 'Mục tiêu theo vùng và dừng lỗ kéo theo (trailing stop)' },
      { type: 'p', text: 'Mục tiêu chốt lời nên đặt theo <strong>vùng kháng cự thật</strong> trên biểu đồ: đỉnh cũ, vùng giá từng đảo chiều nhiều lần. Đặt lệnh bán hơi thấp hơn vùng một chút, vì nhiều người cũng bán ở đó và giá có thể không chạm tới mép trên. Sau đó kiểm tra R:R. Nếu tới vùng kháng cự gần nhất chưa đủ 2R, bỏ lệnh. Đừng đặt mục tiêu ở phía sau vùng đó để có đủ 2R trên giấy.' },
      { type: 'p', text: 'Khi lệnh đã lãi, dừng lỗ kéo theo giúp giữ lợi nhuận mà vẫn để lệnh chạy. Có ba cách phổ biến:' },
      { type: 'list', items: [
        '<strong>Kéo theo cấu trúc:</strong> mỗi khi H4 xác nhận một đáy swing mới cao hơn, dời dừng lỗ lên dưới đáy đó, trừ 0,3 ATR. Đây là cách khóa học dùng.',
        '<strong>Chandelier Exit</strong> (Charles Le Beau): dừng lỗ lệnh mua = Đỉnh cao nhất 22 kỳ − 3 × ATR(22). Ví dụ giả định trên D1: đỉnh cao nhất 88.000, ATR 2.400 → 88.000 − 7.200 = 80.800.',
        '<strong>Trailing stop của sàn:</strong> Binance spot cho đặt trailing theo % (trailing delta 0,1% đến 20%) và giá kích hoạt. Tiện nhưng % cố định không theo biến động, nên chọn % dựa trên ATR% của tài sản.'
      ] },
      { type: 'callout', tone: 'note', title: 'Dời dừng lỗ lên chỉ theo quy tắc', text: 'Dời dừng lỗ về hòa vốn quá sớm cũng là một lỗi: lệnh bị quét ở giá vào rồi chạy tiếp. Chỉ có hai lúc được dời: sau khi đã chốt 50% ở 2R, hoặc khi lệnh đã đạt 1R VÀ H4 vừa xác nhận một đáy swing cao hơn giá vào. Mới đạt 1R mà chưa có đáy mới thì để yên.' },

      { type: 'h', text: 'Quy tắc sắt: không bao giờ dời dừng lỗ ra xa' },
      { type: 'p', text: 'Dừng lỗ chỉ được đi một chiều: về phía có lợi cho bạn. Dời dừng lỗ ra xa khi giá sắp chạm là cách phổ biến nhất biến một lệnh lỗ nhỏ thành một lệnh lỗ lớn.' },
      { type: 'calc', title: 'Chi phí của việc dời dừng lỗ (giả định, tiếp ví dụ trên)', rows: [
        ['Kế hoạch ban đầu', 'Mua 0,0049 BTC ở 80.000, dừng lỗ 77.960, rủi ro ≈ 10 USDT = 1R'],
        ['Giá về 78.050, bạn dời dừng lỗ xuống 75.000', 'Rủi ro mới: 0,0049 × (80.000 − 75.000) = 24,5 USDT'],
        ['Nếu dừng lỗ mới bị chạm', 'Lỗ ≈ 2,45R thay vì 1R']
      ], result: 'Một lần dời dừng lỗ biến lệnh 1R thành 2,45R. Để bù một lần như vậy, bạn cần hơn hai lệnh thắng 1R nữa. Làm vài lần, một chuỗi thua bình thường thành mức sụt giảm rất khó phục hồi (bài [[c6-b3]]).' },
      { type: 'callout', tone: 'risk', title: 'Dừng lỗ bị chạm là kế hoạch đang chạy đúng', text: 'Lệnh chạm dừng lỗ không có nghĩa bạn làm sai. Nó nghĩa là kịch bản bị vô hiệu và bạn mất đúng số tiền đã chấp nhận. Mất tiền thật sự bắt đầu khi bạn gỡ dừng lỗ, dời ra xa, hoặc mua thêm để bình quân giá.' },
      { type: 'scenario', title: 'Giá chỉ còn cách dừng lỗ 0,5%', setup: 'Lệnh mua BTC ở 80.000, dừng lỗ 77.960. Giá xuống 78.350 lúc 23 giờ.', bad: 'Hạnh nghĩ "chỉ là quét thanh khoản thôi", kéo dừng lỗ xuống 75.000, rồi gỡ hẳn. Sáng hôm sau giá 74.000, lỗ gần 3R, và Hạnh quyết định "giữ dài hạn".', good: 'Kiên không đụng vào lệnh. Dừng lỗ khớp ở khoảng 77.930, lỗ 1R cộng chút trượt giá. Kiên ghi sổ, chờ setup tiếp theo. Nếu giá hồi lại và cấu trúc mới đủ điều kiện, lập kế hoạch lệnh mới từ đầu.' },
      { type: 'checklist', key: 26, title: 'Kiểm tra trước khi bấm nút', items: [
        'Đã viết đủ 7 mục của kế hoạch',
        'Dừng lỗ dưới điểm vô hiệu, trừ 0,3 × ATR(14) H4, khoảng dừng lỗ không quá 3 ATR',
        'Từ giá vào tới kháng cự gần nhất còn ít nhất 2R',
        'Khối lượng tính từ số tiền rủi ro, đã gồm phí, làm tròn xuống',
        'Sẽ đặt lệnh dừng lỗ trên sàn ngay khi khớp',
        'Chấp nhận mất đúng 1R mà không cần "gỡ"'
      ] }
    ],
    keyPoints: [
      'Kế hoạch một lệnh trả lời: vì sao vào, vào ở đâu, sai ở đâu, chốt ở đâu, bao nhiêu tiền.',
      'Vị trí dừng lỗ do điểm vô hiệu của thị trường quyết định; số tiền chấp nhận mất quyết định khối lượng.',
      'Dừng lỗ theo cấu trúc là chính, đệm 0,3 × ATR(14) H4, khoảng dừng lỗ không quá 3 ATR.',
      'Tới kháng cự gần nhất chưa đủ 2R thì bỏ lệnh; không kéo dừng lỗ lại gần, không đẩy mục tiêu ra xa để có R:R đẹp.',
      'Dừng lỗ chỉ được dời về phía có lợi: sau khi chốt 50% ở 2R, hoặc khi đã đạt 1R và có đáy swing mới cao hơn giá vào.'
    ],
    practice: [
      'Trên BTCUSDT Perpetual H4, đọc ATR(14) lúc nến cuối ngày 26/09/2026 (UTC) đóng, rồi lập dừng lỗ cho một lệnh mua giả định ở 84.403, đáy swing gần nhất 82.832, vốn 1.000 USDT, rủi ro 1%, phí 0,1%. Đáp số: ATR khoảng 775, dừng lỗ khoảng 82.600, khối lượng 0,00507 BTC.',
      'Mở lịch sử 10 lệnh gần nhất trên sàn (thật hoặc demo). Với mỗi lệnh ghi: có dừng lỗ lúc vào không, dừng lỗ có bị dời ra xa không, lỗ mấy R. Xong khi bạn đếm được số lệnh lỗ hơn 1,2R và lý do của từng lệnh.'
    ],
    quiz: [
      {
        q: 'Mua ở 3.000, đáy nhịp lùi 2.880, ATR(14) H4 = 100 (giả định). Dừng lỗ nào hợp lý nhất theo bài?',
        options: ['2.950, vì dừng lỗ gần thì lỗ ít và R:R đẹp hơn', '3.000, đặt hòa vốn ngay từ đầu để không thể lỗ', '2.700, cách đáy gần 2 ATR để không bao giờ bị quét', 'Khoảng 2.850: dưới đáy 2.880 thêm đệm 0,3 × ATR'],
        answer: 3,
        explain: 'Điểm vô hiệu là dưới đáy 2.880; đệm 0,3 × ATR của cùng khung vào lệnh là 30, cho 2.850. 2.950 nằm trên đáy, trong vùng nhiễu. 3.000 là giá vào, không có chỗ cho lệnh thở. 2.700 (cách đáy 180, gần 2 ATR) xa vô lý, làm khối lượng nhỏ và R:R xấu mà không gắn với cấu trúc; không mức dừng lỗ nào "không bao giờ bị quét".'
      },
      {
        q: 'Tài khoản 2.000 USDT, rủi ro 1%, mua ở 80.000, dừng lỗ 76.000 (giả định). Khối lượng là?',
        options: ['0,0025 BTC', '0,005 BTC', '0,01 BTC', '0,025 BTC'],
        answer: 1,
        explain: 'Rủi ro 20 USDT, khoảng cách 4.000, khối lượng = 20 ÷ 4.000 = 0,005 BTC (giá trị 400 USDT). 0,0025 là rủi ro 0,5%; 0,01 là rủi ro 2%; 0,025 là rủi ro 5%.'
      },
      {
        q: 'Đỉnh cao nhất 22 phiên là 3.600, ATR(22) = 90 (giả định). Mức Chandelier Exit cho lệnh mua là?',
        options: ['3.510', '3.420', '3.330', '3.870'],
        answer: 2,
        explain: 'Chandelier Exit lệnh mua = 3.600 − 3 × 90 = 3.330. 3.510 dùng 1 × ATR; 3.420 dùng 2 × ATR; 3.870 là cộng thay vì trừ. Với lệnh bán, công thức là đáy thấp nhất 22 kỳ + 3 × ATR.'
      },
      {
        q: 'Giá sắp chạm dừng lỗ. Hành động nào đúng với kế hoạch?',
        options: ['Để nguyên dừng lỗ; bị chạm thì ghi sổ, chờ setup mới', 'Dời dừng lỗ ra xa hơn một chút để "cho lệnh thở" qua vùng nhiễu', 'Gỡ dừng lỗ và mua thêm để hạ giá vốn, chờ giá hồi về điểm vào', 'Đóng lệnh sớm rồi mở lại gấp đôi khối lượng để gỡ nhanh'],
        answer: 0,
        explain: 'Dừng lỗ chỉ được dời về phía có lợi. Dời ra xa hoặc gỡ dừng lỗ làm rủi ro vượt 1R; mua thêm bình quân giá và gấp đôi khối lượng là hành vi gỡ gạc cảm tính.'
      }
    ],
    sources: [
      { title: 'Average True Range (ATR) and Average True Range Percent (ATRP)', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/average-true-range-atr-and-average-true-range-percent-atrp', note: 'StockCharts ChartSchool, tiếng Anh' },
      { title: 'Chandelier Exit', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-overlays/chandelier-exit', note: 'StockCharts ChartSchool, tiếng Anh' },
      { title: 'How to Use Spot Trailing Stop Order?', url: 'https://www.binance.com/en/support/faq/how-to-use-spot-trailing-stop-order-339635f6260d43c5aefa4c3c921728ec', note: 'Binance Support, tiếng Anh' },
      { title: 'A Short Lesson on R and R-multiple', url: 'https://vantharp.com/wp-content/uploads/2018/06/A_Short_Lesson_on_R_and_R-multiple.pdf', note: 'Van Tharp Institute, tiếng Anh' }
    ],
    updated: '2026-12'
  },

  'c4-b4': {
    duration: 9,
    level: 'Trung cấp',
    summary: 'Chia vốn theo nhóm rủi ro, đo thiệt hại khi các coin rơi cùng lúc, tái cân bằng theo ngưỡng, và giữ stablecoin sao cho một sự cố không cuốn hết.',
    goals: [
      'Xây một bảng phân bổ vốn có giới hạn rõ cho từng nhóm tài sản',
      'Tái cân bằng danh mục theo lịch hoặc theo ngưỡng, tính được lệnh cần làm',
      'Nhận diện rủi ro của stablecoin và nơi lưu ký, không dùng tiền vay hay tiền sinh hoạt'
    ],
    blocks: [
      { type: 'h', text: 'Bắt đầu từ số tiền được phép mất' },
      { type: 'p', text: 'Trước khi chia BTC bao nhiêu, altcoin bao nhiêu, câu hỏi đầu tiên là: <strong>tổng số tiền đưa vào crypto là bao nhiêu?</strong> Câu trả lời phải là số tiền mà nếu giảm 70–80%, cuộc sống của bạn vẫn bình thường: không trễ tiền nhà, không ảnh hưởng học phí con, không phải vay để bù.' },
      { type: 'list', ordered: true, items: [
        'Có quỹ dự phòng bằng tiền gửi, đủ chi tiêu ít nhất 3–6 tháng, nằm ngoài crypto.',
        'Trả xong các khoản nợ lãi cao (thẻ tín dụng, vay tiêu dùng) trước khi đầu tư.',
        'Chỉ phần tiền nhàn rỗi còn lại mới được cân nhắc cho crypto, và chỉ một phần của nó.'
      ] },
      { type: 'callout', tone: 'risk', title: 'Không dùng tiền vay, không dùng tiền sinh hoạt', text: 'Tiền vay có lãi và có hạn trả. Khi thị trường giảm, bạn bị buộc phải bán ở đáy để trả nợ, đúng lúc tệ nhất. Tiền sinh hoạt cũng vậy: khi cần tiền, bạn không chọn được giá. Crypto từng giảm hơn 70% từ đỉnh trong các chu kỳ trước. Vay để "all-in" là con đường nhanh nhất từ thua lỗ sang nợ nần.' },

      { type: 'h', text: 'Phân bổ theo nhóm tài sản và khẩu vị rủi ro' },
      { type: 'p', text: 'Chia danh mục crypto thành các nhóm theo mức rủi ro. Nhóm càng nhỏ, thanh khoản càng mỏng, biến động càng mạnh và xác suất về gần 0 càng cao. Tỷ trọng tối đa cho mỗi nhóm nên giảm dần theo mức rủi ro.' },
      { type: 'table', head: ['Nhóm', 'Thận trọng', 'Cân bằng', 'Chấp nhận rủi ro cao'], rows: [
        ['BTC', '50%', '45%', '35%'],
        ['ETH', '15%', '20%', '20%'],
        ['Altcoin vốn hóa lớn (top 20)', '0–5%', '10%', '20%'],
        ['Altcoin nhỏ, token mới', '0%', '0–5%', 'Tối đa 10%'],
        ['Stablecoin (tiền mặt chờ cơ hội)', '30–35%', '20–25%', '15%'],
        ['Tỷ trọng tối đa một altcoin', '2%', '3%', '5%']
      ] },
      { type: 'callout', tone: 'warn', title: 'Chỉ là minh họa, không phải khuyến nghị', text: 'Bảng trên chỉ minh họa cách tư duy theo nhóm và giới hạn. Nó không phải lời khuyên đầu tư, không phù hợp với mọi người, và không nói gì về việc tài sản nào sẽ tăng. Bạn tự quyết định dựa trên tài chính, kỳ hạn và khả năng chịu lỗ của mình.' },
      { type: 'p', text: '<strong>Stablecoin là một vị thế, không phải "tiền để không".</strong> Giữ 20–30% ở stablecoin cho bạn ba thứ: giảm biến động của cả danh mục, có sẵn vốn khi một setup đủ điều kiện xuất hiện (bài [[c4-b2]]), và không phải bán tài sản khác ở giá xấu. Người luôn giữ 100% coin thường hết tiền đúng lúc thị trường giảm sâu.' },

      { type: 'h', text: 'Tương quan: 10 altcoin không phải là đa dạng hóa' },
      { type: 'p', text: 'Tương quan (correlation) đo mức các tài sản cùng lên cùng xuống. Phần lớn altcoin có tương quan cao với BTC và với nhau, nhất là khi thị trường giảm mạnh: lúc đó gần như mọi thứ cùng rơi, và altcoin thường rơi sâu hơn BTC. Mua 10 altcoin khác nhau thường chỉ là mua 10 lần cùng một rủi ro.' },
      { type: 'example', title: 'Hai danh mục cùng 1.000 USDT (giả định)', text: 'Danh mục A: 10 altcoin, mỗi đồng 100 USDT. Danh mục B: 45% BTC, 20% ETH, 10% chia đều 4 altcoin (mỗi đồng 2,5%, dưới trần 3% của cột cân bằng), 25% stablecoin. Giả sử một đợt giảm chung, BTC −30%, ETH −40%, altcoin trung bình −60%. A còn khoảng 400 USDT. B còn 450 × 0,7 + 200 × 0,6 + 100 × 0,4 + 250 = 315 + 120 + 40 + 250 = 725 USDT, và vẫn còn 250 USDT stablecoin để hành động theo kế hoạch.' },
      { type: 'list', items: [
        'Đếm rủi ro theo nhóm, không đếm theo số lượng coin.',
        'Các altcoin cùng "câu chuyện" (cùng hệ sinh thái, cùng lĩnh vực) được tính như một vị thế.',
        'Lệnh swing đang mở cũng là một phần danh mục: tối đa 2 lệnh cùng lúc, tổng rủi ro không quá 2R (bài [[c6-b1]]). Hai lệnh mua altcoin mở cùng lúc gần như là một lệnh 2R.'
      ] },

      { type: 'h', text: 'Tái cân bằng danh mục' },
      { type: 'p', text: 'Theo thời gian, tài sản tăng mạnh sẽ chiếm tỷ trọng lớn hơn kế hoạch, làm rủi ro danh mục trôi đi mà bạn không để ý. Vanguard minh họa: một danh mục 60% cổ phiếu, 40% trái phiếu không tái cân bằng từ 2003 đến 2022 sẽ trôi lên khoảng 80% cổ phiếu. Tái cân bằng (rebalancing) là bán bớt phần vượt, mua bù phần thiếu để quay về tỷ trọng mục tiêu.' },
      { type: 'list', items: [
        '<strong>Theo lịch:</strong> kiểm tra và tái cân bằng định kỳ, ví dụ mỗi quý.',
        '<strong>Theo ngưỡng:</strong> chỉ tái cân bằng khi một nhóm lệch khỏi mục tiêu quá mức định sẵn, ví dụ ±5 điểm phần trăm.',
        '<strong>Kết hợp:</strong> kiểm tra theo lịch, nhưng chỉ làm khi vượt ngưỡng. Vanguard nhận thấy tái cân bằng quá dày thì tốn phí, quá thưa thì rủi ro trôi xa.'
      ] },
      { type: 'calc', title: 'Tái cân bằng sau một quý (giả định)', rows: [
        ['Mục tiêu', 'BTC 50%, ETH 20%, altcoin 10%, stablecoin 20% trên 1.000 USDT'],
        ['Ban đầu', 'BTC 500; ETH 200; altcoin 100; stablecoin 200'],
        ['Biến động trong quý', 'BTC +40%, ETH +20%, altcoin −30%, stablecoin 0%'],
        ['Giá trị mới', 'BTC 700; ETH 240; altcoin 70; stablecoin 200; tổng 1.210'],
        ['Tỷ trọng mới', 'BTC 57,9%; ETH 19,8%; altcoin 5,8%; stablecoin 16,5%'],
        ['Lệch so với mục tiêu', 'BTC +7,9 điểm; ETH −0,2; altcoin −4,2; stablecoin −3,5'],
        ['Nhóm vượt ngưỡng ±5 điểm', 'Chỉ có BTC. Mục tiêu mới: 1.210 × 50% = 605 USDT'],
        ['Lệnh cần làm', 'Bán 700 − 605 = 95 USDT BTC, chuyển sang stablecoin'],
        ['Kiểm tra', 'BTC 605 (50%); ETH 240 (19,8%); altcoin 70 (5,8%); stablecoin 295 (24,4%); tổng vẫn 1.210, không nhóm nào lệch quá 5 điểm']
      ], result: 'Chỉ cần một lệnh. Lỗi hay gặp: lấy mục tiêu trên tổng cũ, tức bán về 500 thay vì 605. Phải tính trên tổng mới 1.210.' },
      { type: 'callout', tone: 'warn', title: 'Tái cân bằng không phải bình quân giá vô điều kiện', text: 'Mua bù một altcoin vừa giảm 30% chỉ hợp lý khi lý do nắm giữ nó vẫn đúng. Nếu dự án đã hỏng (xem bài [[c3-b1]]), hãy loại nó khỏi danh mục thay vì mua thêm. Mỗi lần bán cũng phát sinh phí và, khi giao dịch qua tổ chức được cấp phép tại Việt Nam, thuế TNCN 0,1% trên giá chuyển nhượng theo Thông tư 32/2026/TT-BTC.' },
      { type: 'scenario', title: 'BTC tăng mạnh, chiếm 65% danh mục', setup: 'Kế hoạch BTC 50%. Sau một sóng tăng, BTC chiếm 65%, mạng xã hội bàn chuyện đỉnh mới.', bad: 'Thư chuyển nốt stablecoin vào BTC vì "đang lên", danh mục thành 85% BTC. Một đợt điều chỉnh 25% làm cả danh mục giảm hơn 20%, và Thư không còn tiền mặt để làm gì.', good: 'Tới ngày kiểm tra, Toàn thấy lệch +15 điểm, vượt ngưỡng 5 điểm. Toàn bán phần vượt về 50% và đưa vào stablecoin. Không đoán đỉnh, chỉ làm theo quy tắc đã viết.' },

      { type: 'h', text: 'Rủi ro của stablecoin và nơi lưu ký' },
      { type: 'p', text: 'Stablecoin được thiết kế để giữ giá 1 USD, nhưng "ổn định" không có nghĩa là "không rủi ro". Có ba rủi ro chính:' },
      { type: 'list', items: [
        '<strong>Mất neo (depeg) vì thiết kế:</strong> UST của Terra là stablecoin thuật toán, không có tài sản dự trữ đầy đủ. Theo Fed Richmond, lúc đỉnh UST có khoảng 18 tỷ USD lưu hành; tháng 5/2022 UST mất neo từ ngày 7–8. Giá trên Binance xuống khoảng 0,60 USD sáng 10/5 và 0,22 USD chiều 11/5 giờ Việt Nam, còn nguồn cung LUNA bị in thêm khoảng 80 lần, từ 0,4 tỷ lên 32 tỷ token chỉ trong 10–12/5.',
        '<strong>Rủi ro tài sản dự trữ và tổ chức phát hành:</strong> ngay cả stablecoin có dự trữ bằng tiền mặt cũng có thể mất neo tạm thời. Theo Chainalysis, rạng sáng 11/3/2023, USDC xuống khoảng 0,87 USD sau khi Circle cho biết có 3,3 tỷ USD, khoảng 8% dự trữ, gửi tại ngân hàng Silicon Valley Bank vừa sụp đổ.',
        '<strong>Rủi ro nơi lưu ký:</strong> stablecoin để trên sàn phụ thuộc vào sàn đó còn khả năng chi trả. FTX sụp đổ tháng 11/2022 cho thấy tài sản trên sàn có thể bị đóng băng bất kể đó là coin gì.'
      ] },
      { type: 'callout', tone: 'risk', title: 'Đừng dồn "tiền mặt" vào một chỗ', text: 'Không giữ toàn bộ phần stablecoin ở một loại stablecoin duy nhất hay một sàn duy nhất. Tránh stablecoin thuật toán hoặc stablecoin trả "lãi" cao bất thường; theo Fed Richmond, nền tảng Anchor từng hứa lãi 19,5%/năm cho người gửi UST, và đó là thứ hút tiền vào trước khi sụp. Viết sẵn phương án: nếu một stablecoin bạn giữ xuống dưới 0,98 USD trên sàn lớn và chưa rõ lý do, đổi phần đó sang loại khác hoặc sang tiền đồng, không chờ nó hồi. Mức 0,98 là quy ước của khóa. Phần tiền dự phòng cho cuộc sống nên giữ bằng tiền đồng trong ngân hàng, không phải stablecoin.' },
      { type: 'callout', tone: 'note', title: 'Pháp lý Việt Nam', text: 'Nghị quyết 05/2025/NQ-CP yêu cầu giao dịch tài sản mã hóa trong khuôn khổ thí điểm bằng Đồng Việt Nam qua tổ chức được cấp phép. Nghị định 284/2026/NĐ-CP quy định phạt cá nhân 15–25 triệu đồng khi giao dịch không qua tổ chức được cấp phép, áp dụng sau 6 tháng kể từ khi tổ chức đầu tiên được cấp phép. Tới 26/12/2026 chưa tổ chức nào được cấp phép. Hãy kiểm tra quy định mới nhất trước khi lập kế hoạch lưu ký dài hạn (bài [[c1-b6]]).' },
      { type: 'checklist', key: 24, title: 'Kiểm tra danh mục mỗi quý', doneText: 'Danh mục đang đúng kế hoạch. Hẹn kiểm tra lại sau một quý.', waitText: 'Dòng nào chưa đạt là việc cần làm trước khi mở thêm lệnh mới.', items: [
        'Tổng tiền trong crypto vẫn là tiền được phép mất, không có tiền vay',
        'Quỹ dự phòng 3–6 tháng vẫn còn nguyên, ngoài crypto',
        'Không nhóm nào lệch quá ngưỡng tái cân bằng',
        'Không altcoin nào vượt tỷ trọng tối đa cho một đồng',
        'Stablecoin chia ít nhất 2 loại hoặc 2 nơi lưu ký',
        'Không quá 2 lệnh swing đang mở, tổng rủi ro không quá 2R'
      ] }
    ],
    keyPoints: [
      'Chỉ đưa vào crypto số tiền giảm 70–80% vẫn sống bình thường; tuyệt đối không dùng tiền vay hay tiền sinh hoạt.',
      'Phân bổ theo nhóm rủi ro với tỷ trọng tối đa rõ ràng; bảng mẫu chỉ là minh họa, không phải khuyến nghị.',
      'Altcoin tương quan cao với BTC và với nhau: đếm rủi ro theo nhóm, không đếm số coin. Tối đa 2 lệnh mở, tổng không quá 2R.',
      'Tái cân bằng: kiểm tra mỗi quý, chỉ chỉnh nhóm lệch quá 5 điểm, và luôn tính mục tiêu trên tổng giá trị mới.',
      'Stablecoin là một vị thế có rủi ro: mất neo (UST 5/2022, USDC 3/2023) và rủi ro nơi lưu ký (FTX 11/2022).'
    ],
    practice: [
      'Lập bảng danh mục hiện tại (hoặc giả định): giá trị, tỷ trọng, mục tiêu và độ lệch của từng nhóm. Đạt khi các tỷ trọng cộng đúng 100% và tổng tiền bán bằng tổng tiền mua.',
      'Với mỗi stablecoin bạn giữ, mở trang minh bạch của tổ chức phát hành và ghi: dự trữ gồm gì, ai xác nhận, báo cáo gần nhất ngày nào. Thêm một dòng: "nếu xuống dưới 0,98 USD, tôi sẽ …". Xong khi không còn ô trống.'
    ],
    quiz: [
      {
        q: 'Danh mục mục tiêu BTC 50%, stablecoin 50%, tổng 2.000 USDT. BTC tăng 50%, stablecoin giữ nguyên (giả định). Để về đúng mục tiêu, bạn cần làm gì?',
        options: ['Bán 250 USDT BTC sang stablecoin', 'Mua thêm 500 USDT BTC để giữ đà tăng', 'Bán 500 USDT BTC, tức đúng phần BTC vừa tăng thêm', 'Không làm gì vì BTC đang tăng, để lãi tiếp tục chạy'],
        answer: 0,
        explain: 'BTC từ 1.000 lên 1.500, tổng 2.500, mục tiêu mỗi phần 1.250. Bán 250 USDT BTC sang stablecoin. Mua thêm làm lệch nặng hơn; bán 500 là bán cả phần tăng, quên rằng mục tiêu tính trên tổng mới 2.500 (BTC còn 1.000, chỉ 40%); không làm gì để rủi ro trôi lên 60%.'
      },
      {
        q: 'Danh mục 1.000 USDT: BTC 50%, ETH 20%, altcoin 10%, stablecoin 20%. Một đợt giảm chung: BTC −30%, ETH −40%, altcoin −60% (giả định). Danh mục còn bao nhiêu?',
        options: ['510 USDT', '567 USDT', '710 USDT', '290 USDT'],
        answer: 2,
        explain: '500 × 0,7 + 200 × 0,6 + 100 × 0,4 + 200 = 350 + 120 + 40 + 200 = 710. 510 là quên cộng 200 stablecoin. 567 là lấy trung bình ba mức giảm (43,3%) áp lên cả danh mục. 290 là số tiền đã mất, không phải số còn lại.'
      },
      {
        q: 'Một nền tảng trả 18%/năm cho người gửi stablecoin thuật toán của họ. Bạn có 400 USDT tiền mặt chờ cơ hội. Cách nào hợp với bài?',
        options: ['Gửi một nửa, vì 18% bù được rủi ro mất neo', 'Không gửi; chia vào 2 loại có dự trữ, 2 nơi giữ', 'Gửi hết nhưng rút ngay khi giá xuống 0,98 USD', 'Không gửi; dồn hết vào một loại lớn nhất'],
        answer: 1,
        explain: 'UST từng trả 19,5%/năm rồi từ khoảng 1 USD xuống 0,22 USD trong khoảng 4 ngày. Lãi 18% một năm không bù được một lần mất gần hết. Canh 0,98 để rút không chắc kịp vì khi đó mọi người cùng rút. Dồn vào một loại, dù lớn, vẫn là một điểm hỏng duy nhất: USDC từng xuống 0,87 USD tháng 3/2023.'
      },
      {
        q: 'Bạn đang mở 2 lệnh mua altcoin trên Spot, mỗi lệnh rủi ro 1R. Một setup thứ ba vừa đủ mọi điều kiện trên biểu đồ. Bạn làm gì?',
        options: ['Vào với 1R, vì setup đã đủ mọi điều kiện', 'Vào với 0,5R, để tổng rủi ro chỉ là 2,5R', 'Vào với 1R, vì lệnh Spot không bị thanh lý', 'Không vào, vì đã đủ 2 lệnh và 2R đang mở'],
        answer: 3,
        explain: 'Giới hạn là 2 lệnh và 2R, setup đẹp không nới được giới hạn. 0,5R vẫn làm tổng thành 2,5R. Spot không bị thanh lý nhưng ba altcoin vẫn rơi cùng lúc, và ba lần dừng lỗ là 3R. Ghi lệnh thứ ba vào nhật ký như lệnh giả định.'
      }
    ],
    sources: [
      { title: 'When multi-asset investors should rebalance', url: 'https://www.vanguard.co.uk/professional/vanguard-365/investment-knowledge/portfolio-construction/when-multi-asset-investors-should-rebalance', note: 'Vanguard UK, tiếng Anh' },
      { title: 'Why Stablecoins Fail: An Economist’s Post-Mortem on Terra', url: 'https://www.richmondfed.org/publications/research/economic_brief/2022/eb_22-24', note: 'Federal Reserve Bank of Richmond, 2022, tiếng Anh' },
      { title: 'Crypto Market Reaction to Silicon Valley Bank and USDC Depeg', url: 'https://www.chainalysis.com/blog/crypto-market-usdc-silicon-valley-bank/', note: 'Chainalysis, 2023, tiếng Anh' },
      { title: 'Dữ liệu nến USTUSDT tháng 5/2022', url: 'https://data.binance.vision/data/spot/monthly/klines/USTUSDT/1d/USTUSDT-1d-2022-05.zip', note: 'Binance Data, file nén chứa giá theo ngày (UTC)' },
      { title: 'Toàn văn Nghị quyết 05/2025/NQ-CP', url: 'https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-quyet-so-5-2025-nq-cp-ve-trien-khai-thi-diem-thi-truong-tai-san-ma-hoa-tai-viet-nam-119250909184045221.htm', note: 'Cổng thông tin Chính phủ, 2025, tiếng Việt' }
    ],
    updated: '2026-12'
  }
};

export default lessons;
