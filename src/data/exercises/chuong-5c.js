// Bài tập module 6 (nửa sau): kỷ luật, lỗi cháy tài khoản, short và phòng hộ. Định dạng: SCHEMA.md
import { f, price, floorStep } from '../../lib/num.js';

const TAKER = 0.0005, MMR = 0.004;

export default {
  'c5-b9': {
    goal: 'Mở lệnh đúng thứ tự, biết còn được rủi ro bao nhiêu trong ngày, và dừng đúng lúc.',
    parts: [
      {
        kind: 'order', id: 'open', title: 'Xếp thứ tự mở một lệnh', q: 'Từ lúc nến H4 vừa đóng tới lúc rời màn hình.',
        items: [
          { id: 'grade', t: 'Chấm bốn điều kiện và danh sách cấm' },
          { id: 'stop', t: 'Xác định dừng lỗ ngoài đáy (đỉnh) nhịp hồi' },
          { id: 'size', t: 'Tính khối lượng gồm phí, làm tròn xuống' },
          { id: 'mode', t: 'Chọn isolated và đặt thanh trượt 5x' },
          { id: 'fill', t: 'Gõ khối lượng và dừng lỗ stop-market vào phiếu' },
          { id: 'liq', t: 'Đọc giá thanh lý trên phiếu, so với quy tắc 3 lần' },
          { id: 'send', t: 'Bấm Mua/Long hoặc Bán/Short' },
          { id: 'check', t: 'Kiểm tra dừng lỗ đã nằm trên sàn' },
          { id: 'log', t: 'Ghi nhật ký rồi rời màn hình' }
        ],
        before: [
          ['grade', 'send', 'Chưa đạt hạng A thì không có lệnh nào để gửi.'],
          ['stop', 'size', 'Chưa có khoảng dừng lỗ thì chưa tính được khối lượng.'],
          ['size', 'fill', 'Khối lượng phải tính xong trước; trên phiếu chỉ gõ lại.'],
          ['mode', 'send', 'Có vị thế rồi thì không đổi được sang isolated, cũng không giảm được đòn bẩy isolated.'],
          ['mode', 'liq', 'Giá thanh lý phụ thuộc chế độ ký quỹ và thanh trượt, nên đặt trước rồi mới đọc.'],
          ['fill', 'send', 'Dừng lỗ phải đi cùng lệnh vào, không đặt sau.'],
          ['liq', 'send', 'Phát hiện thanh lý quá gần sau khi khớp thì phải nạp thêm tiền hoặc đóng mở lại.'],
          ['send', 'check', 'Chỉ kiểm tra được dừng lỗ sau khi lệnh đã khớp.'],
          ['check', 'log', 'Chưa chắc có dừng lỗ thì chưa được rời màn hình.']
        ]
      },
      {
        kind: 'num', id: 'room', title: 'Hôm nay còn được rủi ro bao nhiêu',
        make: r => {
          const cap = r.pick([1000, 2000, 3000, 5000]), R = cap / 100, lost = r.pick([0.5, 0.8, 1, 1.2]), open = r.pick([0.3, 0.4, 0.5]), left = Math.min(1, 2 - lost - open);
          const p = r.int(48000, 86000, 500), D = r.int(700, 1600, 50), sl = p - D, cost = D + (p + sl) * TAKER, q = floorStep(left * R / cost, 0.001);
          return {
            q: `Vốn ${f(cap)} USDT, 1R = 1% vốn. Hôm nay đã thua một lệnh ${f(lost)}R. Một lệnh ETH đang mở, nếu chạm dừng lỗ sẽ mất ${f(open)}R. Có setup hạng A: long BTC ở ${price(p)}, dừng lỗ ${price(sl)}, taker 0,05% mỗi chiều, bước 0,001 BTC.`,
            asks: [
              { id: 'left', label: 'Rủi ro tối đa cho lệnh mới', unit: 'R', ans: left, tol: 0.005, traps: [[2 - lost, 'Bạn quên lệnh đang mở. Nó vẫn có thể thua trong hôm nay.'], [2 - open, 'Bạn quên khoản lỗ đã chốt.'], [2 - lost - open, 'Đúng theo giới hạn ngày, nhưng mỗi lệnh còn trần riêng là 1R.'], [1, 'Trần 1R mỗi lệnh chưa đủ. Phải xét cả giới hạn 2R của ngày.']] },
              { id: 'q', label: 'Khối lượng BTC tối đa', unit: 'BTC', ans: q, tol: 0.001, traps: [[floorStep(R / cost, 0.001), 'Bạn dùng trọn 1R, trong khi hôm nay không còn đủ chỗ.'], [floorStep(left * R / D, 0.001), 'Bạn quên phí hai chiều.'], [q + 0.001, 'Phải làm tròn xuống.']] }
            ],
            hints: ['Giới hạn ngày tính cả tiền đã mất lẫn tiền đang có thể mất.', 'Lấy số nhỏ hơn giữa 1R và phần còn lại của 2R, đổi ra USDT rồi mới tính khối lượng.'],
            steps: [`Đã dùng: ${f(lost)}R + ${f(open)}R = ${f(lost + open)}R, còn ${f(2 - lost - open)}R của giới hạn 2R`, `Trần mỗi lệnh 1R, nên được rủi ro ${f(left)}R = ${f(left * R)} USDT`, `Mỗi BTC mất ${price(D)} + ${f((p + sl) * TAKER)} phí = ${f(cost)}`, `${f(left * R)} ÷ ${f(cost)} = ${f(left * R / cost, 5)}, làm tròn xuống ${f(q, 3)} BTC`]
          };
        }
      },
      {
        kind: 'case', id: 'day', title: 'Đi hết một ngày xấu mà không phá quy tắc',
        intro: 'Vốn 2.000 USDT, 1R = 20 USDT, chưa có lệnh nào. Tháng 2, Mỹ theo giờ mùa đông, tối nay có CPI.',
        steps: [
          { s: '11:00. Lệnh đầu tiên chạm dừng lỗ, mất 1R. Mười phút sau giá quay lại đúng hướng bạn đoán.', opts: [
            { t: 'Vào lại ngay vì phân tích ban đầu vẫn đúng', why: 'Chưa có nến H4 kích hoạt mới. Vào lại vì tiếc là một lệnh không có setup.' },
            { t: 'Chờ nến H4 đóng lúc 15:00 rồi chấm lại từ đầu', good: true, why: 'Muốn vào lại thì phải là một setup mới, đủ bốn điều kiện tại giá mới.' },
            { t: 'Nới vùng đệm lên 1 ATR cho mọi lệnh từ giờ trở đi', why: 'Một lần bị quét chưa nói lên điều gì. Đổi quy tắc thì làm cuối tuần, sau ít nhất 30 lệnh.' } ] },
          { s: '15:00. Có setup hạng A, bạn vào với rủi ro 1R. 19:00 có thêm một setup hạng A ở ETH trong khi lệnh này vẫn mở, dừng lỗ chưa dời.', opts: [
            { t: 'Bỏ qua ETH: 1R đã mất cộng 1R đang mở là đủ 2R', good: true, why: 'Nếu cả hai lệnh cùng thua, ngày sẽ mất 3R.' },
            { t: 'Vào ETH 0,5R vì mới mở một lệnh, còn được một vị thế nữa', why: 'Số vị thế còn chỗ nhưng giới hạn lỗ ngày thì hết: có thể mất 2,5R.' },
            { t: 'Dời dừng lỗ lệnh BTC lên sát giá để lấy chỗ cho ETH', why: 'Dừng lỗ theo cấu trúc giá, không theo nhu cầu mở thêm lệnh.' } ] },
          { s: '20:10. Lệnh BTC đang lãi 0,6R. CPI ra lúc 20:30.', opts: [
            { t: 'Gỡ dừng lỗ tới 21:00 để khỏi bị quét râu nến', fatal: true, why: 'Đúng lúc giá dễ nhảy xa nhất lại không có gì chặn lỗ.' },
            { t: 'Mua thêm vì lệnh đang lãi và tin có thể đẩy giá lên', why: 'Đang trong khoảng cấm 20:00–21:00, và chưa đủ điều kiện thêm vị thế.' },
            { t: 'Giữ dừng lỗ trên sàn, có thể giảm bớt khối lượng', good: true, why: 'Khoảng cấm chỉ cấm mở lệnh mới. Lệnh cũ giữ được miễn dừng lỗ còn nguyên.' } ] },
          { s: '20:31. Giá giật, lệnh BTC chạm dừng lỗ, mất 1,1R vì trượt. 23:00 có một setup hạng A.', opts: [
            { t: 'Vào nửa khối lượng vì đã hết khoảng cấm tin', why: 'Hết khoảng cấm tin nhưng ngày đã mất 2,1R và thua 2 lệnh liên tiếp.' },
            { t: 'Nghỉ tới ngày mai và ghi mức trượt vào nhật ký', good: true, why: 'Chạm hai giới hạn cùng lúc. Setup hạng A không vượt được giới hạn ngày.' },
            { t: 'Vào trên tài khoản khác để không tính vào ngày này', why: 'Cùng một người, cùng số tiền. Đây là cách lách quy tắc.' } ] }
        ]
      }
    ]
  },

  'c5-b10': {
    goal: 'Đọc một lịch sử lệnh, chỉ ra lỗi làm cháy tài khoản và tính được nó đắt bao nhiêu.',
    parts: [
      {
        kind: 'sort', id: 'log', title: 'Tìm lỗi trong lịch sử lệnh của người khác', q: 'Tài khoản 1.000 USDT, 1R = 10 USDT. Mỗi dòng trích từ nhật ký một tuần của một người. Xếp vào lỗi chính.',
        groups: [['stop', 'Phá dừng lỗ'], ['add', 'Nhồi lệnh thua'], ['revenge', 'Tăng rủi ro theo cảm xúc'], ['ok', 'Đúng quy tắc']],
        items: [
          { t: 'Thứ Hai: long 0,006 BTC, dừng lỗ 1R. Giá chạm mức đó, lệnh dừng đã bị hủy từ trước 2 phút. Đóng ở −4,5R', g: 'stop', why: 'Hủy dừng lỗ khi lệnh đang lỗ. Quy tắc chặn: dừng lỗ nằm trên sàn và không được gỡ.' },
          { t: 'Thứ Ba: mua 0,004 BTC ở 62.000, rồi 0,008 ở 61.000, rồi 0,016 ở 60.000, không có lần nào đang lãi', g: 'add', why: 'Khối lượng gấp đôi mỗi khi giá đi ngược. Quy tắc chặn: chỉ thêm vào lệnh đang lãi, có setup mới.' },
          { t: 'Thứ Tư: thua 1R lúc 9:00, 9:20 mở lệnh rủi ro 2R, thua tiếp, 9:45 mở lệnh rủi ro 4R', g: 'revenge', why: 'Rủi ro tăng gấp đôi sau mỗi lệnh thua. Quy tắc chặn: thua 2 lệnh liên tiếp thì nghỉ, % rủi ro cố định.' },
          { t: 'Thứ Năm: thua 1R, thua 0,9R, không có lệnh nào nữa cho tới sáng thứ Sáu', g: 'ok', why: 'Ngày lỗ nhưng dừng đúng lúc. Lỗ trong quy tắc không phải là lỗi.' },
          { t: 'Thứ Sáu: dừng lỗ ban đầu 78.200, dời xuống 77.600, rồi 76.900. Lệnh đóng ở −2,8R', g: 'stop', why: 'Mỗi lần dời xa hơn là tăng rủi ro khi bằng chứng đang chống lại mình.' },
          { t: 'Thứ Bảy: sau 4 lệnh thắng, lệnh kế tiếp rủi ro 6% vốn thay vì 1%', g: 'revenge', why: 'Chuỗi thắng không làm lệnh sau dễ thắng hơn. Đây là all-in thu nhỏ.' },
          { t: 'Chủ nhật: lệnh đang lãi 1,4R, H4 có đáy mới cao hơn giá vào, kéo dừng lỗ lên dưới đáy đó', g: 'ok', why: 'Dời về phía giảm rủi ro, đủ hai điều kiện.' }
        ]
      },
      {
        kind: 'num', id: 'dbl', title: 'Nhồi gấp đôi thì còn chịu được bao xa',
        make: r => {
          const cap = r.pick([1000, 1500, 2000]), q0 = r.pick([0.005, 0.01]), p0 = r.int(50000, 84000, 1000), d = r.int(1000, 2400, 200), n = 4;
          let Q = 0, C = 0; const L = [];
          for (let i = 0; i < n; i++) { const q = q0 * 2 ** i, p = p0 - d * i; Q += q; C += q * p; L.push([q, p]); }
          const avg = C / Q, dead = avg - cap / Q;
          return {
            q: `Tài khoản ${f(cap)} USDT. Một người long ${f(q0, 3)} BTC ở ${price(p0)}, rồi cứ giá giảm ${price(d)} USDT lại mua gấp đôi lần trước, tổng cộng ${n} lần mua. Bỏ qua phí và ký quỹ duy trì.`,
            asks: [
              { id: 'avg', label: 'Giá vốn trung bình', unit: 'USDT', ans: avg, tol: 0.002, traps: [[p0 - d * (n - 1) / 2, 'Bạn lấy trung bình cộng các mức giá. Lần sau mua nhiều hơn nên phải tính theo khối lượng.'], [p0 - d * (n - 1), 'Đây là giá của lần mua cuối.']] },
              { id: 'lev', label: 'Đòn bẩy thật sau lần mua cuối (tính theo tổng tiền mua)', unit: 'x', ans: C / cap, tol: 0.015, traps: [[q0 * p0 / cap, 'Đây là đòn bẩy của lần mua đầu tiên.'], [L[n - 1][0] * L[n - 1][1] / cap, 'Bạn mới tính lần mua cuối. Phải cộng cả bốn lần.']] },
              { id: 'dead', label: 'Giá làm lỗ bằng cả tài khoản', unit: 'USDT', ans: dead, tol: 0.003, traps: [[p0 - cap / Q, 'Bạn đo từ giá mua đầu. Lãi lỗ của cả vị thế tính từ giá vốn trung bình.'], [avg - cap / q0, 'Bạn dùng khối lượng lần đầu. Lúc này vị thế đã lớn gấp nhiều lần.']] }
            ],
            hints: ['Tổng khối lượng sau bốn lần gấp đôi bằng mấy lần khối lượng đầu?', 'Khoảng giá còn chịu được = tài khoản ÷ tổng khối lượng, đo từ giá vốn trung bình.'],
            steps: [`Bốn lần mua: ${L.map(([q, p]) => `${f(q, 3)} ở ${price(p)}`).join('; ')}`, `Tổng ${f(Q, 3)} BTC, tổng tiền ${f(C)} USDT, trung bình ${f(avg, 0)}`, `Đòn bẩy thật: ${f(C)} ÷ ${f(cap)} = ${f(C / cap)}x`, `Lỗ hết tài khoản khi giá giảm ${f(cap / Q, 0)} dưới giá vốn: ${f(dead, 0)}, tức ${f((1 - dead / p0) * 100, 1)}% dưới giá mua đầu`, `Nếu chỉ giữ lần mua đầu, giá về 0 cũng chỉ mất ${f(q0 * p0)} USDT`]
          };
        }
      },
      {
        kind: 'num', id: 'edge', title: 'Thói quen dời dừng lỗ lấy đi bao nhiêu kỳ vọng',
        make: r => {
          const w = r.pick([35, 40, 45, 50]), W = r.pick([1.5, 1.8, 2, 2.2]), part = r.pick([25, 50]), bad = r.pick([2, 2.5, 3]), n = r.pick([50, 100]);
          const z = x => Math.round(x * 1e6) / 1e6, l = z((1 - w / 100) * (1 + part / 100 * (bad - 1))), g = z(w / 100 * W - (1 - w / 100)), e = z(w / 100 * W - l);
          return {
            q: `Một hệ thống thắng ${w}% số lệnh, lệnh thắng ${f(W)}R, lệnh thua 1R. Người dùng hay dời dừng lỗ, nên ${part}% số lệnh thua thành lỗ ${f(bad)}R. Tỷ lệ thắng không đổi.`,
            asks: [
              { id: 'g', label: 'Kỳ vọng khi làm đúng', unit: 'R/lệnh', ans: g, abs: 0.006, traps: [[w / 100 * W, 'Bạn mới tính phần thắng, chưa trừ phần thua.'], [w / 100 * W - 1, 'Bạn trừ 1R cho mọi lệnh. Chỉ lệnh thua mới mất 1R.']] },
              { id: 'e', label: 'Kỳ vọng khi có thói quen này', unit: 'R/lệnh', ans: e, abs: 0.006, traps: [[w / 100 * W - (1 - w / 100) * bad, 'Bạn cho mọi lệnh thua đều bị dời. Chỉ một phần bị như vậy.'], [w / 100 * W - (1 - w / 100) * part / 100 * bad, 'Bạn quên phần lệnh thua còn lại vẫn mất 1R.']] },
              { id: 'n', label: `Chênh lệch sau ${n} lệnh`, unit: 'R', ans: (g - e) * n, tol: 0.03, traps: [[e * n, 'Đây là tổng kết quả khi có thói quen. Đề hỏi phần bị mất so với làm đúng.'], [g * n, 'Đây là tổng kết quả khi làm đúng. Phải trừ đi kết quả khi có thói quen.']] }
            ],
            hints: ['Tách ba nhóm: thắng, thua đúng 1R, và thua do dời dừng lỗ.', 'Kỳ vọng = tổng của tỷ lệ từng nhóm × kết quả của nhóm đó.'],
            steps: [`Làm đúng: ${f(w / 100)} × ${f(W)} − ${f(1 - w / 100)} × 1 = ${f(g, 3)}R`, `Lệnh thua trung bình khi hay dời: ${f(1 - part / 100)} × 1 + ${f(part / 100)} × ${f(bad)} = ${f(l / (1 - w / 100), 3)}R`, `Có thói quen: ${f(w / 100 * W, 3)} − ${f(1 - w / 100)} × ${f(l / (1 - w / 100), 3)} = ${f(e, 3)}R`, `Sau ${n} lệnh: mất thêm ${f((g - e) * n, 1)}R chỉ vì một thói quen`]
          };
        }
      }
    ]
  },

  'c5-b11': {
    goal: 'Lập một lệnh short đủ số đo và tính được phần phòng hộ cho danh mục spot.',
    parts: [
      {
        kind: 'num', id: 'short', title: 'Lập kế hoạch một lệnh short',
        make: r => {
          const cap = r.pick([1000, 2000, 3000, 4000]), A = r.int(24, 56, 2), top = r.int(1600, 3000, 10), e = top - Math.round(A * r.pick([0.8, 1, 1.3, 1.6])), sl = top + 0.3 * A, D = sl - e, low = e - Math.round(D * r.pick([1.6, 1.8, 2.3, 2.6, 3])), R = cap * 0.005, cost = D + (e + sl) * TAKER, q = floorStep(R / cost, 0.001), k = (e - low) / D, liq = e * (1 + 0.2 - MMR);
          return {
            q: `Vốn ${f(cap)} USDT, rủi ro 0,5%. D1 có nhãn giảm, giá đóng dưới EMA 50. ETH hồi lên ${price(top)}, rồi một nến H4 đóng ở ${price(e)}, dưới đáy nến trước. ATR(14) H4 = ${price(A)}, đệm 0,3 ATR. Đáy H4 gần nhất ${price(low)}. Isolated 5x, MMR 0,4%, taker 0,05% mỗi chiều, bước 0,001 ETH.`,
            asks: [
              { id: 'sl', label: 'Dừng lỗ', unit: 'USDT', ans: sl, tol: 0.0005, traps: [[top - 0.3 * A, 'Bạn trừ vùng đệm như long. Với short, dừng lỗ nằm trên đỉnh.'], [e - D, 'Dừng lỗ của short phải nằm trên giá vào. Mức này là phía có lãi.'], [top, 'Thiếu vùng đệm.']] },
              { id: 'rr', label: 'Từ giá vào tới đáy gần nhất', unit: 'R', ans: k, tol: 0.02, traps: [[(e - low) / (top - e), 'Bạn quên vùng đệm trong 1R.'], [(top - low) / D, 'Bạn đo từ đỉnh nhịp hồi thay vì từ giá vào.']] },
              { id: 'q', label: 'Khối lượng tối đa', unit: 'ETH', ans: q, tol: 0.001, traps: [[floorStep(R / D, 0.001), 'Bạn quên phí hai chiều.'], [floorStep(2 * R / cost, 0.001), 'Bạn dùng rủi ro 1%. Đề cho 0,5%.'], [q + 0.001, 'Phải làm tròn xuống.']] },
              { id: 'liq', label: 'Giá thanh lý gần đúng', unit: 'USDT', ans: liq, tol: 0.0015, traps: [[e * (1 + 0.2 + MMR), 'Bạn cộng MMR. Nó làm thanh lý tới sớm hơn nên phải trừ.'], [e * (1 - 0.2 + MMR), 'Đây là công thức của long. Short bị thanh lý khi giá tăng.'], [e * 1.2, 'Bạn quên MMR.']] }
            ],
            hints: ['Với short: dừng lỗ và giá thanh lý ở trên, mục tiêu ở dưới.', '1R tính bằng khoảng từ giá vào lên dừng lỗ, đã gồm vùng đệm.'],
            steps: [`Dừng lỗ: ${price(top)} + 0,3 × ${price(A)} = ${f(sl, 1)}`, `1R = ${f(D, 1)}; tới đáy: ${price(e - low)} ÷ ${f(D, 1)} = ${f(k)}R. ${k >= 2 ? 'Đạt.' : 'Chưa đủ 2R: hạng B, không vào.'}`, `Khối lượng: ${f(R)} ÷ (${f(D, 1)} + ${f((e + sl) * TAKER)}) = ${f(R / cost, 5)}, làm tròn xuống ${f(q, 3)} ETH${k >= 2 ? '' : ' (chỉ để đối chiếu)'}`, `Giá thanh lý: ${price(e)} × 1,196 = ${f(liq, 0)}, cách gấp ${f((liq - e) / D, 1)} lần khoảng dừng lỗ`]
          };
        }
      },
      {
        kind: 'num', id: 'hedge', title: 'Phòng hộ một phần danh mục spot',
        make: r => {
          const S = r.pick([0.2, 0.4, 0.5, 1]), h = r.pick([25, 50, 75]), p = r.int(48000, 84000, 1000), mv = r.pick([-20, -15, -10, 10, 15, 20]), sh = S * h / 100, out = p * (1 + mv / 100), sp = S * (out - p), ft = sh * (p - out), lev = r.pick([2, 3]);
          return {
            q: `Bạn giữ ${f(S)} BTC ở ví spot, giá ${price(p)}, và short perpetual bằng ${h}% số đó, isolated ${lev}x. Giá đi tới ${price(out)}. Bỏ qua phí và funding. MMR 0,4%.`,
            asks: [
              { id: 'sh', label: 'Khối lượng short', unit: 'BTC', ans: sh, tol: 0.002, traps: [[sh * lev, 'Không nhân đòn bẩy. Phòng hộ tính theo số coin, đòn bẩy chỉ quyết định ký quỹ.'], [sh / lev, 'Không chia đòn bẩy. Khối lượng short là số coin cần bù.']] },
              { id: 'net', label: 'Lãi lỗ ròng cả hai chân (lỗ ghi số âm)', unit: 'USDT', ans: sp + ft, traps: [[sp, 'Đây là riêng phần spot. Còn phải cộng chân short.'], [ft, 'Đây là riêng chân short.'], [sp - ft, 'Hai chân đi ngược nhau: khi một chân lỗ thì chân kia lãi.'], [0, 'Chỉ bằng 0 khi hedge 100%.']] },
              { id: 'liq', label: 'Giá thanh lý của chân short', unit: 'USDT', ans: p * (1 + 1 / lev - MMR), tol: 0.0015, traps: [[p * (1 + 1 / lev + MMR), 'MMR phải trừ, không cộng.'], [p * (1 - 1 / lev + MMR), 'Đây là công thức của long.']] }
            ],
            hints: ['Phần còn chịu biến động = số coin spot − số coin short.', 'Coin ở ví spot không đỡ ký quỹ, nên giá thanh lý tính riêng cho chân short.'],
            steps: [`Short: ${f(S)} × ${h}% = ${f(sh, 3)} BTC`, `Spot: ${f(S)} × (${price(out)} − ${price(p)}) = ${f(sp)} USDT`, `Short: ${f(sh, 3)} × (${price(p)} − ${price(out)}) = ${f(ft)} USDT`, `Ròng: ${f(sp + ft)} USDT, bằng ${100 - h}% của mức không hedge`, `Thanh lý chân short: ${price(p)} × (1 + 1/${lev} − 0,004) = ${price(p * (1 + 1 / lev - MMR))}`]
          };
        }
      },
      {
        kind: 'pick', id: 'why', title: 'Tìm lý do không được short', q: 'Ghi chú của một người trước khi short BTC. Chọn mọi dòng đủ để hủy lệnh theo quy tắc của khóa học.',
        items: [
          { t: 'D1: đỉnh gần nhất cao hơn đỉnh trước, đáy gần nhất thấp hơn đáy trước', ok: true, why: 'Nhãn không rõ thì không được giao dịch theo hướng nào.' },
          { t: 'Funding +0,02% mỗi 8 giờ, long đang trả cho short', why: 'Bên short được nhận, chưa chạm ngưỡng nào.' },
          { t: 'Funding −0,03% mỗi 4 giờ trên hợp đồng này', ok: true, why: 'Tương đương −0,06% mỗi 8 giờ: short quá đông, dễ bị ép đóng.' },
          { t: 'Nến H4 kích hoạt có râu trên dài và đã đóng dưới đáy nến trước', why: 'Đó chính là điều kiện kích hoạt cho short.' },
          { t: 'Đáy H4 gần nhất chỉ cách giá vào 1,4R', ok: true, why: 'Thiếu chỗ chạy. Không được đặt mục tiêu xuyên qua đáy đó cho đủ 2R.' },
          { t: 'Giá đã tăng 5 ngày liền nên "sắp phải giảm"', ok: true, why: 'Tăng nhiều không phải bối cảnh giảm. Nếu D1 đang tăng thì chỉ được tìm long.' },
          { t: 'Đang có hedge short BTC, muốn thêm short BTC ở chế độ one-way', ok: true, why: 'Hai lệnh gộp thành một vị thế, dừng lỗ của lệnh này sẽ cắt luôn phần hedge. Dùng ETHUSDT.' },
          { t: 'Khoảng dừng lỗ 1,8 ATR, giá thanh lý gấp 6 lần khoảng đó', why: 'Nằm trong 1–3 ATR và đạt quy tắc 3 lần.' }
        ]
      }
    ]
  }
};
