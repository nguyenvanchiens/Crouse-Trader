const lessons = {
  'c5-b5': {
    duration: 12,
    level: 'Trung cấp',
    summary: 'Bối cảnh D1, vùng H4, nến kích hoạt và R:R: bốn điều kiện có số cụ thể để hai người cùng nhìn một biểu đồ ra cùng một quyết định.',
    goals: [
      'Kiểm tra một biểu đồ theo đúng thứ tự: bối cảnh D1, vùng H4, nến kích hoạt, rồi R:R',
      'Nhận ra setup pullback và breakout-retest bằng số đo, cho cả long lẫn short',
      'Xếp hạng A, B, C và chỉ vào lệnh hạng A',
      'Áp dụng danh sách cấm, kể cả khi biểu đồ trông hấp dẫn'
    ],
    blocks: [
      { type: 'p', text: 'Setup là một bộ điều kiện viết sẵn cho biết khi nào được vào lệnh. Điều kiện chưa đủ thì câu trả lời là <strong>không làm gì</strong>. Bài này đổi các từ như "vùng đẹp", "phá vỡ mạnh" thành con số, để bạn và một người khác nhìn cùng biểu đồ sẽ ra cùng quyết định.' },
      { type: 'callout', tone: 'risk', title: 'Đủ điều kiện không có nghĩa là có lợi thế', text: 'Setup cho bạn lý do vào lệnh và điểm sai rõ ràng; nó chưa chứng minh xác suất nghiêng về phía bạn. Quy tắc của <a href="/luyen-tap/phong-luyen">phòng luyện</a> khi chạy trên BTC, ETH, SOL 2020–2026 cho 358 lệnh, thắng 37%, trung bình +0,085R với sai số chuẩn 0,095R: chưa đủ để nói có lãi. Vì vậy hãy luyện trên Demo Trading, và chỉ dùng tiền thật khi qua cổng ở bài [[c7-b4]].' },

      { type: 'h', text: 'Khung 3 lớp: bối cảnh, vùng, kích hoạt' },
      { type: 'p', text: '<strong>D1 (nến ngày) cho hướng, H4 (nến 4 giờ) cho vùng và nến kích hoạt.</strong> Khung lớn quyết định hướng, khung nhỏ quyết định thời điểm. Các bước dưới đây viết cho long; short làm ngược lại.' },
      { type: 'figure', name: 'multi-timeframe', caption: 'Khung lớn cho biết hướng, khung nhỏ cho biết chỗ chờ và thời điểm. Tín hiệu khung nhỏ ngược D1 thì bỏ qua.' },
      { type: 'steps', items: [
        { title: 'Lớp 1: bối cảnh D1', text: 'Đỉnh hoặc đáy swing là nến có giá cao (thấp) hơn hẳn 2 nến mỗi bên (bài [[c2-b2]]). Nhãn <strong>tăng</strong> khi: đỉnh swing gần nhất cao hơn đỉnh trước, đáy swing gần nhất cao hơn đáy trước, và chưa có nến D1 nào đóng dưới đáy gần nhất. Được long khi nhãn là tăng và giá đóng D1 trên EMA 50. Nhãn không rõ, hoặc nhãn và EMA 50 trái nhau: đứng ngoài.' },
        { title: 'Lớp 2: vùng H4', text: 'Vùng hợp lệ có ít nhất 2 swing cùng loại, cách nhau từ 5 nến trở lên, và dày không quá 1 ATR(14) H4. ATR là biên độ dao động trung bình của nến, dạy ở bài [[c4-b3]]. Kháng cự cũ đã bị phá hợp lệ cũng dùng được làm hỗ trợ. Giá cách mép vùng quá 1 ATR là chưa ở trong vùng.' },
        { title: 'Lớp 3: nến kích hoạt H4', text: 'Sau một nhịp hồi sâu ít nhất 2 ATR(14) H4, có một nến H4 <strong>đã đóng trên đỉnh của nến liền trước</strong>. Râu nến vượt lên nhưng giá đóng thấp hơn thì chưa tính.' }
      ] },
      { type: 'p', text: 'Thứ tự là bắt buộc. Lỗi hay gặp là thấy một nến đẹp rồi mới đi tìm lý do ở D1: khi đó bạn luôn tìm được lý do.' },
      { type: 'figure', name: 'trend-structure', caption: 'Xu hướng tăng: đỉnh và đáy cao dần (HH/HL). Xu hướng giảm: đỉnh và đáy thấp dần (LH/LL). Đi ngang: không có chuỗi nào rõ.' },
      { type: 'more', title: 'Dùng nến H1 để vào sớm hơn', blocks: [{ type: 'p', text: 'Khi giá đã vào vùng H4, có người chờ một nến H1 đóng trên đỉnh gần nhất của nhịp hồi (phá vỡ cấu trúc khung nhỏ, viết tắt MSB). Cách này cho giá vào sớm hơn và nhiều lệnh hơn, nhưng cũng nhiều tín hiệu giả hơn. Khóa học chưa backtest bản H1. Nếu dùng, hãy ghi nó là một phiên bản riêng trong nhật ký, đừng trộn với lệnh kích hoạt H4.' }, { type: 'p', text: 'Hệ thống mẫu ở bài [[c7-b1]] dùng bộ lọc D1 hơi khác (thêm điều kiện EMA 20 nằm trên EMA 50 và vùng giữa hai đường EMA). Đó là phiên bản đã backtest riêng; bài này dạy bản đang dùng trong phòng luyện.' }] },

      { type: 'h', text: 'Setup 1: pullback theo xu hướng' },
      { type: 'p', text: 'Pullback là nhịp giá đi ngược tạm thời trong một xu hướng. Bạn chờ nhịp đó về vùng rồi vào theo hướng D1. Học setup này trước vì nó ít điều kiện phải phán đoán nhất, không phải vì dễ có lãi.' },
      { type: 'table', head: ['Thành phần', 'Quy tắc (ví dụ cho long; short làm ngược lại)'], rows: [
        ['Bối cảnh', 'D1 có nhãn tăng và giá đóng trên EMA 50.'],
        ['Vùng', 'Nhịp hồi trên H4 sâu ít nhất 2 ATR và về tới một vùng hợp lệ.'],
        ['Kích hoạt', 'Một nến H4 đã đóng trên đỉnh nến liền trước.'],
        ['Dừng lỗ', 'Đáy nhịp hồi trừ 0,3 ATR(14) H4. Khoảng dừng lỗ không quá 3 ATR. Cách tính chi tiết ở bài [[c5-b7]].'],
        ['Mục tiêu', 'Đỉnh gần nhất trên H4. Từ giá vào tới đó phải còn ít nhất 2R.'],
        ['Hủy setup', 'Nến D1 đóng dưới đáy swing gần nhất: nhãn tăng không còn.'],
        ['Lỗi thường gặp', 'Mua khi giá đang rơi mà chưa có nến đóng xác nhận.']
      ] },
      { type: 'calc', title: 'Pullback long BTC đạt đủ điều kiện (giả định, 1R = 10 USDT)', rows: [['Bối cảnh D1', 'Đáy 70.500 → đỉnh 80.200 → đáy 76.000 → đỉnh 84.000: đỉnh cao dần, đáy cao dần, giá đóng trên EMA 50'], ['Vùng H4', '79.600–80.400, dày 800 = 1 ATR; từng chặn giá hai lần rồi bị phá'], ['Nhịp hồi', '84.000 xuống 79.700, sâu 4.300 = 5,4 ATR'], ['Kích hoạt', 'Nến H4 đóng 80.750, trên đỉnh nến trước 80.600'], ['Dừng lỗ', '79.700 − 0,3 × 800 = 79.460; 1R = 80.750 − 79.460 = 1.290 (1,6 ATR)'], ['Vật cản gần nhất', '84.000, cách 3.250 = 2,5R: đạt'], ['Khối lượng', '10 ÷ (1.290 + 80 phí) = 0,0073, làm tròn xuống 0,007 BTC; chạm dừng lỗ mất 9,59 USDT']], result: 'Đủ bối cảnh, vùng, kích hoạt và R:R. Nếu không dính danh sách cấm thì đây là hạng A.' },
      { type: 'calc', title: 'Pullback short BTC đạt đủ điều kiện (giả định, 1R = 10 USDT)', rows: [['Bối cảnh D1', 'Đỉnh 58.000 → đáy 48.500 → đỉnh 53.500 → đáy 46.900: đỉnh thấp dần, đáy thấp dần, giá đóng dưới EMA 50'], ['Vùng H4', '48.400–49.000, dày 600 = 1 ATR; hỗ trợ cũ đã bị phá'], ['Nhịp hồi', '46.900 lên 48.950, cao 2.050 = 3,4 ATR'], ['Kích hoạt', 'Nến H4 đóng 48.500, dưới đáy nến trước 48.550'], ['Dừng lỗ', '48.950 + 0,3 × 600 = 49.130; 1R = 630 (1,05 ATR)'], ['Vật cản gần nhất', 'Đáy 46.900, cách 1.600 = 2,5R: đạt'], ['Khối lượng', '10 ÷ (630 + 49 phí) = 0,0147, làm tròn xuống 0,014 BTC; chạm dừng lỗ mất 9,50 USDT']], result: 'Quy tắc giống hệt long, chỉ đảo chiều. Rủi ro riêng của short nằm ở bài [[c5-b11]].' },

      { type: 'h', text: 'Setup 2: breakout-retest' },
      { type: 'p', text: 'Khi một kháng cự bị phá, nó có thể đổi vai thành hỗ trợ. Bạn không mua lúc giá vừa phá, mà chờ giá quay lại vùng đó (retest) và có nến kích hoạt.' },
      { type: 'list', items: ['<strong>Phá vỡ hợp lệ</strong>: nến H4 đóng ngoài vùng với volume từ 1,5 lần trung bình 20 nến liền trước. Nếu thiếu volume, nến H4 kế tiếp cũng phải đóng ngoài vùng.', '<strong>Phá vỡ giả</strong>: trong 3 nến H4 sau đó có một nến đóng lại vào trong vùng. Hủy kế hoạch.'] },
      { type: 'figure', name: 'breakout-retest', caption: 'Giá phá kháng cự, quay lại kiểm tra đúng vùng đó, kháng cự cũ đóng vai hỗ trợ. Điểm vào là lúc kiểm tra thành công, không phải lúc phá vỡ.' },
      { type: 'table', head: ['Thành phần', 'Breakout-retest cho long'], rows: [
        ['Bối cảnh', 'D1 có nhãn tăng và giá đóng trên EMA 50, như setup 1.'],
        ['Vùng', 'Kháng cự H4 có ít nhất 2 đỉnh swing, dày không quá 1 ATR, vừa bị phá hợp lệ.'],
        ['Kích hoạt', 'Giá lùi ít nhất 2 ATR từ đỉnh sau phá vỡ về vùng, rồi một nến H4 đóng trên đỉnh nến trước. Nhịp lùi nông hơn thì chưa vào.'],
        ['Dừng lỗ', 'Đáy của nhịp retest hoặc mép dưới của vùng, lấy mức thấp hơn, rồi trừ 0,3 ATR.'],
        ['Mục tiêu', 'Đỉnh vừa tạo sau phá vỡ, cách giá vào ít nhất 2R.'],
        ['Lỗi thường gặp', 'Đuổi mua ngay nến phá vỡ. Không có retest thì bỏ, không vào bù.']
      ] },
      { type: 'more', title: 'Setup 3, đảo chiều tại vùng D1: chỉ quan sát', blocks: [{ type: 'p', text: 'Đảo chiều là đánh ngược xu hướng đang chạy: ví dụ short khi giá tăng tới một kháng cự D1 lớn, có nến H4 bị từ chối tại vùng rồi giá đóng dưới đáy swing gần nhất. Theo lớp 1, D1 đang tăng thì không được short, nên setup này không bao giờ đạt hạng A.' }, { type: 'p', text: 'Trong khóa học, setup 3 chỉ để quan sát và ghi nhật ký. Mỗi lần thấy, ghi giá, điểm vô hiệu, vật cản gần nhất và kết quả sau 12 nến H4. Khi có ít nhất 30 lần ghi, bạn mới có dữ liệu để bàn tiếp.' }] },
      { type: 'h', text: 'Xếp hạng setup: chỉ vào hạng A' },
      { type: 'p', text: 'Trả lời bốn câu có hoặc không, viết ra trước khi bấm nút. Không có "gần đạt".' },
      { type: 'table', head: ['Điều kiện', 'Đạt khi'], rows: [
        ['1. Bối cảnh', 'Nhãn D1 cùng hướng lệnh và giá đóng D1 cùng phía EMA 50'],
        ['2. Vùng', 'Giá đang ở trong hoặc cách không quá 1 ATR một vùng H4 đã vẽ từ trước'],
        ['3. Kích hoạt', 'Nhịp hồi sâu từ 2 ATR và nến H4 kích hoạt đã đóng'],
        ['4. R:R', 'Từ giá vào tới vật cản gần nhất còn ít nhất 2R, khoảng dừng lỗ không quá 3 ATR']
      ] },
      { type: 'list', items: ['<strong>Hạng A</strong>: đạt cả bốn và không dính danh sách cấm. Được vào, rủi ro 0,5–1% vốn.', '<strong>Hạng B</strong>: thiếu đúng một. Không vào; ghi nhật ký xem nếu vào thì ra sao.', '<strong>Hạng C</strong>: thiếu từ hai, hoặc dính danh sách cấm. Bỏ qua.'] },
      { type: 'example', title: 'Chấm thử một lệnh short ETH (giả định)', text: 'D1 ETH có đỉnh và đáy thấp dần nhưng giá vừa đóng trên EMA 50: bối cảnh không đạt. Vùng kháng cự 3.080–3.120 có 3 đỉnh swing: đạt. Nến H4 vừa đóng dưới đáy nến trước sau nhịp hồi 3 ATR: đạt. Vào 3.050, dừng lỗ 3.140, hỗ trợ gần nhất 2.860: 190 ÷ 90 ≈ 2,1R: đạt. Thiếu một điều kiện nên là <strong>hạng B, không vào</strong>. Ba điều kiện tốt không bù được điều kiện còn thiếu.' },
      { type: 'checklist', key: 24, title: 'Checklist trước khi gọi một setup là hạng A', doneText: 'Setup hạng A. Bước tiếp theo: chọn loại lệnh và tính khối lượng.', waitText: 'Thiếu một mục thì không vào. Ghi nhật ký rồi chờ.', items: [
        'Tôi đã gắn nhãn D1 trước khi nhìn H4, và giá đóng D1 cùng phía EMA 50',
        'Giá đang ở một vùng H4 tôi vẽ từ trước, có ít nhất 2 swing, dày không quá 1 ATR',
        'Nhịp hồi sâu ít nhất 2 ATR và nến H4 kích hoạt đã đóng',
        'Tôi biết giá dừng lỗ: ngoài đáy (đỉnh) nhịp hồi 0,3 ATR, cách giá vào không quá 3 ATR',
        'Vật cản gần nhất cách giá vào ít nhất 2R',
        'Không dính dòng nào trong danh sách cấm bên dưới'
      ] },

      { type: 'h', text: 'Danh sách điều kiện KHÔNG vào lệnh' },
      { type: 'p', text: 'Chỉ cần dính một dòng là bỏ lệnh, dù bốn điều kiện đều đạt.' },
      { type: 'list', ordered: true, items: [
        '<strong>Giữa biên độ</strong>: giá cách mép vùng H4 gần nhất quá 1 ATR(14) H4.',
        '<strong>Quanh tin lớn</strong>: từ 30 phút trước tới 30 phút sau CPI và bảng lương Mỹ; với FOMC, từ 30 phút trước quyết định tới 30 phút sau khi họp báo bắt đầu (giờ Việt Nam ở bài [[c5-b6]]).',
        '<strong>Funding cực đoan</strong>: từ 0,05% mỗi 8 giờ thì không long mới; từ −0,05% trở xuống thì không short mới. Hợp đồng 4 giờ dùng ±0,025% (bài [[c5-b4]]).',
        '<strong>Chạm giới hạn trong ngày</strong>: vừa thua 2 lệnh liên tiếp, đã mở 3 lệnh, hoặc lỗ đã chốt cộng rủi ro đang mở và lệnh mới vượt 2R.',
        '<strong>Chạm giới hạn tuần</strong>: đã lỗ 5R trong tuần (bài [[c5-b9]]).',
        '<strong>Khối lượng không đặt được</strong>: tính ra nhỏ hơn mức tối thiểu của sàn. Đừng kéo dừng lỗ lại gần cho vừa.',
        '<strong>Lý do đến từ người khác</strong>: nhóm chat, KOL, tín hiệu copy. Bạn không tự chấm được bốn điều kiện thì đó không phải setup.',
        '<strong>Thanh khoản mỏng</strong>: 30 lệnh demo đầu chỉ dùng BTC và ETH. Sau đó bỏ hợp đồng có spread trên 0,05% hoặc volume 24 giờ dưới 100 triệu USDT.'
      ] },
      { type: 'callout', tone: 'note', title: 'Các ngưỡng này từ đâu ra', text: 'Phần lớn là quy ước để kiểm tra được đúng sai, không phải con số tối ưu. Phòng luyện mới backtest các ngưỡng về nhịp hồi, kích hoạt, dừng lỗ và R:R. Ngưỡng vùng, spread và volume chưa được backtest.' },
      { type: 'scenario', title: 'BTC vừa tăng 4% trong 2 giờ', setup: 'BTC tăng từ 80.000 lên 83.200 trong 2 giờ lúc 20:00 tối. Nhóm chat rộn ràng "phá đỉnh rồi, lên 90k". Bạn chưa có lệnh.', bad: 'Quân mua market ngay ở 83.200 với đòn bẩy 20x, dừng lỗ "để sau", và không để ý 30 phút nữa có CPI. Kháng cự 84.000 ở ngay trên, hỗ trợ gần nhất 80.400 ở xa phía dưới. CPI ra, giá giật xuống 81.500, Quân cắt lỗ bằng market và bị trượt giá.', good: 'Mai chấm bốn điều kiện: D1 tăng: đạt. Giá cách vùng 80.400 hơn 3 ATR: không đạt. Chưa có nhịp hồi và nến kích hoạt: không đạt. Tới 84.000 chưa được 1R: không đạt. Hạng C, lại dính tin CPI. Mai đặt cảnh báo ở 80.400 và ở 84.000, ghi nhật ký rồi tắt ứng dụng.' }
    ],
    keyPoints: [
      'Đi theo thứ tự: bối cảnh D1, vùng H4, nến kích hoạt, R:R. Khung nhỏ ngược D1 thì bỏ.',
      'Nhãn tăng: 2 đỉnh và 2 đáy swing gần nhất cùng cao dần, chưa có nến đóng dưới đáy gần nhất; thêm giá đóng trên EMA 50 mới được long.',
      'Kích hoạt: nhịp hồi từ 2 ATR, rồi nến H4 đã đóng trên đỉnh nến trước (short: dưới đáy).',
      'Phá vỡ hợp lệ cần volume từ 1,5 lần trung bình 20 nến, hoặc thêm một nến H4 đóng ngoài vùng.',
      'Chỉ vào hạng A: đủ cả bốn và không dính danh sách cấm. Setup đảo chiều chỉ quan sát.'
    ],
    practice: [
      'Làm 10 tình huống trong <a href="/luyen-tap/quyet-dinh">bài luyện quyết định</a>. Trước mỗi lần bấm, viết đủ: nhãn D1, phía EMA 50, độ sâu nhịp hồi, kích hoạt có hay chưa, R tới vật cản. Đạt khi đúng từ 8 trên 10.',
      'Mở biểu đồ BTC hôm nay trên sàn, viết phiếu bốn điều kiện và xếp hạng A, B hoặc C. Xong khi mỗi điều kiện có một con số đi kèm; kết quả hạng C vẫn là làm đúng.'
    ],
    quiz: [
      { q: 'D1 của ETH có đỉnh và đáy swing thấp dần, giá đóng dưới EMA 50. Tại một hỗ trợ H4 xuất hiện nến búa đẹp. Bạn nên làm gì?', options: ['Không long; D1 chỉ cho phép short, nến búa chỉ báo một nhịp hồi', 'Long ngay vì nến búa tại hỗ trợ H4 là tín hiệu tăng rõ ràng', 'Long với đòn bẩy thấp hơn để bù cho rủi ro ngược xu hướng D1', 'Long nếu RSI H4 dưới 30, vì khi đó giá quá bán và dễ bật lên'], answer: 0, explain: 'Lớp 1 quyết định hướng: D1 giảm và dưới EMA 50 thì chỉ được tìm short. Giảm đòn bẩy không biến một lệnh ngược bối cảnh thành setup hợp lệ, và RSI dưới 30 cũng không đổi nhãn D1.' },
      { q: 'Bối cảnh, vùng và R:R đều đạt. Nến H4 đang nằm trên đỉnh nến trước nhưng còn 12 phút nữa mới đóng. Xếp hạng và xử lý thế nào?', options: ['Hạng A, vì ba điều kiện khó nhất đều đã đạt đủ', 'Hạng A, vì 12 phút cuối khó đổi được hình dạng nến', 'Hạng C, bỏ hẳn setup này và không cần theo dõi nữa', 'Hạng B, chờ nến đóng rồi chấm lại cả bốn điều kiện'], answer: 3, explain: 'Kích hoạt chỉ tính khi nến đã đóng, nên hiện còn thiếu đúng một điều kiện: hạng B, chưa vào. Giá có thể tụt lại trong vài phút cuối. Thiếu một điều kiện chưa phải lý do để bỏ hẳn: nến đóng xong thì chấm lại, kể cả R:R vì giá vào đã khác.' },
      { q: 'Vùng kháng cự H4 là 83.600–84.000. Một nến H4 vừa đóng ở 84.150 với volume bằng 1,2 lần trung bình 20 nến. Bạn định dùng setup breakout-retest. Bước tiếp theo?', options: ['Mua market ngay vì nến H4 đã đóng ở trên vùng kháng cự', 'Chờ nến H4 kế tiếp cũng đóng trên 84.000, rồi mới chờ retest', 'Đặt limit mua ở 84.000 để đón nhịp giá quay lại vùng vừa phá', 'Mở short vì phá vỡ với volume thấp thì chắc chắn là phá vỡ giả'], answer: 1, explain: 'Volume 1,2 lần chưa đạt mức 1,5 lần, nên phá vỡ chưa hợp lệ cho tới khi nến H4 kế tiếp cũng đóng ngoài vùng. Sau đó vẫn phải chờ retest và nến kích hoạt. Đặt limit sẵn là bỏ qua cả hai bước. Volume thấp không tự chứng minh phá vỡ giả: phải có nến đóng lại vào vùng.' },
      { q: 'Tình huống nào sau đây KHÔNG dính danh sách cấm vào lệnh?', options: ['Còn 20 phút nữa là công bố CPI Mỹ, setup đã đủ bốn điều kiện', 'Vừa thua 2 lệnh liên tiếp trong ngày và gặp đúng một setup hạng A', 'Vừa chốt lỗ 1R sáng nay, chưa có lệnh mở, setup mới rủi ro 1R', 'Funding đang +0,06% mỗi 8 giờ và bạn định long theo hướng D1'], answer: 2, explain: 'Lỗ 1R đã chốt cộng 1R của lệnh mới là 2R, vừa đúng giới hạn ngày nên không bị cấm. Còn 20 phút tới CPI là nằm trong khung cấm. Thua 2 lệnh liên tiếp thì nghỉ hết ngày. Funding từ 0,05% mỗi 8 giờ thì không mở long mới.' }
    ],
    sources: [
      { title: 'Support & Resistance', url: 'https://chartschool.stockcharts.com/table-of-contents/chart-analysis/support-and-resistance', note: 'StockCharts ChartSchool, tiếng Anh: vùng hỗ trợ/kháng cự, hỗ trợ bị phá có thể thành kháng cự và ngược lại' },
      { title: 'Dow Theory', url: 'https://chartschool.stockcharts.com/table-of-contents/market-analysis/dow-theory', note: 'StockCharts ChartSchool, tiếng Anh: xu hướng chính, nhịp điều chỉnh, đỉnh và đáy' },
      { title: 'Average True Range (ATR)', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/average-true-range-atr-and-average-true-range-percent-atrp', note: 'StockCharts ChartSchool, tiếng Anh: đo biên độ dao động' }
    ],
    updated: '2026-12'
  },

  'c5-b6': {
    duration: 12,
    level: 'Trung cấp',
    summary: 'Chờ nến đóng, chọn đúng loại lệnh (limit, stop-market, market), tránh giờ tin lớn theo giờ Việt Nam, chia lệnh 2 phần, và tính xem lỡ rồi có còn được vào không.',
    goals: [
      'Chờ nến kích hoạt đóng cửa rồi mới hành động, không vào giữa nến',
      'Chọn đúng loại lệnh vào: limit tại vùng, stop-market khi phá vỡ, market khi cần; hiểu phí maker/taker',
      'Đổi giờ tin CPI, bảng lương, FOMC sang giờ Việt Nam và áp dụng khoảng cấm',
      'Vào lệnh chia 2 phần mà tổng rủi ro vẫn không vượt 1R, và tính được mức giá xa nhất còn được vào khi đã lỡ'
    ],
    blocks: [
      { type: 'p', text: 'Bài [[c5-b5]] trả lời câu hỏi "có nên vào không". Bài này trả lời "vào lúc nào và bằng loại lệnh gì". Cùng một setup, vào đúng lúc tin ra hay đuổi theo khi giá đã chạy xa có thể biến lệnh 1:2,5 thành 1:0,6.' },

      { type: 'h', text: 'Chờ nến đóng: vì sao và làm thế nào' },
      { type: 'p', text: 'Một nến đang chạy có thể nằm trên đỉnh nến trước lúc còn 20 phút, rồi tụt xuống khi đóng. Vì vậy: <strong>chỉ đánh giá kích hoạt sau khi nến H4 đã đóng</strong>. Trên Binance, nến H4 đóng lúc 03:00, 07:00, 11:00, 15:00, 19:00 và 23:00 giờ Việt Nam.' },
      { type: 'steps', items: [
        { title: 'Đặt cảnh báo ở mép vùng', text: 'Khi giá còn cách vùng H4, đặt cảnh báo giá rồi tắt biểu đồ.' },
        { title: 'Cảnh báo kêu: chưa làm gì', text: 'Giá chạm vùng mới chỉ đạt điều kiện 2. Ghi lại giờ đóng của nến H4 kế tiếp.' },
        { title: 'Nến H4 vừa đóng: kiểm tra kích hoạt', text: 'Giá đóng có trên đỉnh nến trước không (short: dưới đáy)? Không thì chờ nến sau. Hủy kế hoạch nếu D1 mất nhãn hoặc giá rời vùng quá 1 ATR mà chưa có kích hoạt.' },
        { title: 'Có kích hoạt: chấm, tính, rồi đặt', text: 'Chấm bốn điều kiện ở bài [[c5-b5]] với giá hiện tại, xem danh sách cấm, tính khối lượng (bài [[c5-b7]]), rồi mới mở phiếu lệnh.' }
      ] },

      { type: 'h', text: 'Ba cách khớp lệnh: limit, stop-market, market' },
      { type: 'p', text: 'Theo Binance, lệnh nằm lên sổ lệnh (ví dụ limit chưa khớp ngay) được tính là <strong>maker</strong> khi khớp; lệnh khớp ngay với lệnh có sẵn (market, hay lệnh stop-market khi kích hoạt gửi đi một lệnh market) là <strong>taker</strong>. Phí USDⓈ-M cho người dùng thường là <strong>0,02% maker và 0,05% taker</strong>, tính trên giá trị danh nghĩa (khối lượng × giá khớp). Phí có thể thay đổi theo cấp VIP và chính sách sàn, kiểm tra trang phí trước khi giao dịch.' },
      { type: 'table', head: ['Loại lệnh', 'Dùng khi nào', 'Ưu điểm', 'Nhược điểm'], rows: [
        ['Limit sau kích hoạt', 'Nến kích hoạt đã đóng, bạn muốn mua ở giá đóng nến đó hoặc sâu hơn một chút trong vùng.', 'Kiểm soát giá, không trượt giá, phí maker thấp (0,02%).', 'Có thể không khớp nếu giá không quay về; có thể chỉ khớp một phần. Đặt limit chờ sẵn trước khi có kích hoạt là bỏ qua lớp 3.'],
        ['Stop-market khi phá vỡ', 'Muốn vào khi giá phá lên trên một mức (ví dụ đỉnh của nến kích hoạt): lệnh mua stop đặt trên mức đó.', 'Chỉ vào khi giá chứng minh đi đúng hướng; không cần ngồi canh.', 'Phí taker 0,05%; có thể trượt giá khi phá vỡ nhanh; dễ khớp ở đúng cú phá vỡ giả.'],
        ['Market', 'Nến kích hoạt vừa đóng và từ giá hiện tại tới mục tiêu vẫn còn ít nhất 2R. Cũng dùng để thoát khẩn cấp.', 'Chắc chắn khớp (nếu còn thanh khoản).', 'Phí taker, trượt giá khi biến động hoặc sổ lệnh mỏng.']
      ] },
      { type: 'calc', title: 'Chênh lệch phí và trượt giá trên một lệnh nhỏ (giả định)', rows: [
        ['Vị thế', 'Long 0,005 BTC ở giá 80.000 → giá trị danh nghĩa = 0,005 × 80.000 = 400 USDT'],
        ['Vào bằng limit (maker 0,02%)', '400 × 0,02% = 0,08 USDT'],
        ['Vào bằng market (taker 0,05%)', '400 × 0,05% = 0,2 USDT'],
        ['Trượt giá 0,1% khi vào market lúc biến động', '80.000 × 0,1% = 80 USDT mỗi BTC → 0,005 × 80 = 0,4 USDT'],
        ['So với rủi ro 1R = 10 USDT', 'Market + trượt giá: 0,2 + 0,4 = 0,6 USDT ≈ 0,06R chỉ để vào lệnh; limit: 0,08 USDT ≈ 0,008R']
      ], result: 'Một lệnh thì nhỏ, nhưng 200 lệnh một năm thì chi phí vào lệnh bằng market lúc biến động có thể ngốn hơn 10R. Mặc định: vào bằng limit khi được, thoát bằng market/stop-market khi cần.' },
      { type: 'quote', text: 'Use limit orders when initiating a position. Use market orders when closing a position.', cite: 'Donchian Trading Guidelines (bản diễn giải của StockCharts ChartSchool)' },
      { type: 'callout', tone: 'note', title: 'Trượt giá (slippage)', text: 'Là chênh lệch giữa giá bạn mong muốn và giá lệnh thực sự khớp. Nguyên nhân chính: thanh khoản thấp (lệnh ăn qua nhiều mức giá) và biến động cao (giá đổi trong vài giây). Cách giảm: dùng limit, giao dịch hợp đồng có thanh khoản cao, chia nhỏ lệnh lớn, tránh vào lệnh lúc tin ra.' },

      { type: 'h', text: 'Giờ nào nên và không nên vào lệnh (giờ Việt Nam)' },
      { type: 'p', text: 'Nghiên cứu của Wang, Liu và Hsu (Finance Research Letters, 2020, dữ liệu sàn Bitstamp) cho thấy khối lượng và biến động của bitcoin <strong>cao hơn trong giờ giao dịch của thị trường chứng khoán châu Âu và Mỹ</strong>. Dữ liệu BTCUSDT gần đây cho cùng hình ảnh:' },
      { type: 'table', head: ['Giờ mở nến H1 (Việt Nam), ngày thường 2025–2026', 'Biên độ trung vị'], rows: [['07–09 giờ', '0,61%'], ['10–18 giờ', '0,48%'], ['20–23 giờ', '0,92%'], ['00–02 giờ', '0,62%'], ['Cuối tuần, cả ngày', '0,33%']] },
      { type: 'p', text: 'Khung 20–23 giờ biến động mạnh nhất, 10–18 giờ yên nhất. Biên độ lớn làm giá chạm mục tiêu nhanh hơn, và chạm dừng lỗ cũng nhanh hơn. Đây không phải lý do để vào lệnh, chỉ để bạn biết lúc nào trượt giá dễ lớn.' },
      { type: 'table', head: ['Sự kiện', 'Giờ gốc', 'Giờ Việt Nam', 'Ảnh hưởng tới bạn'], rows: [
        ['Funding BTC, ETH', '00:00 / 08:00 / 16:00 UTC', '07:00 / 15:00 / 23:00', 'Chỉ trả hoặc nhận nếu đang giữ vị thế đúng thời điểm đó.'],
        ['CPI Mỹ (BLS)', '8:30 sáng giờ miền Đông Mỹ', '19:30 (giờ mùa hè Mỹ, khoảng giữa tháng 3 đến đầu tháng 11) hoặc 20:30 (giờ mùa đông)', 'Đầu 2027: 13/1, 11/2, 10/3 lúc 20:30; 13/4, 12/5, 10/6 lúc 19:30.'],
        ['Bảng lương Mỹ (NFP)', '8:30 sáng giờ miền Đông Mỹ, thường vào thứ Sáu', '19:30 hoặc 20:30 như CPI', 'Đầu 2027: 8/1, 5/2, 5/3 lúc 20:30; 2/4, 7/5, 4/6 lúc 19:30.'],
        ['Quyết định lãi suất FOMC', '2:00 chiều giờ miền Đông, họp báo 30 phút sau', '01:00 sáng hôm sau (giờ mùa hè) hoặc 02:00 (giờ mùa đông); họp báo 01:30 hoặc 02:30', 'Hai đợt biến động: lúc ra quyết định và trong họp báo. Đầu 2027: 02:00 ngày 28/1; 01:00 ngày 18/3, 29/4 và 10/6.']
      ] },
      { type: 'callout', tone: 'risk', title: 'Quy tắc khoảng cấm quanh tin lớn', text: '<strong>CPI và bảng lương</strong>: không mở lệnh mới từ 30 phút trước tới 30 phút sau giờ công bố. Tin 20:30 thì cấm 20:00–21:00. <strong>FOMC</strong>: cấm từ 30 phút trước quyết định tới 30 phút sau khi họp báo bắt đầu. Quyết định lúc 02:00 thì cấm 01:30–03:00. Quanh giờ tin, spread rộng ra và lệnh stop-market có thể khớp xa hơn dự kiến. Nếu đang giữ vị thế, dừng lỗ phải nằm sẵn trên sàn. Có thể giảm khối lượng trước tin, không gỡ dừng lỗ.' },
      { type: 'p', text: 'Lỗi hay gặp là dùng một giờ cố định quanh năm. Mỹ đổi giờ mùa hè từ 14/3/2027 tới 07/11/2027: CPI rơi vào 19:30, ngoài khoảng đó là 20:30. Hết khoảng cấm, chờ nến H4 kế tiếp đóng rồi chấm lại từ lớp 1, vì tin có thể đã phá vùng bạn vẽ.' },

      { type: 'h', text: 'Chia lệnh 2 phần, và khi đã lỡ lệnh' },
      { type: 'p', text: 'Vùng H4 rộng thì bạn có thể chia lệnh. Sau khi nến kích hoạt đã đóng, phần 1 vào ngay quanh giá đóng nến, phần 2 đặt limit sâu hơn trong vùng để đón nhịp kiểm tra lại (nếu có). Điều kiện: <strong>tính khối lượng sao cho nếu cả hai phần cùng khớp và dừng lỗ bị chạm thì tổng lỗ vẫn không vượt 1R</strong>. Hai phần dùng chung một giá dừng lỗ.' },
      { type: 'calc', title: 'Chia 2 phần: long ETH tại vùng hỗ trợ (giả định)', rows: [
        ['Tài khoản, rủi ro', '1.000 USDT × 1% = 10 USDT (1R)'],
        ['Vùng hỗ trợ H4', '2.960 – 3.020. Dừng lỗ chung: dưới đáy vùng 2.960 trừ vùng đệm 20 → 2.940'],
        ['Phần 1 (sau nến kích hoạt)', 'Mua ở 3.020, khoảng dừng lỗ = 3.020 − 2.940 = 80 USDT/ETH'],
        ['Phần 2 (limit chờ sẵn)', 'Mua ở 2.980, khoảng dừng lỗ = 2.980 − 2.940 = 40 USDT/ETH'],
        ['Phí cho mỗi 1 ETH của q (kịch bản xấu nhất)', 'Phần 1 vào taker: 3.020 × 0,05% = 1,51; phần 2 vào maker: 2.980 × 0,02% = 0,596; thoát cả 2q bằng stop-market (taker): 2 × 2.940 × 0,05% = 2,94; cộng lại 5,046 USDT'],
        ['Khối lượng mỗi phần q', 'q × (80 + 40) + q × 5,046 ≤ 10 → q ≤ 10 ÷ 125,046 ≈ 0,07997 → làm tròn xuống 0,079 ETH (bước khối lượng giả định 0,001)'],
        ['Chỉ phần 1 khớp rồi chạm dừng lỗ', '0,079 × 80 = 6,32 USDT + phí 0,079 × (3.020 + 2.940) × 0,05% ≈ 0,24 → ≈ 6,56 USDT'],
        ['Cả hai phần khớp rồi chạm dừng lỗ', '0,079 × 120 = 9,48 USDT + phí 0,079 × 5,046 ≈ 0,40 → ≈ 9,88 USDT ≤ 10 USDT'],
        ['Giá vào trung bình nếu khớp cả hai', '(3.020 + 2.980) ÷ 2 = 3.000']
      ], result: 'Mỗi phần 0,079 ETH, dừng lỗ chung 2.940. Tệ nhất mất khoảng 9,88 USDT kể cả phí, không vượt 1R. Nếu chỉ tính giá mà quên phí, bạn sẽ chọn 0,083 ETH và mất khoảng 9,96 + 0,42 ≈ 10,38 USDT, vượt 1R. Trượt giá của lệnh dừng lỗ còn có thể làm lỗ lớn hơn một chút.' },
      { type: 'callout', tone: 'warn', title: 'Chia phần khác với nhồi lệnh', text: 'Chia phần là kế hoạch viết TRƯỚC khi vào: hai mức giá, một dừng lỗ, tổng rủi ro cố định. Nhồi lệnh là thêm khối lượng SAU khi giá đi ngược, không có dừng lỗ mới, rủi ro phình to. Bài [[c5-b8]] có ví dụ số cho thấy sự khác biệt.' },
      { type: 'p', text: 'Khi giá chạy mà lệnh chưa khớp, đừng đoán. Chỉ được vào khi từ giá hiện tại tới mục tiêu còn ít nhất 2R, với dừng lỗ giữ nguyên ở điểm vô hiệu cũ. Donchian cũng khuyên không đuổi theo sau nhịp chạy ba ngày, mà chờ một ngày đảo chiều.' },
      { type: 'formula', title: 'Giá xa nhất còn được vào', expr: 'Long: Giá vào ≤ (Mục tiêu + 2 × Dừng lỗ) ÷ 3. Short: Giá vào ≥ (Mục tiêu + 2 × Dừng lỗ) ÷ 3', vars: [['Mục tiêu', 'Vật cản gần nhất, không dời ra xa hơn cho vừa phép tính'], ['Dừng lỗ', 'Mức đã tính từ đáy (đỉnh) nhịp hồi']], note: 'Limit chưa khớp mà giá đã chạy 1R theo hướng có lợi thì hủy limit.' },
      { type: 'calc', title: 'Đuổi theo làm hỏng R:R như thế nào (giả định)', rows: [['Kế hoạch gốc', 'Vào 80.000, dừng lỗ 78.160, mục tiêu 84.500: 4.500 ÷ 1.840 ≈ 2,4R'], ['Giá xa nhất còn được vào', '(84.500 + 2 × 78.160) ÷ 3 = 80.273'], ['Mua ở 81.000', '3.500 ÷ 2.840 ≈ 1,2R: không vào'], ['Mua ở 82.000', '2.500 ÷ 3.840 ≈ 0,65R: không vào'], ['Nếu mục tiêu chỉ là 83.680', '(83.680 + 156.320) ÷ 3 = 80.000: không được trả cao hơn một đồng nào']], result: 'Lệnh 0,65R phải thắng hơn 60% số lần mới hòa vốn, chưa kể phí. Bỏ lệnh, chờ setup sau.' },
      { type: 'callout', tone: 'risk', title: 'Vào bằng stop-market lúc phá vỡ: tính cả trượt giá vào rủi ro', text: 'Khi bạn dùng lệnh mua stop-market để vào lúc giá phá lên, lệnh thường khớp đúng lúc nhiều người khác cũng mua, nên giá khớp có thể cao hơn giá kích hoạt. Khoảng dừng lỗ thật vì thế dài hơn khoảng bạn tính. Cách phòng: tính khối lượng với giá vào giả định cao hơn giá kích hoạt một khoảng dự phòng (ví dụ 0,1% giá), và kiểm tra lại giá khớp thực tế ngay sau khi vào. Nếu trượt nhiều đến mức R:R tới mục tiêu còn dưới 1,5R, đóng lệnh và ghi nhật ký là lỗi khớp lệnh.' },
      { type: 'checklist', key: 22, title: 'Kiểm tra 60 giây trước khi bấm nút vào lệnh', waitText: 'Còn mục chưa đạt thì chưa bấm. Nếu giá chạy mất, đó là một lần bỏ lệnh đúng.', items: [
        'Nến H4 kích hoạt đã đóng, không phải nến đang chạy',
        'Setup là hạng A theo bốn điều kiện ở bài [[c5-b5]]',
        'Giờ hiện tại không nằm trong khoảng cấm quanh CPI, bảng lương, FOMC; đã xem funding và giờ funding kế tiếp',
        'Từ giá hiện tại tới mục tiêu vẫn còn ít nhất 2R',
        'Đã chọn loại lệnh: limit (ưu tiên), stop-market khi phá vỡ, hay market; biết phí maker/taker tương ứng',
        'Đã tính khối lượng từ khoảng dừng lỗ, làm tròn xuống, cộng dự phòng phí và trượt giá',
        'Nếu chia 2 phần: tổng rủi ro khi cả hai khớp vẫn không vượt 1R',
        'TP/SL sẽ được đặt ngay trong cùng phiếu lệnh (bài [[c5-b7]])'
      ] },
      { type: 'scenario', title: 'Lệnh limit không khớp, giá chạy thẳng', setup: 'Limit mua BTC ở 80.000 trong vùng hỗ trợ, dừng lỗ 78.160, mục tiêu 84.500. Giá xuống 80.150 rồi bật lên 82.300 trong 3 giờ, lệnh không khớp.', bad: 'Hà hủy limit, bấm market ở 82.300 "vì sợ lỡ sóng", giữ nguyên khối lượng 0,005 BTC và dời dừng lỗ lên 81.000 để "cho gọn". Dừng lỗ này không còn nằm ở điểm vô hiệu nào cả. Giá điều chỉnh bình thường về 80.900, chạm dừng lỗ, lỗ 0,005 × 1.300 = 6,5 USDT cộng phí, rồi giá lại chạy lên.', good: 'Tuấn tính giá xa nhất còn được vào là 80.273, nên 82.300 là quá muộn. Giá cũng đã chạy quá 1R (81.840), nên Tuấn hủy limit và ghi "setup đúng, không khớp, bỏ theo quy tắc". Nếu sau này có nhịp hồi mới từ 2 ATR và nến kích hoạt mới thì đó là một setup khác, với dừng lỗ khác.' }
    ],
    keyPoints: [
      'Kích hoạt chỉ tính khi nến H4 đã đóng; dùng cảnh báo giá thay vì ngồi canh.',
      'Limit: không trượt, phí maker 0,02%, có thể không khớp. Market và stop-market: phí taker 0,05%, có thể trượt giá.',
      'Cấm mở lệnh từ 30 phút trước tới 30 phút sau CPI và bảng lương; FOMC cấm tới 30 phút sau khi họp báo bắt đầu.',
      'Chia lệnh 2 phần với một dừng lỗ chung, khối lượng tính sao cho cả hai khớp vẫn không vượt 1R.',
      'Lỡ lệnh: long chỉ khi giá ≤ (mục tiêu + 2 × dừng lỗ) ÷ 3; quá mức đó thì bỏ.'
    ],
    practice: [
      'Mở lịch của BLS và Fed, ghi ngày giờ CPI, bảng lương và FOMC gần nhất theo giờ Việt Nam cùng khoảng cấm. Đối chiếu với bảng trong bài: đạt khi không lệch giờ nào.',
      'Trên Demo Trading, mở 0,002 BTC một lần bằng limit (khớp maker) và một lần bằng market. So phí trong lịch sử lệnh: phí market phải gấp khoảng 2,5 lần phí limit.',
      'Chia 2 phần cho ETH: vào 1.560 và 1.545, dừng lỗ 1.528, rủi ro 10 USDT, phần 1 taker, phần 2 maker, thoát taker. Đáp số: 0,193 ETH mỗi phần, tệ nhất mất 9,96 USDT.'
    ],
    quiz: [
      { q: 'CPI Mỹ công bố 8:30 sáng giờ miền Đông ngày 13/1/2027, khi Mỹ đang theo giờ mùa đông. Khoảng cấm mở lệnh mới theo giờ Việt Nam là:', options: ['19:00 – 20:00', '20:30 – 21:30', '20:00 – 21:00', '19:30 – 20:30'], answer: 2, explain: 'Mùa đông 8:30 sáng miền Đông là 20:30 giờ Việt Nam, cấm 30 phút mỗi bên thành 20:00–21:00. 19:00–20:00 là dùng nhầm giờ mùa hè. 20:30–21:30 bỏ quên phần trước tin. 19:30–20:30 kết thúc đúng lúc tin ra, tức là mở cửa vào lúc nguy hiểm nhất.' },
      { q: 'Giá đang ở 80.100. Bạn muốn long chỉ khi giá phá lên trên 80.500. Loại lệnh phù hợp nhất là:', options: ['Limit mua ở 80.500, đặt ngay lúc này', 'Stop-market mua, kích hoạt trên 80.500', 'Market mua ngay ở quanh giá 80.100', 'Limit bán ở 80.500 để chờ giá chạm'], answer: 1, explain: 'Stop-market mua chỉ kích hoạt khi giá đi lên chạm mức đã chọn. Limit mua ở 80.500 lúc giá đang 80.100 sẽ khớp ngay, vì giá thị trường thấp hơn giá bạn chịu trả. Market là vào trước khi giá phá lên. Limit bán là lệnh ngược chiều.' },
      { q: 'Kế hoạch long: vào 3.000, dừng lỗ 2.940, mục tiêu 3.135. Limit chưa khớp, giá đã lên 3.030. Bạn nên làm gì?', options: ['Không đuổi: chỉ còn khoảng 1,2R, giá xa nhất được vào là 3.005', 'Mua market ở 3.030 vì giá mới chạy nửa R khỏi mức dự kiến', 'Mua market ở 3.030 và dời dừng lỗ lên 2.980 để giữ R:R trên 2', 'Mua market ở 3.030 với một nửa khối lượng để giảm rủi ro'], answer: 0, explain: 'Từ 3.030: lời 105, lỗ 90, chỉ còn 1,17R. Mức xa nhất là (3.135 + 2 × 2.940) ÷ 3 = 3.005. Mới chạy nửa R nghe ít nhưng đã làm hỏng tỷ lệ. Dời dừng lỗ lên 2.980 là đặt theo mong muốn, không theo điểm vô hiệu. Giảm khối lượng không làm R:R tốt lên.' },
      { q: 'Chia lệnh 2 phần: phần 1 vào 80.200, phần 2 vào 79.600, dừng lỗ chung 78.800, rủi ro tối đa 10 USDT (câu này tạm bỏ qua phí), bước khối lượng 0,001 BTC. Khối lượng mỗi phần (bằng nhau) đúng là:', options: ['0,005 BTC', '0,012 BTC', '0,007 BTC', '0,004 BTC'], answer: 3, explain: 'Khoảng dừng lỗ: 80.200 − 78.800 = 1.400 và 79.600 − 78.800 = 800, tổng 2.200. q = 10 ÷ 2.200 ≈ 0,00455, làm tròn xuống 0,004 (tệ nhất mất 8,8 USDT). Ra 0,005 là làm tròn lên, mất 11 USDT. Ra 0,012 là chỉ tính phần 2; 0,007 là chỉ tính phần 1.' }
    ],
    sources: [
      { title: 'Binance Futures Fee Structure & Fee Calculations', url: 'https://www.binance.com/en/support/faq/detail/360033544231', note: 'Binance FAQ, tiếng Anh: maker 0,02%, taker 0,05% cho người dùng thường; phí = giá trị danh nghĩa × tỷ lệ phí' },
      { title: 'What Is Slippage?', url: 'https://www.binance.com/en/support/faq/what-is-slippage-01f6dd67d54e4dca902914700818e739', note: 'Binance FAQ, tiếng Anh: định nghĩa, nguyên nhân và cách giảm trượt giá' },
      { title: 'Time-of-day periodicities of trading volume and volatility in Bitcoin exchange', url: 'https://doi.org/10.1016/j.frl.2019.07.016', note: 'Wang, Liu, Hsu, Finance Research Letters 34, 2020, tiếng Anh, dữ liệu Bitstamp' },
      { title: 'Schedule of Releases for the Consumer Price Index', url: 'https://www.bls.gov/schedule/news_release/cpi.htm', note: 'U.S. Bureau of Labor Statistics, tiếng Anh: lịch công bố CPI, xem cho năm 2027' },
      { title: 'Meeting calendars and information (FOMC)', url: 'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm', note: 'Federal Reserve, tiếng Anh: lịch họp 2027' },
      { title: 'Schedule of Releases for the Employment Situation', url: 'https://www.bls.gov/schedule/news_release/empsit.htm', note: 'U.S. Bureau of Labor Statistics, tiếng Anh: lịch bảng lương' },
      { title: 'Nến H1 BTCUSDT', url: 'https://fapi.binance.com/fapi/v1/klines?symbol=BTCUSDT&interval=1h', note: 'API công khai của Binance; biên độ trung vị 2025–2026 do khóa học tính ngày 26/12/2026' },
      { title: 'Donchian Trading Guidelines', url: 'https://chartschool.stockcharts.com/table-of-contents/overview/donchian-trading-guidelines', note: 'StockCharts ChartSchool, tiếng Anh: dùng limit khi mở, market khi đóng; không đuổi giá' }
    ],
    updated: '2026-12'
  },

  'c5-b7': {
    duration: 12,
    level: 'Trung cấp',
    summary: 'Dừng lỗ đặt ở điểm ý tưởng sai, cộng vùng đệm chống râu nến; chọn Stop-Market, hiểu Mark/Last và Price Protection; rồi mới tính khối lượng.',
    goals: [
      'Đặt dừng lỗ theo cấu trúc, theo ATR và theo vùng, cho cả lệnh long và short',
      'Thêm vùng đệm chống râu nến và tránh số tròn',
      'Chọn đúng Stop-Market, loại giá kích hoạt Mark/Last và hiểu rủi ro của Price Protection trên Binance Futures',
      'Tính khối lượng, giá trị danh nghĩa, đòn bẩy và kiểm tra giá thanh lý từ khoảng cách dừng lỗ'
    ],
    blocks: [
      { type: 'p', text: 'Câu hỏi sai mà người mới hay tự hỏi là: "Mình chịu mất bao nhiêu tiền, vậy đặt dừng lỗ ở đâu?" Câu hỏi đúng là: <strong>"Giá phải đi tới đâu thì lý do vào lệnh của mình không còn đúng nữa?"</strong> Đó là điểm vô hiệu (invalidation point). Dừng lỗ nằm ở đó. Sau đó, và chỉ sau đó, bạn tính khối lượng sao cho nếu dừng lỗ bị chạm thì chỉ mất đúng số tiền rủi ro đã định. Binance Academy mô tả dừng lỗ là mức giá mà tại đó thị trường đã chứng minh giả thuyết ban đầu của bạn sai.' },
      { type: 'formula', title: 'Thứ tự bắt buộc: dừng lỗ trước, khối lượng sau', expr: 'Khối lượng = Số tiền rủi ro ÷ (|Giá vào − Giá dừng lỗ| + (Giá vào + Giá dừng lỗ) × 0,05%)', vars: [['Số tiền rủi ro', 'Tài khoản × % rủi ro mỗi lệnh (ví dụ 1.000 × 1% = 10 USDT)'], ['Giá dừng lỗ', 'Điểm vô hiệu của ý tưởng cộng vùng đệm'], ['0,05%', 'Phí taker mỗi chiều, tính lúc vào và lúc dừng lỗ'], ['Khối lượng', 'Số coin (ví dụ BTC) của vị thế, làm tròn XUỐNG theo bước khối lượng của hợp đồng']], note: 'Dừng lỗ xa thì khối lượng nhỏ, dừng lỗ gần thì khối lượng lớn; số tiền mất khi sai vẫn như nhau. Đòn bẩy không nằm trong công thức này.' },
      { type: 'callout', tone: 'risk', title: 'Hai cách đặt dừng lỗ sai hay gặp', text: '(1) Đặt theo số tiền muốn mất: "mình vào 0,05 BTC, chỉ chịu mất 20 USDT nên dừng lỗ cách 400 USDT". Dừng lỗ này nằm giữa nhiễu của thị trường, bị quét liên tục. (2) Đặt theo % tùy hứng: "luôn cắt ở −2%". Với BTC trên H4 có lúc 2% là nhiễu, có lúc 2% là cả một xu hướng. Cả hai đều bắt đầu từ túi tiền, không từ biểu đồ.' },

      { type: 'h', text: 'Ba phương pháp tìm điểm vô hiệu' },
      { type: 'p', text: '<strong>1. Theo cấu trúc (mặc định)</strong>: với long, dưới đáy của nhịp hồi ngay trước nến kích hoạt, trừ vùng đệm. Với short, trên đỉnh của nhịp hồi, cộng vùng đệm. Giá phá mức đó thì nhịp hồi chưa kết thúc như bạn nghĩ. Hai setup ở bài [[c5-b5]] đều dùng cách này.' },
      { type: 'p', text: '<strong>2. Theo ATR</strong>: ATR(14) H4 cho biết một nến H4 thường dao động bao nhiêu (bài [[c4-b3]]). Dùng nó để kiểm tra dừng lỗ cấu trúc: cách giá vào <strong>dưới 1 ATR là quá gần</strong>, nhiễu bình thường cũng quét được; <strong>trên 3 ATR là quá xa</strong>, bỏ setup. Luôn lấy ATR của H4, vì ATR H1 chỉ bằng khoảng một nửa.' },
      { type: 'more', title: 'Biểu đồ tính ATR thế nào', blocks: [{ type: 'formula', title: 'ATR theo cách làm mượt của Wilder', expr: 'ATR hiện tại = [(ATR trước × 13) + TR hiện tại] ÷ 14', vars: [['TR', 'True Range của nến hiện tại: số lớn nhất trong (Cao − Thấp), |Cao − Đóng cửa trước|, |Thấp − Đóng cửa trước|'], ['14', 'Số kỳ mặc định']], note: 'Ví dụ giả định: ATR trước = 800, TR nến mới = 1.080 → (800 × 13 + 1.080) ÷ 14 = 820. ATR phản ứng chậm với một nến đột biến và không cho biết hướng.' }] },
      { type: 'p', text: '<strong>3. Theo vùng</strong>: khi bạn chia lệnh 2 phần trong vùng sau nến kích hoạt (bài [[c5-b6]]), dừng lỗ chung nằm ngoài mép xa của vùng, hoặc ngoài đáy nhịp hồi nếu đáy đó thấp hơn, rồi trừ vùng đệm.' },
      { type: 'table', head: ['Phương pháp', 'Long (giả định)', 'Short (giả định)', 'Khi nào dùng'], rows: [
        ['Cấu trúc', 'BTC vào 80.000, đáy nhịp điều chỉnh 78.400; đệm 240 → dừng lỗ 78.160 (khoảng 1.840)', 'ETH vào 3.000, đỉnh nhịp hồi 3.080; đệm 12 → dừng lỗ 3.092 (khoảng 92)', 'Mặc định khi có đáy/đỉnh rõ ngay trước điểm vào'],
        ['ATR', 'BTC vào 80.000, ATR(14) H4 = 800; 1,5 × ATR = 1.200 → dừng lỗ 78.800', 'ETH vào 3.000, ATR(14) H4 = 40; 1,5 × ATR = 60 → dừng lỗ 3.060', 'Kiểm tra dừng lỗ cấu trúc: phải trong khoảng 1–3 ATR'],
        ['Vùng', 'Vùng hỗ trợ 78.500–79.000, giá vào trung bình 79.100; dừng lỗ dưới mép 78.500 trừ đệm 200 → 78.300 (khoảng 800)', 'Vùng kháng cự 3.150–3.180, giá vào trung bình 3.140; dừng lỗ trên mép 3.180 cộng đệm 10 → 3.190 (khoảng 50)', 'Khi chia 2 phần trong vùng, sau nến kích hoạt']
      ] },
      { type: 'calc', title: 'Khối lượng cho từng ví dụ với 1R = 10 USDT, đã gồm phí (giả định)', rows: [['Cấu trúc, long BTC', '10 ÷ (1.840 + 79) = 0,00521 → 0,005 BTC; lỗ 9,60 USDT; danh nghĩa 400'], ['Cấu trúc, short ETH', '10 ÷ (92 + 3,05) = 0,1052 → 0,105 ETH; lỗ 9,98 USDT; danh nghĩa 315'], ['ATR, long BTC', '10 ÷ (1.200 + 79) = 0,00782 → 0,007 BTC; lỗ 8,96 USDT; danh nghĩa 560'], ['ATR, short ETH', '10 ÷ (60 + 3,03) = 0,1587 → 0,158 ETH; lỗ 9,96 USDT; danh nghĩa 474'], ['Vùng, long BTC', '10 ÷ (800 + 79) = 0,01138 → 0,011 BTC; lỗ 9,67 USDT; danh nghĩa 870'], ['Vùng, short ETH', '10 ÷ (50 + 3,17) = 0,1881 → 0,188 ETH; lỗ 10,00 USDT; danh nghĩa 590']], result: 'Danh nghĩa trải từ 315 tới 870 USDT, nhưng nếu sai thì mỗi lệnh chỉ mất tối đa khoảng 10 USDT, chưa kể trượt giá. Dừng lỗ càng gần thì vị thế càng lớn và phí càng chiếm nhiều.' },

      { type: 'h', text: 'Vùng đệm, râu nến và số tròn' },
      { type: 'p', text: 'Đáy rõ ràng, đỉnh rõ ràng và số tròn (78.000, 80.000, 3.000) là nơi rất nhiều người đặt dừng lỗ. Trong futures có đòn bẩy, đó cũng là nơi tập trung giá thanh lý. Giá đôi khi quét qua những chỗ này rồi quay lại, hay gọi là săn dừng lỗ (stop hunting). Không nhất thiết có ai thao túng: lệnh tập trung ở đó nên giá phản ứng mạnh hơn.' },
      { type: 'list', items: [
        '<strong>Đệm 0,2–0,5 × ATR</strong> ra ngoài đáy/đỉnh cấu trúc. Ví dụ ATR H4 = 800 thì đệm 160–400 USDT với BTC. Bài dùng 0,3 × 800 = 240.',
        '<strong>Không đặt sát số tròn</strong>. Đáy 78.050, đệm 240 thì dừng lỗ 77.810: đã qua hẳn 78.000, dùng luôn. Đáy 78.200, đệm 240 ra 77.960, sát ngay dưới 78.000: lùi thêm, tính đệm từ số tròn thành 77.760 và giảm khối lượng tương ứng.',
        '<strong>Không đặt ngay mép vùng</strong>. StockCharts lưu ý giá có thể xuyên nhẹ qua hỗ trợ rồi quay lại, vì thế người ta dùng vùng thay cho một đường.',
        '<strong>Muốn dừng lỗ xa hơn thì giảm khối lượng</strong>, không tăng số tiền rủi ro. Dừng lỗ xa gấp đôi, khối lượng còn một nửa, tiền mất khi sai giữ nguyên.'
      ] },
      { type: 'callout', tone: 'warn', title: 'Dừng lỗ bị quét rồi giá chạy đúng hướng thì sao?', text: 'Sẽ có. Đó là chi phí của việc có dừng lỗ. Nếu qua ít nhất 30 lệnh, hơn một nửa số lần dừng lỗ bị quét rồi giá quay lại, hãy thử tăng đệm từ 0,3 lên 0,5 × ATR và giảm khối lượng, coi đó là một phiên bản quy tắc mới. Đừng phản ứng bằng cách bỏ dừng lỗ.' },

      { type: 'h', text: 'Cài dừng lỗ trên Binance Futures: Stop-Market, Mark/Last, Price Protection' },
      { type: 'table', head: ['Lựa chọn', 'Cách hoạt động (theo tài liệu Binance)', 'Khuyến nghị cho dừng lỗ'], rows: [
        ['Stop-Limit', 'Khi giá chạm giá kích hoạt, một lệnh limit được đặt vào sổ lệnh. Nếu giá lao qua giá limit, lệnh không khớp và vị thế vẫn mở.', 'Không dùng cho dừng lỗ. Đúng lúc bạn cần thoát nhất (giá sập nhanh) lại là lúc nó dễ không khớp nhất.'],
        ['Stop-Market', 'Khi chạm giá kích hoạt, gửi lệnh market. Luôn khớp nếu còn thanh khoản, có thể trượt giá khi biến động mạnh.', 'Dùng cho mọi dừng lỗ. Chấp nhận trượt giá để ra khỏi lệnh.'],
        ['Kích hoạt theo Mark Price', 'Mark price là giá hợp lý ước tính từ chỉ số giá nhiều sàn, dùng để tính thanh lý. Ít bị giật bởi một cú râu nến trên riêng sổ lệnh Binance. Mặc định của Stop-Market.', 'Dùng loại này trong khóa học: ít bị một cú giật cục bộ kích hoạt, và cùng loại giá với cơ chế thanh lý.'],
        ['Kích hoạt theo Last Price', 'Giá khớp gần nhất của hợp đồng, chính là giá bạn thấy trên biểu đồ. Mặc định của Stop-Limit.', 'Khớp đúng với biểu đồ bạn vẽ, nhưng dễ bị râu nến quét hơn.']
      ] },
      { type: 'callout', tone: 'risk', title: 'Price Protection có thể chặn cả dừng lỗ của bạn', text: 'Binance cho bật Price Protection theo từng lệnh TP/SL. Khi chênh lệch giữa Last price và Mark price vượt ngưỡng (BTC, ETH, SOL 3%; BNB, XRP 5%; DOGE 10%, tra 26/12/2026), lệnh TP/SL <strong>không được kích hoạt</strong> cho tới khi điều kiện bình thường trở lại. Binance tự nêu nhược điểm: trong biến động thật, tính năng này có thể ngăn cả lệnh thoát để quản trị rủi ro. Dừng lỗ cũng không bảo đảm giá khớp: giá có thể nhảy qua mức bạn đặt.' },
      { type: 'steps', items: [
        { title: 'Trước khi bấm: xem giá thanh lý', text: 'Khoảng từ giá vào tới giá thanh lý phải ít nhất gấp 3 lần khoảng dừng lỗ (bài [[c5-b3]]). Dùng isolated, thanh trượt mặc định 5x, trần 10x. Không đạt thì hạ thanh trượt ngay trên phiếu.' },
        { title: 'Đặt dừng lỗ cùng lúc với lệnh vào', text: 'Tick TP/SL khi đặt lệnh, nhập giá dừng lỗ đã tính, chọn Mark Price. Không có "đặt sau vài phút".' },
        { title: 'Sau khi khớp: kiểm tra lại', text: 'Mở danh sách lệnh chờ, xác nhận có lệnh Stop-Market đúng giá và đóng toàn bộ vị thế. Nếu lúc này mới thấy giá thanh lý quá gần: Binance không cho giảm đòn bẩy của vị thế isolated đang mở, nên hãy nạp thêm ký quỹ cho vị thế, hoặc đóng rồi mở lại.' }
      ] },

      { type: 'h', text: 'Ví dụ hoàn chỉnh: từ đáy cấu trúc tới giá thanh lý' },
      { type: 'figure', name: 'trade-plan', caption: 'Kế hoạch lệnh: điểm vào, dừng lỗ ở điểm vô hiệu, các mục tiêu 1R/2R/3R. Mọi con số được xác định trước khi bấm lệnh.' },
      { type: 'calc', title: 'Long BTC: tài khoản 1.000 USDT, rủi ro 1% (giá giả định)', rows: [
        ['Số tiền rủi ro (1R)', '1.000 × 1% = 10 USDT'],
        ['Điểm vô hiệu', 'Đáy nhịp hồi trước nến kích hoạt = 78.400'],
        ['Vùng đệm', 'ATR(14) H4 giả định = 800; đệm 0,3 × 800 = 240 → dừng lỗ = 78.400 − 240 = 78.160'],
        ['Khoảng dừng lỗ', '80.000 − 78.160 = 1.840 USDT/BTC (2,3%, bằng 2,3 ATR: đạt)'],
        ['Khối lượng', '10 ÷ (1.840 + 79 phí) = 0,00521 BTC → làm tròn xuống 0,005 BTC (bước 0,001)'],
        ['Lỗ nếu chạm dừng lỗ (chưa phí)', '0,005 × 1.840 = 9,2 USDT'],
        ['Phí taker vào + ra (0,05% mỗi chiều)', '0,005 × 80.000 × 0,05% + 0,005 × 78.160 × 0,05% = 0,2 + 0,1954 ≈ 0,40 USDT → tổng lỗ ≈ 9,60 USDT < 10'],
        ['Giá trị danh nghĩa', '0,005 × 80.000 = 400 USDT'],
        ['Đòn bẩy thật', '400 ÷ 1.000 = 0,4x'],
        ['Chọn 5x isolated (mặc định)', 'Ký quỹ 80 USDT. Giá thanh lý ≈ 80.000 × (1 − 0,2 + 0,004) = 64.320; gấp 8,5 lần khoảng dừng lỗ: đạt'],
        ['Đòn bẩy tối đa theo quy tắc gấp 3 lần', '1 ÷ (3 × 2,3% + 0,4%) = 1 ÷ 0,073 ≈ 13,7x; trần của khóa học là 10x nên tối đa 10x'],
        ['Nếu chọn 10x isolated', 'Ký quỹ 40 USDT. Giá thanh lý ≈ 80.000 × (1 − 0,1 + 0,004) = 72.320; cách giá vào 7.680 ≈ 4,2 lần khoảng dừng lỗ: đạt'],
        ['Nếu chọn 20x isolated', 'Ký quỹ 20 USDT. Giá thanh lý ≈ 80.000 × (1 − 0,05 + 0,004) = 76.320; cách giá vào 3.680 = chỉ 2 lần khoảng dừng lỗ: không đạt'],
        ['Nếu chọn 40x isolated', 'Ký quỹ 10 USDT. Giá thanh lý ≈ 80.000 × (1 − 0,025 + 0,004) = 78.320, CAO HƠN dừng lỗ 78.160 → bị thanh lý trước khi dừng lỗ kịp chạy']
      ], result: 'Khối lượng 0,005 BTC, danh nghĩa 400 USDT, rủi ro khoảng 9,6 USDT kể cả phí. Chọn 5x isolated. Công thức giá thanh lý là gần đúng (MMR giả định 0,4%, bỏ qua phí); luôn đọc giá thanh lý thật trên phiếu lệnh.' },
      { type: 'tool', name: 'position-size', note: 'Nhập tài khoản 1.000, rủi ro 1%, giá vào 80.000, dừng lỗ 78.160 để kiểm tra lại ví dụ trên, rồi thử với lệnh của bạn.' },

      { type: 'h', text: 'Dời dừng lỗ: một chiều duy nhất' },
      { type: 'p', text: 'Quy tắc tuyệt đối: <strong>dừng lỗ chỉ được dời theo hướng giảm rủi ro, không bao giờ dời xa hơn</strong>. Dời dừng lỗ xa hơn khi giá tiến lại gần là tăng số tiền rủi ro đúng lúc bằng chứng cho thấy bạn sai. Lệnh 1R biến thành 2R, 3R.' },
      { type: 'p', text: 'Dời về hòa vốn (breakeven) cũng có quy tắc. Dời quá sớm, dừng lỗ nằm ngay trong vùng nhiễu, bị quét rồi giá chạy tiếp. Điều kiện gợi ý: <strong>chỉ dời về hòa vốn khi (a) giá đã đạt ít nhất 1R lợi nhuận VÀ (b) H4 đã xác nhận một đáy mới cao hơn giá vào (với long)</strong>, tức đã có đủ 2 nến đóng sau đáy đó. Khi đó dời dừng lỗ lên một trong hai mức: dưới đáy mới đó trừ vùng đệm, hoặc giá vào cộng phí; chọn mức nào cao hơn (với long). Ngoại lệ: khi lệnh chốt 50% ở 2R đã khớp, dời phần còn lại về ít nhất giá vào cộng phí dù chưa có đáy mới (bài [[c5-b8]]).' },
      { type: 'example', title: 'Dời về hòa vốn đúng thời điểm (giả định)', text: 'Long 0,005 BTC ở 80.000, dừng lỗ 78.160, 1R = 1.840. Giá lên 81.900 (vượt 81.840 = 1R) nhưng chưa có đáy mới: giữ nguyên dừng lỗ. Giá điều chỉnh về 80.700 rồi bật lên, H4 xác nhận đáy mới 80.700 > 80.000. Hai mức để so: (1) dưới đáy mới trừ vùng đệm 0,3 × ATR = 0,3 × 800 = 240 → 80.700 − 240 = 80.460; (2) giá vào cộng phí taker hai chiều: 80.000 + 80.000 × 0,05% × 2 = 80.080. Mức (1) cao hơn, nên dời dừng lỗ lên 80.460. Từ đây, nếu bị chạm, lệnh vẫn lãi 0,005 × 460 = 2,3 USDT trước phí, khoảng 1,9 USDT sau phí (chưa tính trượt giá).' },
      { type: 'scenario', title: 'Giá tiến sát dừng lỗ', setup: 'Long 0,005 BTC ở 80.000, dừng lỗ Stop-Market 78.160 theo Mark price. Giá rơi về 78.400, đúng đáy cấu trúc, và đang dao động quanh đó.', bad: 'Đức nghĩ "chắc là quét râu thôi", kéo dừng lỗ xuống 76.500 rồi hủy luôn. Giá xuống 75.000, Đức mua thêm 0,005 BTC để hạ giá vốn. Lúc này lỗ đã là 25 USDT, gấp 2,5 lần 1R, và vị thế lớn gấp đôi.', good: 'Lan không chạm vào dừng lỗ. Giá chạm 78.160, lệnh khớp ở 78.120 do trượt nhẹ. Lỗ 0,005 × 1.880 = 9,4 USDT cộng 0,4 phí. Lan ghi nhật ký setup, điểm vô hiệu và mức trượt giá. Hôm đó đã lỗ gần 1R, nên lệnh kế tiếp nếu có chỉ được rủi ro tối đa phần còn lại của giới hạn 2R.' }
    ],
    keyPoints: [
      'Tìm điểm vô hiệu trước, tính khối lượng sau: Số tiền rủi ro ÷ (khoảng dừng lỗ + phí hai chiều), làm tròn xuống.',
      'Mặc định: ngoài đáy (đỉnh) nhịp hồi 0,2–0,5 ATR(14) H4, thường 0,3. Khoảng dừng lỗ dưới 1 ATR là quá gần, trên 3 ATR thì bỏ setup.',
      'Dùng Stop-Market kích hoạt theo Mark; Stop-Limit có thể không khớp khi giá lao qua. Price Protection có thể chặn cả dừng lỗ.',
      'Kiểm tra trước khi bấm: giá thanh lý cách giá vào ít nhất gấp 3 lần khoảng dừng lỗ.',
      'Không bao giờ dời dừng lỗ xa hơn. Dời về hòa vốn khi đã đạt 1R và có đáy (đỉnh) H4 mới xác nhận, hoặc khi đã chốt 50% ở 2R.'
    ],
    practice: [
      'Tính khối lượng cho ba lệnh, đệm 0,3 ATR, rủi ro 10 USDT, có phí: (1) long BTC 49.000, đáy 48.300, ATR 600; (2) short ETH 1.560, đỉnh 1.590, ATR 24; (3) long ETH 1.600, đáy 1.572, ATR 24. Đáp số: 0,010 BTC; 0,257 ETH; 0,271 ETH.',
      'Trên Demo Trading, mở 0,002 BTC với dừng lỗ đặt ngay trong phiếu lệnh. Xong khi bạn thấy trong danh sách lệnh chờ: loại Stop-Market, kích hoạt theo Mark, đóng toàn bộ vị thế.'
    ],
    quiz: [
      { q: 'Tài khoản 800 USDT, rủi ro 0,5%. Short ETH ở 1.560, đỉnh nhịp hồi 1.584, vùng đệm 5, phí taker 0,05% mỗi chiều, bước 0,001 ETH. Khối lượng đúng là:', options: ['0,137 ETH', '0,156 ETH', '0,261 ETH', '0,130 ETH'], answer: 3, explain: 'Rủi ro 4 USDT. Dừng lỗ 1.589, khoảng 29, phí hai chiều (1.560 + 1.589) × 0,05% = 1,57. Khối lượng = 4 ÷ 30,57 = 0,1308, làm tròn xuống 0,130. Ra 0,137 là quên phí; 0,156 là quên vùng đệm; 0,261 là dùng rủi ro 1%.' },
      { q: 'Long BTC, dừng lỗ là lệnh stop-limit: kích hoạt 78.160, giá limit 78.100. Tin xấu ra, giá rơi thẳng từ 78.300 xuống 77.600 và chưa hồi lại. Chuyện gì xảy ra?', options: ['Lệnh khớp ở 77.600, bạn chịu trượt giá', 'Lệnh limit nằm chờ, vị thế vẫn đang mở', 'Lệnh khớp ở 78.100, đúng như đã đặt', 'Sàn tự chuyển lệnh thành market để đóng'], answer: 1, explain: 'Khi kích hoạt, stop-limit đặt một lệnh bán limit ở 78.100. Giá đã ở 77.600, thấp hơn mức bạn chịu bán, nên lệnh nằm chờ và khoản lỗ tiếp tục lớn lên. Stop-market sẽ khớp quanh 77.600: trượt giá, nhưng đã thoát.' },
      { q: 'Long 48.000, dừng lỗ 47.040, phiếu lệnh hiện giá thanh lý 46.300. Theo quy tắc của khóa học, lệnh này thế nào?', options: ['Không đạt, giá thanh lý phải từ 45.120 trở xuống', 'Đạt, vì giá thanh lý thấp hơn dừng lỗ 740 USDT', 'Đạt, vì khoảng tới thanh lý lớn hơn khoảng dừng lỗ', 'Không đạt, giá thanh lý phải từ 46.080 trở xuống'], answer: 0, explain: 'Khoảng dừng lỗ 960, nhân 3 là 2.880, nên thanh lý phải ở 45.120 hoặc thấp hơn. Hiện chỉ cách 1.700, gấp 1,8 lần. Mức 46.080 là dùng 2 lần. Nằm dưới dừng lỗ là chưa đủ: khi giá rơi nhanh, dừng lỗ có thể trượt tới sát giá thanh lý.' },
      { q: 'Long vào 80.000, dừng lỗ 78.160 (1R = 1.840). Giá lên 82.000, H4 chưa có đáy mới nào. Theo quy tắc của bài, bạn nên:', options: ['Dời dừng lỗ về 80.000 ngay vì lãi đã vượt 1R', 'Dời dừng lỗ xuống 77.000 cho lệnh có chỗ thở', 'Giữ 78.160, chờ đáy H4 mới cao hơn giá vào', 'Chốt toàn bộ vị thế ngay vì lãi đã vượt 1R'], answer: 2, explain: 'Điều kiện dời gồm hai phần: đạt từ 1R và có đáy H4 mới xác nhận cao hơn giá vào. Mới có phần đầu, dời ngay dễ bị nhịp điều chỉnh bình thường quét. Dời xuống 77.000 là dời xa hơn, luôn bị cấm. Chốt toàn bộ ở 1,1R không theo kế hoạch 2R.' }
    ],
    sources: [
      { title: 'What Are Stop-Limit and Stop-Market Orders on Binance Futures', url: 'https://www.binance.com/en/support/faq/detail/360036351051', note: 'Binance FAQ, tiếng Anh: Stop-Limit vs Stop-Market, giá kích hoạt Last/Mark và giá trị mặc định' },
      { title: 'What Is Price Protection', url: 'https://www.binance.com/en/support/faq/detail/2b9dc811ce7340469357867122b975dc', note: 'Binance FAQ, tiếng Anh: Price Protection chặn TP/SL khi Last và Mark lệch quá ngưỡng' },
      { title: 'What Is a Stop-Limit Order?', url: 'https://www.binance.com/en/academy/articles/what-is-a-stop-limit-order', note: 'Binance Academy, tiếng Anh: rủi ro lệnh limit không khớp sau khi kích hoạt' },
      { title: 'Liquidation Protocols', url: 'https://www.binance.com/en/support/faq/detail/360033525271', note: 'Binance FAQ, tiếng Anh: điều kiện và quy trình thanh lý' },
      { title: 'Average True Range (ATR) and Average True Range Percent (ATRP)', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/average-true-range-atr-and-average-true-range-percent-atrp', note: 'StockCharts ChartSchool, tiếng Anh: True Range, công thức làm mượt Wilder' },
      { title: 'How to Calculate Position Size in Trading', url: 'https://www.binance.com/en/academy/articles/how-to-calculate-position-size-in-trading', note: 'Binance Academy, tiếng Anh: điểm vô hiệu và công thức khối lượng' },
      { title: 'What Are Stop-Loss and Take-Profit Levels and How to Calculate Them', url: 'https://www.binance.com/en/academy/articles/what-are-stop-loss-and-take-profit-levels-and-how-to-calculate-them', note: 'Binance Academy, tiếng Anh: đặt SL/TP trước khi vào lệnh' }
    ],
    updated: '2026-12'
  },

  'c5-b8': {
    duration: 8,
    level: 'Trung cấp',
    summary: 'Mục tiêu theo vật cản và R, chốt 50% tại 2R, kéo dừng lỗ theo cấu trúc H4, thêm vị thế không tăng rủi ro, và khi nào đóng sớm.',
    goals: [
      'Đặt mục tiêu chốt lời theo vùng cản tiếp theo và kiểm tra bằng bội số R',
      'Tính kết quả khi chốt từng phần và kéo dừng lỗ theo cấu trúc H4',
      'Thêm vị thế (pyramiding) sao cho rủi ro tổng không tăng, và nhận ra vì sao nhồi lệnh thua làm rủi ro phình to',
      'Dùng lệnh reduce-only và biết khi nào đóng lệnh sớm vì ý tưởng đã bị vô hiệu'
    ],
    blocks: [
      { type: 'p', text: 'Khi lệnh đã khớp và dừng lỗ đã nằm trên sàn, việc còn lại là làm đúng kế hoạch. Lỗi hay gặp: chốt lời quá sớm vì sợ mất phần lãi, và giữ lệnh lỗ quá lâu vì hy vọng. Kết quả là lãi nhỏ, lỗ lớn: kỳ vọng âm dù tỷ lệ thắng cao. Van Tharp gọi rủi ro ban đầu của lệnh là R và đo mọi kết quả bằng bội số của R; điều quan trọng là kỳ vọng R dương, không phải tỷ lệ thắng.' },
      { type: 'quote', text: 'Let your profits run and cut your losses short.', cite: 'Richard Donchian, nguyên tắc số 3 trong Donchian Trading Guidelines (StockCharts ChartSchool)' },

      { type: 'h', text: 'Đặt mục tiêu: theo vùng trước, kiểm tra bằng R sau' },
      { type: 'p', text: 'Mục tiêu hợp lý là nơi thị trường có lý do để dừng lại: <strong>vật cản gần nhất phía trước</strong>: đỉnh H4 gần nhất với long, đáy H4 gần nhất với short. Nếu vật cản đó cách giá vào dưới 2R thì setup không đạt hạng A (bài [[c5-b5]]), không vào ngay từ đầu.' },
      { type: 'figure', name: 'trade-plan', caption: 'Các mốc 1R, 2R, 3R tính từ khoảng dừng lỗ. Vật cản gần nhất phải nằm từ 2R trở ra.' },
      { type: 'table', head: ['Mốc (long BTC vào 80.000, dừng lỗ 78.160, 1R = 1.840)', 'Giá', 'Việc cần làm'], rows: [
        ['1R', '81.840', 'Không chốt. Chỉ dời dừng lỗ nếu đã có đáy H4 mới cao hơn giá vào (bài [[c5-b7]]).'],
        ['2R', '83.680', 'Chốt 50% bằng limit reduce-only đặt sẵn, dời phần còn lại về hòa vốn. Nếu vùng kháng cự H4 đầu tiên bắt đầu dưới 83.680 thì setup chưa đủ 2R và không được vào.'],
        ['3R hoặc vùng D1 tiếp theo', '85.520 / vùng 86.000', 'Phần còn lại kéo dừng lỗ theo cấu trúc H4.']
      ] },

      { type: 'h', text: 'Chốt từng phần: 50% tại 2R, phần còn lại trailing' },
      { type: 'p', text: 'Quy tắc: <strong>chốt 50% tại 2R, đồng thời dời dừng lỗ phần còn lại về ít nhất giá vào cộng phí</strong>. Sau đó kéo theo cấu trúc. Mức hòa vốn sau phí của long là giá vào × 1,001, ví dụ 80.080 cho lệnh vào ở 80.000. Muốn chia đôi được, vị thế BTC phải từ 0,004 trở lên để mỗi nửa đạt mức tối thiểu 0,002 BTC của sàn (nếu giá quanh 49.000). Nhỏ hơn thì chốt toàn bộ ở 2R.' },
      { type: 'calc', title: 'Chốt 50% tại 2R rồi kéo dừng lỗ (tài khoản 2.000 USDT, giả định, chưa trừ phí)', rows: [['Vị thế', 'Long 0,01 BTC ở 80.000, dừng lỗ 78.160 → 1R = 0,01 × 1.840 = 18,4 USDT'], ['Chốt 50% tại 83.680', '0,005 × 3.680 = 18,4 USDT = 1R đã khóa'], ['Phần còn lại chạm hòa vốn', 'Tổng khoảng 18,4 USDT = 1R'], ['Phần còn lại chạm 81.840 (đã dời theo đáy H4)', '0,005 × 1.840 = 9,2 → tổng 27,6 USDT = 1,5R'], ['Phần còn lại tới 86.000', '0,005 × 6.000 = 30 → tổng 48,4 USDT = 2,63R'], ['Nếu chốt toàn bộ tại 2R', '0,01 × 3.680 = 36,8 USDT = 2R']], result: 'Sau khi chốt 50% ở 2R, xấu nhất là khoảng 1R, 1,5R nếu đã dời lên 81.840, 2,63R nếu tới 86.000. Chốt một nửa không phải lúc nào cũng tốt hơn chốt hết ở 2R; điều cần là làm giống nhau mọi lần để nhật ký đo được.' },
      { type: 'callout', tone: 'note', title: 'Cách quản lý này chưa tạo ra lợi thế', text: 'Trong backtest hệ thống mẫu ở bài [[c7-b1]], cũng chốt 50% ở 2R, lệnh thắng trung bình +1,42R, lệnh thua −0,85R, tỷ lệ thắng 38%: gần hòa vốn.' },
      { type: 'p', text: 'Trên Binance Futures, lệnh chốt một phần nên là lệnh limit có tick <strong>Reduce-Only</strong> (chỉ giảm vị thế). Theo Binance, lệnh reduce-only chỉ làm giảm và không bao giờ làm tăng hay đảo chiều vị thế đang mở. Nhờ vậy, nếu vị thế đã đóng bởi dừng lỗ, lệnh chốt lời còn treo không thể vô tình mở một vị thế ngược chiều.' },

      { type: 'h', text: 'Trailing stop: kéo dừng lỗ theo cấu trúc H4' },
      { type: 'p', text: 'Trailing stop (dừng lỗ kéo theo) chỉ di chuyển theo hướng có lợi. Khóa học dùng cách theo cấu trúc: mỗi khi H4 xác nhận một đáy swing mới (đã có 2 nến đóng sau nó), nâng dừng lỗ lên <strong>đáy đó trừ 0,3 × ATR(14) H4</strong>. Nếu mức tính ra thấp hơn dừng lỗ hiện tại thì giữ nguyên.' },
      { type: 'p', text: 'Ví dụ: long 80.000, dừng lỗ đang ở 80.080, ATR 800. H4 xác nhận đáy 81.900 → dừng lỗ mới 81.900 − 240 = 81.660. Đáy sau ở 81.800 cho 81.560, thấp hơn, nên giữ 81.660.' },
      { type: 'more', title: 'Hai cách kéo dừng lỗ khác: EMA và Chandelier Exit', blocks: [{ type: 'p', text: 'Chọn một cách và ghi vào kế hoạch trước khi vào lệnh. Đổi cách giữa chừng thì nhật ký không so sánh được.' }, { type: 'table', head: ['Phương pháp', 'Quy tắc cho long (short làm ngược lại)', 'Lưu ý'], rows: [['Theo EMA', 'Đóng phần còn lại bằng market reduce-only ngay sau khi một nến H4 đóng dưới EMA 20 H4. Dừng lỗ cứng vẫn nằm trên sàn.', 'Dễ bị thoát sớm khi thị trường đi ngang.'], ['Chandelier Exit', 'Dừng lỗ = Đỉnh cao nhất 22 kỳ − 3 × ATR(22). Chỉ nâng lên, không hạ xuống.', 'Hệ số khác 3 phải tự backtest.']] }, { type: 'formula', title: 'Chandelier Exit (Charles Le Beau)', expr: 'Long: Dừng lỗ = Đỉnh cao nhất 22 kỳ − 3 × ATR(22). Short: Dừng lỗ = Đáy thấp nhất 22 kỳ + 3 × ATR(22)', vars: [['22 kỳ', '22 nến của khung đang dùng'], ['3', 'Hệ số mặc định']], note: 'Ví dụ giả định trên H4: đỉnh cao nhất 22 nến = 86.500, ATR(22) = 900 → 86.500 − 2.700 = 83.800. Nếu dừng lỗ hiện tại thấp hơn 83.800 thì nâng lên; nếu cao hơn thì giữ nguyên.' }] },
      { type: 'callout', tone: 'warn', title: 'Không nhìn PnL từng phút', text: 'Khi dừng lỗ và lệnh chốt 50% đã nằm trên sàn, con số PnL nhảy lên xuống không cho bạn thêm thông tin nào. Chỉ xem lệnh vào giờ đóng nến H4, cập nhật dừng lỗ nếu cần, rồi đóng ứng dụng. Tắt thông báo PnL; chỉ giữ cảnh báo giá tại các mức trong kế hoạch.' },

      { type: 'h', text: 'Thêm vị thế đúng cách (pyramiding) và nhồi lệnh thua' },
      { type: 'p', text: 'Pyramiding (thêm vị thế theo hình kim tự tháp) là cộng thêm khối lượng vào lệnh ĐANG LÃI khi xu hướng cho một setup mới. Làm đúng thì rủi ro tổng không tăng. Ba điều kiện bắt buộc: <strong>(1) lệnh gốc đã có dừng lỗ dời lên ít nhất hòa vốn; (2) lần thêm là một setup hợp lệ mới (pullback + kích hoạt), có dừng lỗ theo cấu trúc mới; (3) nếu dừng lỗ chung bị chạm, tổng kết quả của cả vị thế không âm, đã tính phí</strong>. Khối lượng lần thêm nhỏ hơn hoặc bằng lần trước. Ở chế độ one-way (mỗi hợp đồng chỉ có một vị thế), hai lần vào gộp thành một vị thế với một giá trung bình, nên phải sửa lệnh dừng lỗ cho phủ đủ khối lượng mới.' },
      { type: 'calc', title: 'Pyramiding: rủi ro tổng không tăng (giả định)', rows: [
        ['Lần 1', 'Long 0,005 BTC ở 80.000, dừng lỗ 78.160, rủi ro 9,2 USDT'],
        ['Giá chạy', 'Giá lên 83.000; H4 đã xác nhận đáy mới 81.540 sau một nhịp hồi và có nến kích hoạt mới'],
        ['Dời dừng lỗ lần 1', 'Dời lên 81.300 (81.540 trừ đệm 240) → lần 1 đã khóa lãi 0,005 × 1.300 = 6,5 USDT'],
        ['Lần 2 (nhỏ hơn)', 'Thêm 0,003 BTC ở 83.000, dừng lỗ chung 81.300 → rủi ro riêng = 0,003 × 1.700 = 5,1 USDT'],
        ['Giá vào trung bình', '(0,005 × 80.000 + 0,003 × 83.000) ÷ 0,008 = 649 ÷ 0,008 = 81.125 < dừng lỗ 81.300'],
        ['Nếu dừng lỗ chung bị chạm', '+6,5 − 5,1 = +1,4 USDT; trừ phí khoảng 0,65 còn +0,75 USDT'],
        ['Kiểm tra trên sàn', 'Lệnh Stop-Market 81.300 phải phủ đủ 0,008 BTC, không chỉ 0,005 ban đầu']
      ], result: 'Vị thế lớn hơn (0,008 BTC), nhưng nếu dừng lỗ khớp đúng giá thì kịch bản xấu nhất vẫn không âm. Trượt giá có thể làm nó âm nhẹ.' },
      { type: 'calc', title: 'Nhồi lệnh thua (average down): rủi ro phình to (giả định)', rows: [
        ['Lần 1', 'Long 0,005 BTC ở 80.000, kế hoạch dừng lỗ 78.160 (rủi ro 9,2 USDT)'],
        ['Giá xuống 78.500', 'Hủy dừng lỗ, mua thêm 0,01 BTC "để hạ giá vốn"'],
        ['Giá xuống 77.000', 'Mua thêm 0,02 BTC'],
        ['Tổng vị thế', '0,035 BTC; vốn bỏ ra = 400 + 785 + 1.540 = 2.725 USDT; giá vốn trung bình = 2.725 ÷ 0,035 ≈ 77.857'],
        ['Giá xuống 75.000', 'Lỗ = 2.725 − 0,035 × 75.000 = 2.725 − 2.625 = 100 USDT'],
        ['Quy ra R', '100 ÷ 9,2 ≈ 10,9R = 10% tài khoản; đòn bẩy thật tăng từ 0,4x lên khoảng 2,7x (2.725 ÷ 1.000)']
      ], result: 'Cùng một ý tưởng sai, người giữ dừng lỗ mất 1R; người nhồi lệnh mất gần 11R và vị thế còn đang lớn nhất đúng lúc giá xấu nhất. Nếu giá xuống tiếp, con số tiếp tục phình ra. Xem thêm ở bài [[c5-b10]].' },
      { type: 'callout', tone: 'risk', title: 'Ranh giới không được vượt', text: 'Chỉ thêm vào lệnh đang lãi, có dừng lỗ mới, có setup mới. Không bao giờ thêm vào lệnh đang lỗ, không bao giờ thêm khi đã hủy hoặc dời xa dừng lỗ. Trong 30 lệnh demo đầu, chưa dùng pyramiding.' },

      { type: 'h', text: 'Khi nào đóng lệnh sớm và thói quen quản lý mỗi nến' },
      { type: 'steps', items: [
        { title: 'Chỉ xem lệnh vào giờ đóng nến H4', text: 'Giờ Việt Nam: 03:00, 07:00, 11:00, 15:00, 19:00, 23:00. Bạn không cần xem tất cả; chọn những mốc bạn thức và rảnh, còn lại để lệnh trên sàn tự chạy.' },
        { title: 'Trả lời 4 câu hỏi theo thứ tự', text: '(1) Bối cảnh D1 còn nguyên không? (2) H4 có đáy (với long) hoặc đỉnh (với short) mới được xác nhận không, nếu có thì dời trailing theo quy tắc. (3) Lệnh chốt 50% reduce-only còn đúng giá, đúng khối lượng không? (4) Có tin lớn trong 4 giờ tới không, nếu có thì dừng lỗ đã nằm trên sàn chưa.' },
        { title: 'Ghi một dòng vào nhật ký', text: 'Ví dụ: "23:00, lệnh +1,3R, D1 còn nhãn tăng, dời dừng lỗ lên 81.660 theo đáy H4 81.900". Một dòng mỗi lần xem giúp bạn thấy mình có đang can thiệp ngoài kế hoạch không.' },
        { title: 'Đóng ứng dụng', text: 'Không có câu hỏi nào đòi hành động thì không làm gì. Phần lớn các lần xem sẽ kết thúc như vậy.' }
      ] },
      { type: 'example', title: 'Trailing cho lệnh short (giả định)', text: 'Short 0,1 ETH ở 3.000, dừng lỗ 3.092 (1R = 9,2 USDT). Giá giảm về 2.880 rồi hồi lên 2.940 và quay xuống: H4 xác nhận một đỉnh mới 2.940, thấp hơn giá vào. Lệnh đã lãi hơn 1R (3.000 − 92 = 2.908 đã bị vượt) và có đỉnh mới, nên dời dừng lỗ xuống 2.952 (trên đỉnh 2.940, đệm 12). Nếu bị chạm: 0,1 × (3.000 − 2.952) = +4,8 USDT. Giá tiếp tục giảm tới 2.816 (2R), chốt 0,05 ETH: 0,05 × 184 = 9,2 USDT; phần còn lại tiếp tục trailing trên mỗi đỉnh thấp hơn mới.' },
      { type: 'p', text: 'Dừng lỗ là điểm vô hiệu cuối cùng, nhưng đôi khi ý tưởng đã bị vô hiệu trước khi giá chạm dừng lỗ. Đóng sớm là hợp lệ khi có lý do nằm trong kế hoạch, không phải vì cảm giác lo.' },
      { type: 'list', items: [
        '<strong>Bối cảnh D1 đổi</strong>: nến D1 đóng dưới đáy swing gần nhất (với long).',
        '<strong>Vùng thất bại</strong>: nến H4 đóng dưới mép xa của vùng bạn dựa vào (với long), dù dừng lỗ chưa bị chạm.',
        '<strong>Hết thời gian</strong>: sau 12 nến H4 (2 ngày) mà giá chưa lần nào chạm 1R, đóng lệnh.',
        '<strong>Sự kiện bất thường</strong>: tin lớn ngoài lịch, sàn gặp sự cố, hoặc funding chạm ±0,05% mỗi 8 giờ theo chiều bạn phải trả. Giảm hoặc đóng, không gỡ dừng lỗ.',
        '<strong>Không phải lý do để đóng</strong>: "thấy lãi giảm từ 1,8R xuống 1,2R", "sợ", "người trong nhóm bảo đóng". Những điều đó đã được xử lý bằng quy tắc chốt từng phần và trailing.'
      ] },
      { type: 'scenario', title: 'Lệnh đã lãi 1,8R rồi quay đầu', setup: 'Long 0,01 BTC ở 80.000, dừng lỗ 78.160. Giá lên 83.300 (khoảng 1,8R), chưa tới mức chốt 50% ở 83.680, rồi điều chỉnh về 81.900. H4 vẫn đang tạo đáy cao hơn.', bad: 'Phong thấy PnL từ +33 USDT xuống +19 USDT trong 3 giờ, hoảng và đóng toàn bộ bằng market. Hôm sau giá lên 86.000. Phong tiếc, mở lệnh mới ở 86.000 không có setup, đòn bẩy cao hơn để bù.', good: 'Vy đã đặt sẵn limit reduce-only 0,005 BTC ở 83.680. Khi H4 xác nhận đáy 81.900, lệnh đã từng đạt trên 1R và đáy cao hơn giá vào, nên Vy dời dừng lỗ lên 81.660. Nếu bị chạm, lệnh vẫn lãi 0,9R. Nếu giá lên 83.680 thì một nửa được chốt, phần còn lại kéo theo cấu trúc. Vy không cần đoán trường hợp nào sẽ xảy ra.' }
    ],
    keyPoints: [
      'Vật cản gần nhất phải cách giá vào ít nhất 2R; gần hơn thì không vào.',
      'Chốt 50% tại 2R bằng limit reduce-only, dời phần còn lại về hòa vốn sau phí, rồi kéo theo đáy (đỉnh) H4 mới trừ 0,3 ATR.',
      'Dừng lỗ chỉ đi một chiều. Mức tính ra xa hơn mức hiện tại thì giữ nguyên.',
      'Chỉ thêm vị thế khi lệnh đang lãi, có setup mới, và dừng lỗ chung cho kết quả xấu nhất không âm sau phí.',
      'Đóng sớm khi D1 mất nhãn, vùng thất bại, hoặc 12 nến H4 chưa chạm 1R. PnL dao động không phải lý do.'
    ],
    practice: [
      'Chạy 5 lệnh trong <a href="/luyen-tap/phong-luyen">phòng luyện</a> tới khi đóng hẳn. Trước mỗi nến, viết hành động theo quy tắc: giữ, dời hay đóng. Xong khi cả 5 lệnh không có lần nào dời dừng lỗ xa hơn.',
      'Tính pyramiding: long 0,01 BTC ở 48.000, đã dời dừng lỗ lên 49.000. Giá 50.000, có setup mới, dừng lỗ chung 49.000. Thêm tối đa bao nhiêu để xấu nhất không âm? Đáp số: 0,010 BTC nếu quên phí, 0,009 BTC khi tính phí taker.',
      'Trên Demo Trading, mở 0,004 BTC rồi đặt limit reduce-only 0,002 BTC ở mức 2R. Xong khi bạn thấy lệnh này nằm riêng với lệnh dừng lỗ trong danh sách lệnh chờ.'
    ],
    quiz: [
      { q: 'Long 0,01 BTC ở 80.000, dừng lỗ 78.000 (1R = 20 USDT). Bạn chốt 50% tại 2R, dời dừng lỗ phần còn lại lên 82.000 và bị chạm ở đó. Tổng kết quả (chưa phí) là:', options: ['+40 USDT (2R)', '+20 USDT (1R)', '+30 USDT (1,5R)', '+10 USDT (0,5R)'], answer: 2, explain: '2R = 84.000. Chốt 0,005 × 4.000 = 20 USDT. Phần còn lại 0,005 × (82.000 − 80.000) = 10 USDT. Tổng 30 USDT = 1,5R. 40 USDT là nếu chốt toàn bộ tại 2R. 20 và 10 USDT bỏ sót một trong hai phần.' },
      { q: 'H4: đỉnh cao nhất 22 nến = 3.400, ATR(22) = 30. Dừng lỗ hiện tại của lệnh long ETH đang ở 3.330. Theo Chandelier Exit hệ số 3, bạn nên:', options: ['Hạ dừng lỗ xuống 3.310 cho đúng mức Chandelier', 'Giữ nguyên dừng lỗ ở 3.330, không hạ', 'Đóng lệnh ngay vì giá đang dưới đỉnh 22 nến', 'Nâng dừng lỗ lên 3.370 cho sát giá hơn'], answer: 1, explain: 'Chandelier = 3.400 − 3 × 30 = 3.310, thấp hơn 3.330. Trailing chỉ đi một chiều, nên giữ 3.330, không hạ xuống 3.310. 3.370 là dùng hệ số 1. Giá dưới đỉnh không phải tín hiệu đóng lệnh.' },
      { q: 'Lần 1: long 0,004 BTC ở 80.000, đã dời dừng lỗ lên 81.000. Bạn thêm 0,002 BTC ở 83.000 với dừng lỗ chung 81.000. Nếu dừng lỗ bị chạm, kết quả (chưa phí) là:', options: ['−4 USDT', '+4 USDT', '−8 USDT', '0 USDT'], answer: 3, explain: 'Lần 1: 0,004 × (81.000 − 80.000) = +4. Lần 2: 0,002 × (81.000 − 83.000) = −4. Tổng 0: kịch bản xấu nhất là hòa vốn, rủi ro tổng không tăng. −4 là chỉ tính lần 2; +4 là chỉ tính lần 1; −8 là nhầm dấu.' },
      { q: 'Tình huống nào là lý do HỢP LỆ để đóng lệnh long sớm, trước khi chạm dừng lỗ?', options: ['Nến D1 đóng dưới đáy swing gần nhất, D1 mất nhãn tăng', 'PnL giảm từ +1,8R xuống +1,2R chỉ trong 2 giờ, sợ mất hết lãi', 'Nhiều người trong nhóm chat nói thị trường sắp sập', 'Bạn thấy lo, mất ngủ và muốn đóng cho yên tâm'], answer: 0, explain: 'Bối cảnh D1 đổi là ý tưởng đã bị vô hiệu, nằm trong kế hoạch. PnL dao động đã được xử lý bằng chốt từng phần và trailing. Tin đồn nhóm chat không phải dữ kiện của kế hoạch. Lo đến mất ngủ thường là dấu hiệu khối lượng quá lớn: hãy giảm ở lệnh sau.' }
    ],
    sources: [
      { title: 'Chandelier Exit', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-overlays/chandelier-exit', note: 'StockCharts ChartSchool, tiếng Anh: công thức 22 kỳ, 3 × ATR' },
      { title: 'ATR Trailing Stops', url: 'https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/atr-trailing-stops', note: 'StockCharts ChartSchool, tiếng Anh: trailing stop chỉ đi theo hướng xu hướng' },
      { title: 'Summary of Failed Orders in Binance Futures', url: 'https://www.binance.com/en/support/faq/detail/360039707291', note: 'Binance FAQ, tiếng Anh: quy tắc lệnh reduce-only và lý do bị từ chối' },
      { title: 'A Short Lesson on R and R-multiple', url: 'https://vantharp.com/wp-content/uploads/2018/06/A_Short_Lesson_on_R_and_R-multiple.pdf', note: 'Van Tharp Institute, tiếng Anh: R, R-multiple và kỳ vọng' },
      { title: 'Donchian Trading Guidelines', url: 'https://chartschool.stockcharts.com/table-of-contents/overview/donchian-trading-guidelines', note: 'StockCharts ChartSchool, tiếng Anh: để lãi chạy, cắt lỗ sớm' }
    ],
    updated: '2026-12'
  }
};

export default lessons;
