// Bài tập module 4: Spot có kế hoạch. Định dạng: SCHEMA.md
import { f, price, floorStep } from '../../lib/num.js';

export default {
  'c4-b1': {
    goal: 'Tính đúng giá vốn DCA, biết còn cách điểm hòa vốn bao xa, và viết được một kế hoạch có điều kiện dừng lẫn cách bán.',
    parts: [
      {
        kind: 'num', id: 'avg', title: 'Giá vốn sau bốn kỳ mua',
        make: r => {
          const [p, s] = r.pick([[80, 1], [3000, 50], [80000, 1000]]), amt = r.pick([100, 200, 300]);
          const P = [p, Math.round(p * r.f(0.7, 0.88) / s) * s, Math.round(p * r.f(0.5, 0.66) / s) * s, Math.round(p * r.f(1.1, 1.3) / s) * s], cur = Math.round(p * r.f(0.5, 0.6) / s) * s;
          const q = P.reduce((a, x) => a + amt / x, 0), avg = amt * 4 / q, mean = P.reduce((a, x) => a + x, 0) / 4, pl = (cur / avg - 1) * 100, need = (avg / cur - 1) * 100;
          return {
            q: `Mỗi tháng bạn mua ${amt} USDT cùng một coin, bỏ qua phí. Bây giờ giá là ${price(cur)}.`,
            given: P.map((x, i) => [`Tháng ${i + 1}`, `giá ${price(x)}`]),
            asks: [
              { id: 'avg', label: 'Giá vốn trung bình', unit: 'USDT', ans: avg, tol: 0.003, traps: [[mean, 'Bạn lấy trung bình cộng bốn mức giá. Cùng số tiền thì giá thấp mua được nhiều coin hơn, nên giá vốn phải thấp hơn số này.'], [P.reduce((a, x) => a + x * x, 0) / (mean * 4), 'Bạn cho giá cao trọng số lớn hơn. DCA thì ngược lại.']] },
              { id: 'pl', label: 'Đang lãi hay lỗ bao nhiêu % (lỗ ghi số âm)', unit: '%', ans: pl, tol: 0.015, traps: [[(cur / mean - 1) * 100, 'Bạn so với trung bình cộng các mức giá. Phải so với giá vốn thật.'], [(cur / P[3] - 1) * 100, 'Bạn so với giá mua kỳ gần nhất.'], [-need, 'Bạn chia cho giá hiện tại. Mức lỗ tính trên giá vốn.']] },
              { id: 'need', label: 'Giá cần tăng bao nhiêu % để hòa vốn', unit: '%', ans: need, tol: 0.015, traps: [[-pl, 'Tăng đúng bằng mức đã lỗ thì chưa về tới giá vốn, vì phần trăm tăng tính trên số nhỏ hơn.'], [(mean / cur - 1) * 100, 'Đích cần tới là giá vốn thật, không phải trung bình cộng.']] }
            ],
            hints: ['Giá vốn = tổng tiền ÷ tổng số coin.', 'Lỗ chia cho giá vốn. Mức cần tăng chia cho giá hiện tại.'],
            steps: [`Số coin: ${P.map(x => `${amt} ÷ ${price(x)}`).join(' + ')} = ${f(q, 6)}`, `Giá vốn: ${f(amt * 4)} ÷ ${f(q, 6)} = ${f(avg, 2)} (trung bình cộng là ${f(mean, 2)})`, `So với giá vốn: ${price(cur)} ÷ ${f(avg, 2)} − 1 = ${f(pl, 1)}%`, `Cần tăng: ${f(avg, 2)} ÷ ${price(cur)} − 1 = ${f(need, 1)}%`]
          };
        }
      },
      {
        kind: 'pick', id: 'stop', title: 'Chọn điều kiện dừng dùng được', q: 'Điều kiện dừng dùng được là điều kiện mà hai người lạ kiểm tra cùng ngày sẽ trả lời giống nhau, và nó nói về luận điểm chứ không nói về giá vốn của bạn. Chọn mọi dòng đạt.',
        items: [
          { t: 'Hai sàn lớn trong danh sách của tôi thông báo gỡ niêm yết', ok: true, why: 'Có hoặc không, tra thông báo của sàn là biết.' },
          { t: 'Dự án không còn tiềm năng', why: 'Mỗi người hiểu "tiềm năng" một kiểu. Bạn sẽ luôn tìm được cớ để mua tiếp.' },
          { t: 'Mạng ngừng tạo khối quá 24 giờ', ok: true, why: 'Đo được bằng trình khám phá khối (explorer).' },
          { t: 'Lỗ 30% so với giá vốn', why: 'Giá vốn là chuyện của riêng bạn. DCA dài hạn đã tính trước việc giá giảm; điều kiện dừng phải nói về tài sản.' },
          { t: 'Tỷ trọng coin này vượt 5% danh mục', ok: true, why: 'Tính được bằng một phép chia, và nó giữ rủi ro trong giới hạn.' },
          { t: 'Khi thị trường có vẻ sắp vào mùa đông', why: 'Không có con số nào để kiểm tra. Đây là đoán thời điểm.' },
          { t: 'Bị hack mất trên 5% cung lưu hành và sau 30 ngày chưa có phương án bồi hoàn', ok: true, why: 'Có ngưỡng, có thời hạn, tra được.' }
        ]
      },
      {
        kind: 'write', id: 'plan', title: 'Viết kế hoạch DCA của bạn', q: 'Viết cho một tài sản, bằng số tiền thật bạn có thể bỏ ra. Chưa muốn mua gì thì viết kế hoạch giả định.',
        fields: [
          { id: 'buy', label: 'Mua bao nhiêu, ngày nào, trong bao lâu', rows: 2, ph: 'Số tiền mỗi kỳ, ngày mua, số tháng', min: 40, number: true, novague: true, checks: [{ re: /tháng|tuần|quý/i, msg: 'Chưa ghi lịch mua hoặc thời hạn.' }] },
          { id: 'stop', label: 'Hai điều kiện dừng kiểm tra được', rows: 3, ph: '1) … 2) …', min: 60, number: true, novague: true },
          { id: 'exit', label: 'Bán ra thế nào', rows: 2, ph: 'Khi hết thời hạn và khi điều kiện dừng xảy ra', min: 50, number: true, novague: true, checks: [{ re: /bán/i, msg: 'Chưa ghi khi nào bán và bán bao nhiêu.' }] }
        ],
        model: 'Mua 1.500.000 đồng BTC vào ngày 5 hằng tháng, trong 36 tháng, từ tiền còn lại sau khi đã có quỹ dự phòng 6 tháng. Dừng khi: 1) hai sàn lớn trong danh sách của tôi gỡ niêm yết; 2) BTC vượt 60% danh mục ở ngày kiểm tra quý. Bán: 6 tháng cuối, mỗi tháng bán 1/6 số coin; nếu điều kiện 1 xảy ra thì bán toàn bộ trong 3 ngày.',
        self: ['Số tiền mỗi kỳ không đụng tới quỹ dự phòng.', 'Người khác đọc điều kiện dừng sẽ kiểm tra được mà không cần hỏi lại tôi.', 'Tôi biết sẽ bán khi nào ngay cả khi giá đang lỗ.']
      }
    ]
  },

  'c4-b2': {
    goal: 'Lập trọn một lệnh spot có phí, tìm ra lỗi trong phiếu lệnh của người khác, và làm đúng thứ tự từ lúc khớp tới lúc đóng.',
    parts: [
      {
        kind: 'num', id: 'full', title: 'Lập một lệnh mua ETH đủ số',
        make: r => {
          const cap = r.pick([1000, 2000, 3000, 5000]), A = r.pick([40, 50, 60]), low = r.int(2400, 3200, 5), E = low + A * r.pick([0.8, 1, 1.3, 1.5]), stop = low - 0.3 * A, d = E - stop, hi = Math.round(E + d * r.pick([1.5, 1.7, 2.3, 2.8])), R = cap / 100;
          const c = d + (E + stop) * 0.001, raw = R / c, q = floorStep(raw, 0.0001), rr = (hi - E) / d;
          return {
            q: `Vốn ${f(cap)} USDT, rủi ro 1%, phí Spot 0,1% mỗi chiều. Bối cảnh, vùng và nến kích hoạt đều đạt. Bước khối lượng ETH là 0,0001.`,
            given: [['Giá vào', price(E)], ['Đáy nhịp lùi', price(low)], ['ATR(14) H4', f(A)], ['Đỉnh gần nhất', price(hi)]],
            asks: [
              { id: 'stop', label: 'Dừng lỗ, đệm 0,3 ATR', unit: 'USDT', ans: stop, tol: 0, abs: 0.9, traps: [[low, 'Đúng bằng đáy nhịp lùi, chưa có đệm.'], [E - 0.3 * A, 'Bạn trừ đệm từ giá vào. Đệm tính từ đáy nhịp lùi.']] },
              { id: 'rr', label: 'Từ giá vào tới đỉnh gần nhất', unit: 'R', ans: rr, tol: 0.012, traps: [[(hi - E) / (E - low), 'Khoảng dừng lỗ phải gồm cả phần đệm.'], [(hi - stop) / d, 'Phần lãi tính từ giá vào, không tính từ dừng lỗ.']] },
              { id: 'q', label: 'Khối lượng, làm tròn xuống theo bước', unit: 'ETH', ans: q, tol: 0, abs: 0.00004, traps: [[raw, 'Chưa làm tròn xuống theo bước 0,0001. Sàn sẽ từ chối số lẻ, còn làm tròn lên thì vượt 1R.'], [floorStep(R / d, 0.0001), 'Bạn quên phí hai chiều. Khi dừng lỗ khớp, bạn mất hơn 1R.'], [cap / E, 'Bạn dồn cả vốn. Khối lượng đi từ số tiền rủi ro, xem lại bài [[c6-b1]].'], [floorStep(R / (E - low + (E + low) * 0.001), 0.0001), 'Bạn tính theo đáy nhịp lùi, chưa trừ đệm.']] }
            ],
            hints: ['Chi phí mỗi ETH khi thua = khoảng dừng lỗ + (vào + dừng) × 0,1%.'],
            steps: [`Dừng lỗ: ${price(low)} − 0,3 × ${f(A)} = ${price(stop)}`, `Khoảng dừng lỗ: ${price(E)} − ${price(stop)} = ${f(d)}, tức ${f(d / A)} ATR (không quá 3)`, `R:R: (${price(hi)} − ${price(E)}) ÷ ${f(d)} = ${f(rr)}R. ${rr >= 2 ? 'Đạt.' : 'Dưới 2R: lập xong rồi bỏ. Khối lượng dưới đây chỉ để luyện tay.'}`, `Chi phí mỗi ETH: ${f(d)} + (${price(E)} + ${price(stop)}) × 0,1% = ${f(c, 3)}`, `Khối lượng: ${f(R)} ÷ ${f(c, 3)} = ${f(raw, 5)} → ${f(q, 4)} ETH`]
          };
        }
      },
      {
        kind: 'pick', id: 'bad', title: 'Tìm lỗi trong phiếu lệnh mua ETH', q: 'Vốn 1.000 USDT, Spot, phí 0,1% mỗi chiều. Chọn mọi dòng sai quy tắc. Các dòng còn lại hãy tự kiểm tra bằng số trước khi bỏ qua.',
        items: [
          { t: 'Nhãn D1 tăng, giá đóng D1 trên EMA 50', why: 'Đúng cả hai điều kiện bối cảnh.' },
          { t: 'Kích hoạt: nến H4 đang chạy đã vượt đỉnh nến trước', ok: true, why: 'Nến chưa đóng. Nó có thể đóng lại bên dưới, và khi đó chưa từng có kích hoạt.' },
          { t: 'Vào 2.980, dừng lỗ 2.870, đúng bằng đáy nhịp lùi', ok: true, why: 'Thiếu đệm 0,3 × ATR(14) H4. Một bóng nến chạm lại đáy là đủ quét.' },
          { t: 'Khối lượng 0,0863 ETH', why: '10 ÷ (110 + 5,85) ≈ 0,0863. Với dừng lỗ đang ghi thì số này tính đúng, có cả phí.' },
          { t: 'Đỉnh gần nhất 3.150, mục tiêu 1 đặt ở 3.200 cho đủ 2R', ok: true, why: 'Tới đỉnh gần nhất chỉ có 170 ÷ 110 ≈ 1,5R. Đặt mục tiêu sau vật cản không làm lệnh đạt 2R.' },
          { t: 'Chốt 50% ở 2R, rồi dời dừng lỗ về giá vào cộng phí', why: 'Đúng cách quản lý của khóa.' },
          { t: 'CPI công bố sau 20 phút, vào trước để đón sóng', ok: true, why: 'Không mở lệnh từ 30 phút trước tới 30 phút sau tin lớn.' },
          { t: 'Đang có 1 lệnh khác mở, rủi ro 1R', why: 'Thêm lệnh này là 2 lệnh, tổng 2R, vừa đúng giới hạn.' }
        ]
      },
      {
        kind: 'order', id: 'run', title: 'Xếp thứ tự một lệnh từ đầu tới cuối', q: 'Các bước của một lệnh mua Spot theo setup pullback.',
        items: [
          { id: 'ctx', t: 'Kiểm tra nhãn D1 và EMA 50' },
          { id: 'trig', t: 'Chờ nến H4 đóng trên đỉnh nến trước tại vùng' },
          { id: 'stop', t: 'Tính giá dừng lỗ từ đáy nhịp lùi và ATR' },
          { id: 'rr', t: 'Kiểm tra còn ít nhất 2R tới đỉnh gần nhất' },
          { id: 'size', t: 'Tính khối lượng có phí, làm tròn xuống' },
          { id: 'buy', t: 'Đặt limit mua' },
          { id: 'oco', t: 'Đặt hai lệnh OCO cho lượng coin vừa nhận' },
          { id: 'be', t: 'Mục tiêu 1 khớp: hủy OCO còn lại, đặt lại với dừng lỗ ở hòa vốn' },
          { id: 'log', t: 'Ghi kết quả bằng R vào nhật ký' }
        ],
        before: [
          ['ctx', 'trig', 'D1 không cho phép thì không cần chờ nến nào trên H4.'],
          ['trig', 'stop', 'Trước khi có nến kích hoạt, đáy nhịp lùi chưa chắc đã xong.'],
          ['stop', 'rr', 'Chưa có khoảng dừng lỗ thì chưa biết 1R dài bao nhiêu.'],
          ['stop', 'size', 'Khối lượng đi ra từ khoảng dừng lỗ, không đi ngược lại.'],
          ['rr', 'buy', 'Không đủ 2R thì không đặt lệnh.'],
          ['size', 'buy', 'Phải biết khối lượng trước khi đặt lệnh.'],
          ['buy', 'oco', 'Có coin rồi mới đặt được lệnh bán OCO. Đặt ngay khi khớp.'],
          ['oco', 'be', 'Chỉ dời về hòa vốn sau khi mục tiêu 1 đã khớp.'],
          ['be', 'log', 'Lệnh đóng xong mới có kết quả để ghi.']
        ]
      }
    ]
  },

  'c4-b3': {
    goal: 'Đặt dừng lỗ ở nơi ý tưởng sai, chỉ dời nó khi quy tắc cho phép, và viết kế hoạch người khác làm theo được.',
    parts: [
      { kind: 'chart', id: 'stop', task: 'stop', title: 'Đặt dừng lỗ trên nến thật', q: 'Hướng lệnh và giá vào đã có sẵn. Kéo dừng lỗ ra ngoài đáy (hoặc đỉnh) nhịp hồi, cộng đệm 0,3 × ATR(14) H4.', n: 4, need: 3 },
      {
        kind: 'case', id: 'manage', title: 'Quản lý một lệnh đang chạy', intro: 'Mua ETH Spot ở 3.000, dừng lỗ 2.930, 1R = 70 USDT mỗi ETH. ATR(14) H4 là 50. Giá giả định.',
        steps: [
          { s: 'Năm nến sau, giá lên 3.080 (1,1R). H4 chưa có đáy swing mới nào.', opts: [
            { t: 'Dời dừng lỗ về hòa vốn cho chắc', why: 'Đạt 1R mới là một nửa điều kiện. Chưa có đáy mới thì một nhịp lùi bình thường về 3.000 sẽ loại bạn.' },
            { t: 'Để nguyên dừng lỗ ở 2.930', good: true, why: 'Chỉ dời khi đã đạt 1R VÀ có đáy swing mới xác nhận cao hơn giá vào.' },
            { t: 'Chốt hết, vì lãi 1R là tốt rồi', why: 'Kế hoạch là chốt 50% ở 2R. Cắt lãi sớm làm R:R thật của bạn thấp hơn con số đã tính.' }] },
          { s: 'Giá lùi về 3.022 rồi lên 3.110. Đáy 3.022 đã có đủ 2 nến H4 bên phải.', opts: [
            { t: 'Dời dừng lỗ lên 3.007', good: true, why: '3.022 − 0,3 × 50 = 3.007. Đủ cả hai điều kiện: đã đạt 1R và đáy mới cao hơn giá vào.' },
            { t: 'Dời dừng lỗ lên 3.022', why: 'Đúng bằng đáy, không có đệm.' },
            { t: 'Dời dừng lỗ lên 3.095', why: 'Sát giá hiện tại, không dựa vào đáy nào. Một nến bình thường là đủ chạm.' }] },
          { s: 'Giá chạm 3.140, lệnh chốt 50% ở 2R đã khớp.', opts: [
            { t: 'Gỡ dừng lỗ, vì đã lãi nên không lỗ được nữa', fatal: true, why: 'Phần còn lại vẫn lỗ được. Một đêm giá sập sẽ lấy lại cả phần đã chốt.' },
            { t: 'Dùng tiền vừa chốt mua thêm ETH', why: 'Đó là một lệnh mới. Nó cần đủ điều kiện từ đầu, không phải phần thưởng của lệnh cũ.' },
            { t: 'Đặt lại lệnh cho phần còn lại, dừng lỗ từ 3.007 trở lên', good: true, why: '3.007 đã trên điểm hòa vốn gồm phí (3.006). Phần còn lại tiếp tục đi theo cấu trúc.' }] },
          { s: 'Một lệnh khác của bạn: qua 12 nến H4, cao nhất mới đạt +0,6R, giá đang ở −0,2R.', opts: [
            { t: 'Chờ tiếp, vì dừng lỗ chưa bị chạm', why: 'Quy tắc thời gian có sẵn trong kế hoạch: 12 nến H4 chưa chạm 1R thì đóng.' },
            { t: 'Đóng lệnh ở giá hiện tại, ghi −0,2R', good: true, why: 'Lỗ nhỏ và đúng kế hoạch.' },
            { t: 'Nới dừng lỗ thêm 0,5R để lệnh có chỗ thở', fatal: true, why: 'Dừng lỗ không bao giờ được dời ra xa.' }] }
        ], need: 4
      },
      {
        kind: 'write', id: 'plan', title: 'Viết kế hoạch người khác làm theo được', q: 'Viết quy tắc cho một lệnh mua Spot của bạn. Tưởng tượng bạn đưa tờ này cho người khác bấm lệnh thay trong lúc bạn đi vắng.',
        fields: [
          { id: 'in', label: 'Điều kiện vào lệnh', rows: 3, ph: 'Bối cảnh D1, vùng, nến kích hoạt', min: 80, number: true, novague: true, checks: [{ re: /D1/, msg: 'Chưa ghi điều kiện trên D1.' }, { re: /H4/, msg: 'Chưa ghi nến kích hoạt trên H4.' }] },
          { id: 'stop', label: 'Dừng lỗ và khối lượng', rows: 3, ph: 'Đặt ở đâu, đệm bao nhiêu, rủi ro bao nhiêu %', min: 60, number: true, novague: true, checks: [{ re: /ATR/i, msg: 'Chưa ghi khoảng đệm theo ATR.' }, { re: /%/, msg: 'Chưa ghi % vốn rủi ro.' }] },
          { id: 'out', label: 'Quản lý và thoát lệnh', rows: 3, ph: 'Chốt ở đâu, dời dừng lỗ khi nào, hết giờ thì sao', min: 80, number: true, novague: true, checks: [{ re: /\dR|\d R/, msg: 'Chưa ghi mức chốt theo R.' }, { re: /nến|giờ|ngày/i, msg: 'Chưa ghi quy tắc thoát theo thời gian.' }] }
        ],
        model: 'Vào: nhãn D1 tăng và giá đóng D1 trên EMA 50; giá lùi từ 2 ATR về vùng H4 có 2 đáy swing cách nhau từ 5 nến; một nến H4 đóng trên đỉnh nến trước; còn ít nhất 2R tới đỉnh gần nhất; không có CPI, FOMC trong 30 phút tới. Dừng lỗ: dưới đáy nhịp lùi trừ 0,3 ATR(14) H4, khoảng dừng lỗ không quá 3 ATR. Rủi ro 1% vốn, khối lượng tính cả phí 0,1% mỗi chiều và làm tròn xuống. Thoát: chốt 50% ở 2R rồi dời phần còn lại về hòa vốn; dời sớm hơn chỉ khi đã đạt 1R và H4 xác nhận đáy cao hơn giá vào; sau 12 nến H4 chưa chạm 1R thì đóng.',
        self: ['Hai người đọc tờ này sẽ vào cùng một nến.', 'Từ tờ này tính được đúng một con số dừng lỗ và một con số khối lượng.', 'Không có câu nào cho phép dời dừng lỗ ra xa.']
      }
    ]
  },

  'c4-b4': {
    goal: 'Đo được danh mục mất bao nhiêu khi mọi thứ rơi cùng lúc, tính đúng lệnh tái cân bằng, và giữ rủi ro đang mở trong giới hạn.',
    parts: [
      {
        kind: 'num', id: 'crash', title: 'Danh mục còn lại bao nhiêu sau một đợt giảm chung',
        make: r => {
          const T = r.pick([1000, 2000, 5000, 10000]), W = r.pick([[50, 20, 10, 20], [45, 20, 10, 25], [35, 20, 30, 15], [40, 15, 25, 20]]), D = [r.pick([25, 30, 35]), r.pick([40, 45]), r.pick([60, 65, 70]), 0], nm = ['BTC', 'ETH', 'Altcoin', 'Stablecoin'];
          const V = W.map(w => T * w / 100), left = V.reduce((a, v, i) => a + v * (1 - D[i] / 100), 0), lost = (1 - left / T) * 100, avgD = (D[0] + D[1] + D[2]) / 3;
          return {
            q: `Danh mục ${f(T)} USDT. Một đợt giảm chung làm mọi nhóm coin rơi cùng lúc.`,
            given: nm.map((n, i) => [`${n}: ${W[i]}%`, D[i] ? `giảm ${D[i]}%` : 'giữ nguyên']),
            asks: [
              { id: 'left', label: 'Danh mục còn', unit: 'USDT', ans: left, tol: 0.004, traps: [[left - V[3], 'Bạn quên cộng phần stablecoin.'], [T * (1 - avgD / 100), 'Bạn lấy trung bình ba mức giảm áp lên cả danh mục. Mỗi nhóm có tỷ trọng khác nhau.'], [T - left, 'Đây là số tiền đã mất. Câu hỏi là còn lại bao nhiêu.']] },
              { id: 'need', label: 'Cần lãi bao nhiêu % để về lại số cũ', unit: '%', ans: (T / left - 1) * 100, tol: 0.015, traps: [[lost, 'Đây là mức đã mất. Phần trăm lãi tính trên số vốn nhỏ hơn, nên cần nhiều hơn.'], [T / left * 100, 'Bạn quên trừ 1.']] }
            ],
            hints: ['Tính từng nhóm: giá trị × (1 − mức giảm). Nhớ cả nhóm không giảm.'],
            steps: [...nm.map((n, i) => `${n}: ${f(V[i])} × ${f(1 - D[i] / 100)} = ${f(V[i] * (1 - D[i] / 100))}`), `Còn lại: ${f(left)} USDT, tức mất ${f(lost, 1)}%`, `Cần lãi: ${f(T)} ÷ ${f(left)} − 1 = ${f((T / left - 1) * 100, 1)}%`]
          };
        }
      },
      {
        kind: 'num', id: 'reb', title: 'Tái cân bằng cần bán bao nhiêu',
        make: r => {
          const T = r.pick([1000, 2000, 5000]), w = r.pick([40, 50]), W = [w, 20, 10, 70 - w], up = r.pick([50, 60, 80]), e = r.pick([10, 20]), al = r.pick([-30, -20]);
          const V = W.map(x => T * x / 100), N = [V[0] * (1 + up / 100), V[1] * (1 + e / 100), V[2] * (1 + al / 100), V[3]], S = N.reduce((a, x) => a + x, 0), pB = N[0] / S * 100, sell = N[0] - S * w / 100;
          return {
            q: `Mục tiêu: BTC ${W[0]}%, ETH 20%, altcoin 10%, stablecoin ${W[3]}%. Đầu quý danh mục ${f(T)} USDT đúng mục tiêu. Trong quý, BTC tăng ${up}%, ETH tăng ${e}%, altcoin giảm ${-al}%. Ngưỡng tái cân bằng ±5 điểm phần trăm.`,
            asks: [
              { id: 'p', label: 'Tỷ trọng BTC bây giờ', unit: '%', ans: pB, tol: 0.006, traps: [[N[0] / T * 100, 'Bạn chia cho tổng đầu quý (hoặc nhân thẳng tỷ trọng cũ với mức tăng). Tổng danh mục đã thay đổi.'], [pB - w, 'Đây là độ lệch so với mục tiêu, chưa phải tỷ trọng.']] },
              { id: 'sell', label: 'Cần bán bao nhiêu BTC để về đúng mục tiêu', unit: 'USDT', ans: sell, tol: 0.012, traps: [[N[0] - V[0], 'Bạn bán hết phần lãi, tức đưa BTC về giá trị đầu quý. Mục tiêu phải tính trên tổng mới.'], [S * w / 100, 'Đây là giá trị BTC sau khi bán, không phải số tiền cần bán.'], [N[0] - S * (w + 5) / 100, 'Bạn chỉ bán về mép ngưỡng. Khi đã vượt ngưỡng thì đưa về đúng mục tiêu.']] }
            ],
            hints: ['Tính giá trị mới của cả bốn nhóm, rồi cộng lại thành tổng mới.'],
            steps: [`Giá trị mới: BTC ${f(N[0])}, ETH ${f(N[1])}, altcoin ${f(N[2])}, stablecoin ${f(N[3])}; tổng ${f(S)}`, `Tỷ trọng BTC: ${f(N[0])} ÷ ${f(S)} = ${f(pB, 1)}%, lệch ${f(pB - w, 1)} điểm, vượt ngưỡng 5`, `Mục tiêu BTC trên tổng mới: ${f(S)} × ${w}% = ${f(S * w / 100)}`, `Cần bán: ${f(N[0])} − ${f(S * w / 100)} = ${f(sell)} USDT, chuyển sang stablecoin`]
          };
        }
      },
      {
        kind: 'case', id: 'risk', title: 'Giữ danh mục trong giới hạn', intro: 'Vốn giao dịch 2.000 USDT, 1R = 20 USDT (1%). Phần còn lại là danh mục dài hạn và stablecoin.',
        steps: [
          { s: 'Bạn đang mở một lệnh mua SOL rủi ro 1R. Một setup mua AVAX đủ điều kiện xuất hiện, hôm nay chưa có lệnh thua nào.', opts: [
            { t: 'Vào với 1R, và hiểu rằng hai lệnh có thể cùng thua', good: true, why: 'Đủ giới hạn: 2 lệnh, 2R. Nhưng hai altcoin thường rơi cùng nhau, nên hãy coi đây là một rủi ro 40 USDT.' },
            { t: 'Vào với 2R, vì hai coin khác nhau nên rủi ro đã chia', why: 'Tổng thành 3R, vượt giới hạn 2R. Khác tên không có nghĩa là khác rủi ro.' },
            { t: 'Vào với 1R rồi mở thêm một lệnh nữa khi có setup', why: 'Lệnh thứ ba vượt giới hạn 2 lệnh mở và 2R.' }] },
          { s: 'Hôm sau, sáng bạn đóng một lệnh lỗ 1R. Hiện một lệnh khác đang mở, rủi ro 1R. Buổi chiều có setup mới.', opts: [
            { t: 'Vào với 1R, vì mới có một lệnh đang mở', why: 'Phải cộng cả phần đã lỗ trong ngày: 1R đã lỗ + 1R đang mở + 1R mới = 3R.' },
            { t: 'Không vào, vì 1R đã lỗ và 1R đang mở là hết 2R', good: true, why: 'Lỗ đã chốt trong ngày + rủi ro đang mở + lệnh mới không được quá 2R.' },
            { t: 'Đóng lệnh đang mở để lấy chỗ cho lệnh mới', why: 'Lệnh cũ còn đúng kế hoạch thì không có lý do đóng. Đổi lệnh vì ham lệnh mới là thêm phí và phá quy tắc.' }] },
          { s: '02:00 sáng, stablecoin chiếm 60% tiền mặt của bạn xuống 0,96 USD trên các sàn lớn. Chưa có thông báo nào từ tổ chức phát hành.', opts: [
            { t: 'Mua thêm ở 0,96 để ăn 4% khi nó về lại 1 USD', fatal: true, why: 'USDC từng hồi, UST thì không. Bạn đang cược cả vốn để lấy 4%.' },
            { t: 'Chờ thông báo chính thức rồi mới quyết định', why: 'Kế hoạch phải viết từ trước để không phải quyết định lúc này. UST từ 0,60 xuống 0,22 USD chỉ trong hơn một ngày.' },
            { t: 'Đổi sang loại khác theo phương án đã viết', good: true, why: 'Dưới 0,98 và chưa rõ lý do: làm theo phương án. Mất 4% của phần này rẻ hơn mất gần hết.' }] },
          { s: 'Tới ngày kiểm tra quý, altcoin X giảm 60% và tỷ trọng lệch −6 điểm. Tháng trước hai sàn lớn đã gỡ niêm yết X.', opts: [
            { t: 'Mua bù cho đủ tỷ trọng, vì đó là quy tắc tái cân bằng', why: 'Tái cân bằng chỉ mua bù khi lý do nắm giữ còn đúng.' },
            { t: 'Giữ nguyên, chờ giá hồi về giá vốn rồi bán', why: 'Giá vốn của bạn không ảnh hưởng gì tới giá thị trường. Điều kiện dừng đã xảy ra.' },
            { t: 'Bán phần X còn lại, chuyển tỷ trọng sang nhóm khác', good: true, why: 'Điều kiện dừng đã xảy ra: loại khỏi danh mục thay vì bình quân giá.' }] }
        ], need: 4
      }
    ]
  }
};
