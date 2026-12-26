// Bài tập module 5: Futures, cơ chế. Định dạng: SCHEMA.md
import { f, price, floorStep } from '../../lib/num.js';

const TAKER = 0.0005, MMR = 0.004;
const side = d => d === 1 ? 'long' : 'short';
const coin = r => r.bool(0.5)
  ? { s: 'BTC', p: r.int(48000, 90000, 500), step: 0.001, dp: 3 }
  : { s: 'ETH', p: r.int(1500, 3200, 20), step: 0.001, dp: 3 };

export default {
  'c5-b1': {
    goal: 'Tính được lãi lỗ ròng của một lệnh long hoặc short sau phí, trên đúng giá trị danh nghĩa.',
    parts: [
      {
        kind: 'num', id: 'pnl', title: 'Tính lãi lỗ ròng của một lệnh đã đóng',
        make: r => {
          const c = coin(r), d = r.bool() ? 1 : -1, win = r.bool() ? 1 : -1;
          const q = c.s === 'BTC' ? r.pick([0.01, 0.02, 0.05, 0.1]) : r.pick([0.2, 0.5, 1, 2]);
          const out = Math.round(c.p * (1 + d * win * r.int(10, 40, 5) / 1000));
          const gross = d * q * (out - c.p), fee = q * (c.p + out) * TAKER, net = gross - fee;
          return {
            q: `Bạn ${side(d)} ${f(q, 3)} ${c.s} ở ${price(c.p)} USDT và đóng ở ${price(out)} USDT. Vào và ra đều bằng lệnh market, phí taker 0,05% mỗi chiều, không đi qua mốc funding.`,
            asks: [
              { id: 'fee', label: 'Tổng phí', unit: 'USDT', ans: fee, traps: [[q * c.p * TAKER, 'Bạn mới tính phí lúc mở. Lúc đóng cũng trả phí, tính trên giá đóng.'], [Math.abs(gross) * TAKER, 'Phí tính trên giá trị danh nghĩa của vị thế, không tính trên phần lãi hay lỗ.']] },
              { id: 'net', label: 'Lãi lỗ ròng (lỗ thì ghi số âm)', unit: 'USDT', ans: net, tol: 0.003, traps: [[gross, 'Bạn quên trừ phí.'], [gross + fee, 'Phí luôn làm bạn thiệt: phải trừ đi, kể cả khi đang lỗ.'], [-net, 'Bạn ghi ngược dấu. Xem lại giá đi cùng hay ngược hướng lệnh.'], [-gross - fee, 'Bạn nhầm chiều: long lấy giá đóng trừ giá mở, short lấy giá mở trừ giá đóng.']] }
            ],
            hints: ['Hướng lệnh này lãi khi giá tăng hay khi giá giảm?', 'Mỗi chiều phí = khối lượng × giá của chiều đó × 0,05%.'],
            steps: [`Lãi lỗ gộp: ${f(q, 3)} × (${d === 1 ? `${price(out)} − ${price(c.p)}` : `${price(c.p)} − ${price(out)}`}) = ${f(gross)} USDT`, `Phí mở: ${f(q * c.p)} × 0,05% = ${f(q * c.p * TAKER, 3)} USDT`, `Phí đóng: ${f(q * out)} × 0,05% = ${f(q * out * TAKER, 3)} USDT`, `Lãi lỗ ròng: ${f(gross)} − ${f(fee, 3)} = ${f(net)} USDT`]
          };
        }
      },
      {
        kind: 'num', id: 'margin', title: 'Giá đi ngược thì mất bao nhiêu phần ký quỹ',
        make: r => {
          const n = r.pick([2000, 4000, 5000, 8000, 10000]), lev = r.pick([4, 5, 8, 10]), mv = r.pick([1.5, 2, 3, 4]), m = n / lev, loss = n * mv / 100;
          return {
            q: `Vị thế long danh nghĩa ${f(n)} USDT, ký quỹ ${f(m)} USDT. Giá giảm ${f(mv)}% rồi bạn đóng lệnh. Tính lỗ trước phí.`,
            asks: [
              { id: 'loss', label: 'Lỗ trước phí (số dương)', unit: 'USDT', ans: loss, traps: [[m * mv / 100, 'Bạn tính trên tiền ký quỹ. Lãi lỗ luôn tính trên giá trị danh nghĩa.'], [loss * lev, 'Danh nghĩa đã gồm đòn bẩy rồi, không nhân thêm lần nữa.']] },
              { id: 'pct', label: 'Khoản lỗ bằng bao nhiêu % ký quỹ', unit: '%', ans: loss / m * 100, traps: [[mv, 'Đây là mức giảm của giá. So khoản lỗ với tiền ký quỹ thì lớn hơn nhiều.'], [m / n * 100, 'Đây là tỷ lệ ký quỹ trên danh nghĩa, chưa liên quan tới khoản lỗ.']] },
              { id: 'be', label: 'Giá phải tăng bao nhiêu % để hòa phí taker hai chiều', unit: '%', ans: 0.1, abs: 0.002, traps: [[0.05, 'Đây là phí một chiều. Bạn trả cả lúc vào lẫn lúc ra.'], [0.1 * lev, 'Phí và lãi đều tính trên danh nghĩa nên đòn bẩy không đổi mức hòa vốn theo giá.']] }
            ],
            hints: ['Trong hai con số USDT của đề, số nào là quy mô thật của vị thế?', 'Phí hai chiều cộng lại là bao nhiêu phần trăm danh nghĩa?'],
            steps: [`Lỗ: ${f(n)} × ${f(mv)}% = ${f(loss)} USDT`, `So với ký quỹ: ${f(loss)} ÷ ${f(m)} = ${f(loss / m * 100)}%, tức gấp ${f(lev)} lần mức giảm của giá`, 'Hòa phí: 0,05% × 2 = 0,1% (tính gần đúng), dù ký quỹ bao nhiêu']
          };
        }
      },
      {
        kind: 'num', id: 'mix', title: 'Ôn lại: lập khối lượng cho một lệnh short',
        make: r => {
          const cap = r.pick([1000, 1500, 2000, 3000]), rk = r.pick([0.5, 1]), p = r.int(1600, 3000, 20), d = r.int(20, 60, 2), sl = p + d, R = cap * rk / 100;
          const cost = d + (p + sl) * TAKER, q = floorStep(R / cost, 0.001), loss = q * cost;
          return {
            q: `Tài khoản ${f(cap)} USDT, rủi ro ${f(rk)}% mỗi lệnh. Bạn định short ETH ở ${price(p)}, dừng lỗ ${price(sl)}, phí taker 0,05% mỗi chiều. Bước khối lượng 0,001 ETH.`,
            asks: [
              { id: 'q', label: 'Khối lượng', unit: 'ETH', ans: q, tol: 0.001, traps: [[floorStep(R / d, 0.001), 'Bạn quên phí nên lệnh lớn quá: thua sẽ mất hơn 1R.'], [q + 0.001, 'Bạn làm tròn lên. Phải làm tròn xuống để không vượt số tiền rủi ro.'], [floorStep(cap / p, 0.001), 'Đây là khối lượng mua bằng cả tài khoản, chưa dùng khoảng dừng lỗ.']] },
              { id: 'loss', label: 'Lỗ nếu chạm dừng lỗ, gồm phí', unit: 'USDT', ans: loss, traps: [[q * d, 'Bạn quên phí hai chiều.'], [q * p * TAKER * 2, 'Đây mới là phần phí.']] }
            ],
            hints: ['Bắt đầu từ số tiền rủi ro, không từ vốn hay đòn bẩy.', 'Chia số tiền rủi ro cho (khoảng dừng lỗ + (giá vào + giá dừng lỗ) × 0,05%).'],
            steps: [`Rủi ro: ${f(cap)} × ${f(rk)}% = ${f(R)} USDT`, `Mỗi ETH mất: ${price(d)} + (${price(p)} + ${price(sl)}) × 0,05% = ${f(cost, 3)} USDT`, `${f(R)} ÷ ${f(cost, 3)} = ${f(R / cost, 5)}, làm tròn xuống ${f(q, 3)} ETH`, `Lỗ thật: ${f(q, 3)} × ${f(cost, 3)} = ${f(loss)} USDT, không vượt ${f(R)}`]
          };
        }
      }
    ]
  },

  'c5-b2': {
    goal: 'Tách được đòn bẩy thật khỏi con số trên thanh trượt và biết thứ gì thật sự làm rủi ro tăng.',
    parts: [
      {
        kind: 'num', id: 'real', title: 'Tính đòn bẩy thật của cả tài khoản',
        make: r => {
          const cap = r.pick([1000, 2000, 2500, 4000]), a = cap * r.pick([0.4, 0.6, 0.8]), b = cap * r.pick([0.5, 0.9, 1.2]), la = r.pick([5, 8, 10]), lb = r.pick([4, 20, 25]), mv = r.pick([4, 5, 6, 8]);
          const m = a / la + b / lb, lev = (a + b) / cap, loss = (a + b) * mv / 100;
          return {
            q: `Tài khoản ${f(cap)} USDT đang có hai lệnh long. Giả sử cả hai coin cùng giảm ${f(mv)}% trước khi bạn kịp đóng.`,
            given: [['Lệnh BTC', `${f(a)} USDT danh nghĩa, thanh trượt ${la}x`], ['Lệnh ETH', `${f(b)} USDT danh nghĩa, thanh trượt ${lb}x`]],
            asks: [
              { id: 'm', label: 'Tổng ký quỹ bị khóa', unit: 'USDT', ans: m, traps: [[a + b, 'Đây là tổng danh nghĩa, chưa chia cho đòn bẩy của từng lệnh.'], [(a + b) / ((la + lb) / 2), 'Không lấy đòn bẩy trung bình được. Tính ký quỹ từng lệnh rồi cộng.']] },
              { id: 'lev', label: 'Đòn bẩy thật', unit: 'x', ans: lev, traps: [[la + lb, 'Thanh trượt không cộng lại thành đòn bẩy thật.'], [(a + b) / m, 'Bạn chia cho ký quỹ. Đòn bẩy thật so tổng danh nghĩa với cả tài khoản.'], [Math.max(a, b) / cap, 'Bạn mới tính một lệnh. Cộng danh nghĩa mọi vị thế đang mở.']] },
              { id: 'pct', label: 'Lỗ bằng bao nhiêu % tài khoản', unit: '%', ans: loss / cap * 100, traps: [[mv * 2, 'Cộng hai mức giảm không ra lỗ của tài khoản. Hãy tính trên tổng danh nghĩa.'], [mv, 'Đúng chỉ khi đòn bẩy thật bằng 1x.'], [loss / m * 100, 'Bạn chia cho ký quỹ. Đề hỏi so với tài khoản.']] }
            ],
            hints: ['Ký quỹ tính cho từng lệnh với thanh trượt của lệnh đó.', 'Đòn bẩy thật nhân với mức giảm của giá cho ra phần trăm tài khoản bị mất.'],
            steps: [`Ký quỹ: ${f(a)} ÷ ${la} + ${f(b)} ÷ ${lb} = ${f(m)} USDT`, `Đòn bẩy thật: (${f(a)} + ${f(b)}) ÷ ${f(cap)} = ${f(lev)}x`, `Lỗ: ${f(a + b)} × ${f(mv)}% = ${f(loss)} USDT = ${f(loss / cap * 100)}% tài khoản`, 'Đổi thanh trượt chỉ đổi dòng đầu tiên. Khoản lỗ giữ nguyên.']
          };
        }
      },
      {
        kind: 'sort', id: 'what', title: 'Kéo thanh trượt từ 5x lên 20x thì điều gì đổi', q: 'Vị thế isolated, khối lượng, giá vào và dừng lỗ giữ nguyên.',
        groups: [['change', 'Có thay đổi'], ['same', 'Không đổi']],
        items: [
          { t: 'Ký quỹ bị khóa cho vị thế', g: 'change', why: 'Ký quỹ = danh nghĩa ÷ đòn bẩy, nên còn một phần tư.' },
          { t: 'Khoảng cách tới giá thanh lý', g: 'change', why: 'Ký quỹ mỏng đi nên giá thanh lý lại gần: từ khoảng 19,6% còn 4,6%.' },
          { t: 'Số USDT mất khi chạm dừng lỗ', g: 'same', why: 'Bằng khối lượng × khoảng dừng lỗ cộng phí. Không có thanh trượt trong phép tính này.' },
          { t: 'Phí taker phải trả', g: 'same', why: 'Phí tính trên danh nghĩa.' },
          { t: 'Đòn bẩy thật của tài khoản', g: 'same', why: 'Tổng danh nghĩa và vốn đều không đổi.' },
          { t: 'Số tiền còn rảnh để mở lệnh khác', g: 'change', why: 'Ít ký quỹ bị khóa hơn. Đây là lý do nhiều người mở quá nhiều lệnh khi dùng thanh trượt cao.' },
          { t: 'Tỷ lệ thắng của phương pháp', g: 'same', why: 'Đòn bẩy không làm phân tích đúng hơn.' }
        ]
      },
      {
        kind: 'num', id: 'plan', title: 'Ôn lại: từ rủi ro ra khối lượng, đòn bẩy thật và ký quỹ',
        make: r => {
          const cap = r.pick([1000, 2000, 3000, 5000]), p = r.int(48000, 90000, 500), pc = r.pick([1.5, 2, 2.5, 3]), sl = Math.round(p * (1 - pc / 100) / 10) * 10, R = cap / 100, d = p - sl;
          const cost = d + (p + sl) * TAKER, q = floorStep(R / cost, 0.001), n = q * p;
          return {
            q: `Tài khoản ${f(cap)} USDT, rủi ro 1%. Long BTC ở ${price(p)}, dừng lỗ ${price(sl)}, taker 0,05% mỗi chiều, thanh trượt 5x isolated. Bước khối lượng 0,001 BTC.`,
            asks: [
              { id: 'q', label: 'Khối lượng', unit: 'BTC', ans: q, tol: 0.001, traps: [[q + 0.001, 'Làm tròn lên khiến lỗ vượt 1%. Luôn làm tròn xuống theo bước sàn.'], [R / cost, 'Sàn chỉ nhận bước 0,001 BTC. Làm tròn xuống.'], [floorStep(R * 5 / cost, 0.001), 'Bạn nhân thêm đòn bẩy. Khối lượng theo rủi ro không phụ thuộc thanh trượt.']] },
              { id: 'lev', label: 'Đòn bẩy thật', unit: 'x', ans: n / cap, tol: 0.02, traps: [[5, 'Đây là con số trên thanh trượt.'], [n / cap / 5, 'Bạn chia ký quỹ cho vốn. Đòn bẩy thật dùng danh nghĩa.']] },
              { id: 'm', label: 'Ký quỹ bị khóa', unit: 'USDT', ans: n / 5, tol: 0.02, traps: [[n, 'Đây là danh nghĩa, chưa chia 5.'], [R, 'Đây là số tiền rủi ro. Ký quỹ là tiền cọc, hai số khác nhau.']] }
            ],
            hints: ['Tính khối lượng trước. Thanh trượt chỉ dùng ở bước cuối.', 'Mỗi BTC mất khoảng dừng lỗ cộng phí hai chiều.'],
            steps: [`Rủi ro: ${f(R)} USDT; mỗi BTC mất ${price(d)} + ${f((p + sl) * TAKER)} phí = ${f(cost)}`, `${f(R)} ÷ ${f(cost)} = ${f(R / cost, 5)}, làm tròn xuống ${f(q, 3)} BTC`, `Danh nghĩa: ${f(q, 3)} × ${price(p)} = ${f(n)} USDT, đòn bẩy thật ${f(n / cap)}x`, `Ký quỹ ở 5x: ${f(n)} ÷ 5 = ${f(n / 5)} USDT`]
          };
        }
      }
    ]
  },

  'c5-b3': {
    goal: 'Tính được giá thanh lý và chọn thanh trượt sao cho dừng lỗ luôn chạy trước.',
    parts: [
      {
        kind: 'num', id: 'liq', title: 'Tính giá thanh lý và so với dừng lỗ',
        make: r => {
          const c = coin(r), d = r.bool() ? 1 : -1, lev = r.pick([5, 8, 10, 12, 15, 20, 25]), pc = r.pick([1.5, 2, 2.5, 3]), dist = 1 / lev - MMR, liq = c.p * (1 - d * dist), k = dist * 100 / pc;
          return {
            q: `Bạn ${side(d)} ${c.s} ở ${price(c.p)}, isolated ${lev}x, MMR 0,4%. Dừng lỗ cách giá vào ${f(pc)}%. Dùng công thức gần đúng.`,
            asks: [
              { id: 'liq', label: 'Giá thanh lý', unit: 'USDT', ans: liq, tol: 0.0008, traps: [[c.p * (1 - d / lev), 'Bạn quên MMR. Đây gần với giá phá sản; sàn đóng lệnh sớm hơn.'], [c.p * (1 + d * dist), d === 1 ? 'Bạn dùng công thức của short. Long bị thanh lý khi giá giảm.' : 'Bạn dùng công thức của long. Short bị thanh lý khi giá tăng.'], [c.p * (1 - d * (1 / lev + MMR)), 'MMR làm thanh lý đến sớm hơn, nên khoảng cách là 1/đòn bẩy trừ MMR.']] },
              { id: 'k', label: 'Khoảng cách thanh lý gấp mấy lần khoảng dừng lỗ', unit: 'lần', ans: k, tol: 0.02, traps: [[k - 1, 'Bạn đo từ dừng lỗ tới thanh lý. Quy tắc đo cả hai khoảng từ giá vào.'], [1 / k, 'Bạn chia ngược.']] }
            ],
            hints: ['Hướng lệnh này bị thanh lý khi giá đi lên hay đi xuống?', 'Khoảng cách tới thanh lý = 1 ÷ đòn bẩy − MMR.'],
            steps: [`Khoảng cách: 1 ÷ ${lev} − 0,4% = ${f(dist * 100)}%`, `Giá thanh lý: ${price(c.p)} × (1 ${d === 1 ? '−' : '+'} ${f(dist, 4)}) = ${price(liq)}`, `So với dừng lỗ: ${f(dist * 100)} ÷ ${f(pc)} = ${f(k)} lần`, k >= 3 ? 'Đạt quy tắc ít nhất 3 lần.' + (lev > 10 ? ' Nhưng thanh trượt vẫn vượt trần 10x của khóa học.' : '') : 'Chưa đủ 3 lần: phải hạ thanh trượt trước khi vào lệnh.']
          };
        }
      },
      {
        kind: 'num', id: 'max', title: 'Tìm thanh trượt tối đa cho một khoảng dừng lỗ',
        make: r => {
          const c = coin(r), d = r.bool() ? 1 : -1, pc = r.pick([3, 3.5, 4, 4.5, 5, 6]), sl = c.p * (1 - d * pc / 100), raw = 1 / (3 * pc / 100 + MMR), need = c.p * (1 - d * 3 * pc / 100);
          return {
            q: `Bạn ${side(d)} ${c.s} ở ${price(c.p)}, dừng lỗ ${price(sl)}, MMR 0,4%. Thanh trượt chỉ nhận số nguyên, trần của khóa học là 10x.`,
            asks: [
              { id: 'need', label: `Giá thanh lý phải ${d === 1 ? 'thấp' : 'cao'} hơn hoặc bằng`, unit: 'USDT', ans: need, tol: 0.001, traps: [[c.p * (1 - d * 2 * pc / 100), 'Bạn dùng 2 lần. Quy tắc là 3 lần khoảng dừng lỗ, đo từ giá vào.'], [sl - d * c.p * 3 * pc / 100, 'Bạn đo 3 lần từ dừng lỗ. Hãy đo từ giá vào.'], [sl, 'Đây là dừng lỗ. Thanh lý phải xa hơn nhiều.']] },
              { id: 'lev', label: 'Thanh trượt cao nhất được dùng', unit: 'x', ans: Math.min(10, Math.floor(raw)), tol: 0, traps: [[Math.ceil(raw), 'Làm tròn lên thì thanh lý lại gần hơn mức cho phép. Làm tròn xuống.'], [Math.floor(100 / pc), 'Đây là mức làm thanh lý rơi ngay cạnh dừng lỗ. Bạn quên nhân 3.'], [Math.floor(1 / (2 * pc / 100 + MMR)), 'Bạn dùng 2 lần thay vì 3 lần.']] }
            ],
            hints: ['Khoảng dừng lỗ là bao nhiêu phần trăm? Nhân 3 trước.', 'Đòn bẩy tối đa = 1 ÷ (3 × khoảng dừng lỗ + MMR), làm tròn xuống, không quá 10.'],
            steps: [`Khoảng dừng lỗ ${f(pc)}%, nhân 3 là ${f(3 * pc)}%`, `Giá thanh lý phải từ ${price(need)} trở ${d === 1 ? 'xuống' : 'lên'}`, `1 ÷ (${f(3 * pc / 100, 3)} + 0,004) = ${f(raw)}`, `Làm tròn xuống và áp trần: ${Math.min(10, Math.floor(raw))}x. Mặc định 5x cũng đạt.`]
          };
        }
      },
      {
        kind: 'case', id: 'night', title: 'Xử lý vị thế có giá thanh lý quá gần',
        intro: 'Bạn long BTC ở 80.000, isolated 25x, dừng lỗ Stop-Market 77.600. Khớp xong bạn mới nhìn lại phiếu lệnh.',
        steps: [
          { s: 'Giá thanh lý hiện khoảng 77.120. Bạn đánh giá thế nào?', opts: [
            { t: 'Ổn, vì dừng lỗ 77.600 vẫn cao hơn giá thanh lý', why: 'Chỉ cách nhau 500 USDT. Một cú trượt giá hay mark price nhảy nhanh là thanh lý chạy trước.' },
            { t: 'Không đạt: 3,6% so với 3% chỉ gấp 1,2 lần, cần 3 lần', good: true, why: 'Khoảng dừng lỗ 3% nên thanh lý phải cách ít nhất 9%, tức từ 72.800 trở xuống.' },
            { t: 'Không đạt, nhưng cứ để đó vì ký quỹ của lệnh này nhỏ', why: 'Biết sai mà để nguyên thì quy tắc không còn tác dụng. Còn cách sửa ngay được.' } ] },
          { s: 'Binance không cho giảm đòn bẩy của vị thế isolated đang mở. Bạn sửa bằng cách nào?', opts: [
            { t: 'Dời dừng lỗ lên 79.500 cho xa giá thanh lý hơn', why: 'Dừng lỗ theo cấu trúc giá, không theo giá thanh lý. Dời kiểu này dễ bị dao động thường quét.' },
            { t: 'Chuyển sang cross để cả ví đứng sau vị thế', fatal: true, why: 'Giá thanh lý xa hơn, nhưng nếu dừng lỗ trục trặc thì cả ví futures gánh một lệnh. Khóa học luôn dùng isolated.' },
            { t: 'Nạp thêm ký quỹ cho vị thế, hoặc đóng rồi mở lại ở 5x', good: true, why: 'Cả hai đẩy giá thanh lý ra xa mà không đổi khối lượng và số tiền rủi ro.' } ] },
          { s: 'Lệnh đã sửa xong. 1 giờ sáng giá rơi nhanh về 77.900 và bạn đang thức.', opts: [
            { t: 'Hủy dừng lỗ, chờ giá hồi vì giá thanh lý đã rất xa', fatal: true, why: 'Giá thanh lý xa là để bảo vệ dừng lỗ, không phải để thay nó. Hủy dừng lỗ là biến 1R thành cả khoản ký quỹ.' },
            { t: 'Để nguyên dừng lỗ 77.600, không can thiệp', good: true, why: 'Giá chưa chạm điểm vô hiệu. Nếu chạm, bạn mất đúng số đã tính.' },
            { t: 'Mua thêm để kéo giá vào trung bình xuống', why: 'Nhồi lệnh lỗ làm rủi ro vượt 1R đúng lúc giá đang đi ngược.' } ] }
        ]
      }
    ]
  },

  'c5-b4': {
    goal: 'Quy được chi phí funding ra R và biết khi nào funding cấm mở lệnh mới.',
    parts: [
      {
        kind: 'num', id: 'cost', title: 'Giữ lệnh nhiều ngày tốn bao nhiêu R',
        make: r => {
          const h = r.pick([4, 8]), k = 24 / h, rate = h === 8 ? r.pick([0.01, 0.02, 0.03, 0.04]) : r.pick([0.005, 0.01, 0.015, 0.02]), n = r.pick([400, 600, 800, 1000, 1500]), days = r.int(3, 12), R = r.pick([10, 15, 20]), pay = n * rate / 100 * k * days;
          return {
            q: `Bạn long ${f(n)} USDT danh nghĩa, 1R = ${R} USDT, giữ trọn ${days} ngày. Funding giữ nguyên +${f(rate, 3)}% mỗi ${h} giờ, danh nghĩa coi như không đổi. Ký quỹ của lệnh là ${f(n / 5)} USDT.`,
            asks: [
              { id: 'pay', label: 'Tổng funding phải trả', unit: 'USDT', ans: pay, traps: [[n * rate / 100 * days, 'Bạn tính mỗi ngày một kỳ. Lấy 24 chia chu kỳ để ra số kỳ mỗi ngày.'], [n / 5 * rate / 100 * k * days, 'Funding tính trên danh nghĩa, không trên ký quỹ.'], [n * rate / 100 * (k === 3 ? 6 : 3) * days, 'Xem lại chu kỳ của hợp đồng này: 8 giờ có 3 kỳ mỗi ngày, 4 giờ có 6 kỳ.'], [pay * 100, 'Bạn quên đổi phần trăm.']] },
              { id: 'r', label: 'Bằng bao nhiêu R', unit: 'R', ans: pay / R, tol: 0.02, traps: [[pay / n * 100, 'Đây là phần trăm danh nghĩa. Chia cho 1R để ra số R.'], [R / pay, 'Bạn chia ngược.']] }
            ],
            hints: ['Một ngày có mấy kỳ funding với chu kỳ này?', 'Mỗi kỳ = danh nghĩa × funding rate. Cuối cùng chia cho 1R.'],
            steps: [`Số kỳ: 24 ÷ ${h} = ${k} kỳ mỗi ngày, ${days} ngày là ${k * days} kỳ`, `Mỗi kỳ: ${f(n)} × ${f(rate, 3)}% = ${f(n * rate / 100, 4)} USDT`, `Tổng: ${f(pay)} USDT`, `Quy ra R: ${f(pay)} ÷ ${R} = ${f(pay / R, 3)}R`]
          };
        }
      },
      {
        kind: 'sort', id: 'ban', title: 'Funding này cấm bạn làm gì', q: 'Đổi mọi mức về cùng chu kỳ 8 giờ trước khi xếp. Chỉ xét ngưỡng funding, các điều kiện khác coi như đạt.',
        groups: [['long', 'Không mở long mới'], ['short', 'Không mở short mới'], ['ok', 'Funding không cấm']],
        items: [
          { t: '+0,06% mỗi 8 giờ', g: 'long', why: 'Vượt 0,05% mỗi 8 giờ: long đang quá đông và trả tiền cao.' },
          { t: '+0,03% mỗi 4 giờ', g: 'long', why: 'Tương đương 0,06% mỗi 8 giờ. Nhìn con số 0,03% rất dễ bỏ sót.' },
          { t: '+0,03% mỗi 8 giờ', g: 'ok', why: 'Cao hơn mức cơ sở nhưng dưới 0,05%. Vẫn cộng vào chi phí của kế hoạch.' },
          { t: '−0,03% mỗi 4 giờ', g: 'short', why: 'Tương đương −0,06% mỗi 8 giờ: short đang quá đông.' },
          { t: '−0,07% mỗi 8 giờ', g: 'short', why: 'Dưới −0,05%. Funding âm sâu không phải tín hiệu long, chỉ cấm short mới.' },
          { t: '−0,01% mỗi 8 giờ', g: 'ok', why: 'Âm nhẹ là chuyện thường: năm 2026 khoảng 23% số kỳ của BTC âm.' },
          { t: '+0,02% mỗi 4 giờ', g: 'ok', why: 'Tương đương 0,04% mỗi 8 giờ, sát ngưỡng nhưng chưa chạm.' }
        ]
      },
      {
        kind: 'num', id: 'net', title: 'Ôn lại: lãi ròng sau phí và funding của một lệnh short',
        make: r => {
          const q = r.pick([0.005, 0.01, 0.02]), p = r.int(48000, 80000, 1000), mv = r.pick([2, 3, 4]), out = Math.round(p * (1 - mv / 100)), per = r.int(6, 24), neg = r.bool(), rate = neg ? -r.pick([0.02, 0.03]) : r.pick([0.01, 0.02]);
          const gross = q * (p - out), fee = q * (p + out) * TAKER, fund = q * p * rate / 100 * per, net = gross - fee + fund;
          return {
            q: `Bạn short ${f(q, 3)} BTC ở ${price(p)}, đóng ở ${price(out)}. Lệnh giữ qua ${per} kỳ funding, mỗi kỳ ${neg ? '−' : '+'}${f(Math.abs(rate))}%. Phí taker 0,05% mỗi chiều. Tính funding trên danh nghĩa lúc mở.`,
            asks: [
              { id: 'fund', label: 'Funding (nhận thì dương, trả thì âm)', unit: 'USDT', ans: fund, traps: [[-fund, neg ? 'Funding âm thì short trả long, nên bạn phải ghi số âm.' : 'Funding dương thì long trả short, nên bạn được nhận.'], [fund / per, 'Đây mới là một kỳ.']] },
              { id: 'net', label: 'Lãi lỗ ròng', unit: 'USDT', ans: net, tol: 0.004, traps: [[gross - fee, 'Bạn quên cộng hoặc trừ funding.'], [gross + fund, 'Bạn quên phí giao dịch hai chiều.'], [gross - fee - fund, 'Funding sai dấu. Xem lại ai trả cho ai.'], [gross, 'Đây là lãi gộp, chưa tính phí và funding.']] }
            ],
            hints: ['Dấu của funding cho biết bên nào trả. Bạn đang ở bên nào?', 'Lãi ròng = lãi gộp − phí hai chiều + funding (đã có dấu).'],
            steps: [`Lãi gộp: ${f(q, 3)} × (${price(p)} − ${price(out)}) = ${f(gross)} USDT`, `Phí: ${f(q, 3)} × (${price(p)} + ${price(out)}) × 0,05% = ${f(fee, 3)} USDT`, `Funding: ${f(q * p)} × ${neg ? '−' : ''}${f(Math.abs(rate))}% × ${per} = ${f(fund, 3)} USDT`, `Lãi ròng: ${f(gross)} − ${f(fee, 3)} ${fund < 0 ? '−' : '+'} ${f(Math.abs(fund), 3)} = ${f(net)} USDT`]
          };
        }
      }
    ]
  }
};
