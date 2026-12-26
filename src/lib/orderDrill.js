// Sinh một đề "tính trọn một lệnh" và lời giải. Dùng ở phòng tính lệnh, dự án module 6 và bài thi.
import { f, floorStep, price } from './num.js';

const PAIRS = [
  { sym: 'BTCUSDT', lo: 42000, hi: 98000, step: 0.001, tick: 10, atr: [0.008, 0.014], min: 50 },
  { sym: 'ETHUSDT', lo: 1500, hi: 4600, step: 0.001, tick: 1, atr: [0.011, 0.019], min: 20 },
  { sym: 'SOLUSDT', lo: 60, hi: 240, step: 0.01, tick: 0.1, atr: [0.014, 0.024], min: 5 }
];
const FEE = 0.0005, MMR = 0.005;
const snap = (x, t) => Number((Math.round(x / t) * t).toFixed(6));
export const VERDICTS = [
  ['go', 'Vào được'],
  ['rr', 'Bỏ: chưa đủ 2R tới vật cản'],
  ['liq', 'Bỏ hoặc giảm đòn bẩy: thanh lý quá gần dừng lỗ'],
  ['lev', 'Bỏ: đòn bẩy thật vượt 3x']
];

export function orderCase(r) {
  for (let n = 0; n < 400; n++) {
    const want = r.pick(['go', 'go', 'rr', 'liq', 'lev']);
    const P = want === 'lev' ? PAIRS[0] : r.pick(PAIRS), dir = r.pick([1, -1]), up = dir === 1;
    const E = snap(P.lo + r.next() * (P.hi - P.lo), P.tick), A = snap(E * (want === 'lev' ? r.f(0.004, 0.006, 4) : r.f(P.atr[0], P.atr[1], 4)), P.tick);
    const swing = snap(E - dir * A * r.f(want === 'lev' ? 0.08 : 0.9, want === 'lev' ? 0.25 : 2.2, 2), P.tick);
    const stop = swing - dir * 0.3 * A, dist = Math.abs(E - stop);
    const acc = r.pick([500, 800, 1000, 1500, 2000, 3000, 5000]), riskPct = want === 'lev' ? 1 : r.pick([0.5, 1]), R = acc * riskPct / 100;
    const lev = want === 'liq' ? r.pick([15, 20, 25]) : r.pick([3, 5, 5, 8, 10]);
    const rr = want === 'rr' ? r.f(1.1, 1.75, 2) : r.f(2.3, 3.6, 2), target = snap(E + dir * rr * dist, P.tick);
    const per = dist + (E + stop) * FEE, qty = floorStep(R / per, P.step), notional = qty * E, real = notional / acc;
    if (!(qty > 0) || notional < P.min * 1.1 || qty / P.step < 12 || floorStep(R / dist, P.step) - qty < 1.9 * P.step) continue;
    const liq = up ? E * (1 - 1 / lev + MMR) : E * (1 + 1 / lev - MMR), gap = Math.abs(E - liq) / dist, rrReal = Math.abs(target - E) / dist;
    const bad = [rrReal < 2 && 'rr', gap < 3 && 'liq', real > 3 && 'lev'].filter(Boolean);
    // chỉ nhận đề rõ ràng: đúng một lý do bỏ, không sát ngưỡng
    if (bad.length > 1 || (bad[0] || 'go') !== want) continue;
    if (Math.abs(rrReal - 2) < 0.2 || Math.abs(gap - 3) < 0.35 || Math.abs(real - 3) < 0.25) continue;
    const feeR = qty * (E + stop) * FEE / R * 100, margin = notional / lev;
    return { P, dir, up, E, A, swing, stop, dist, acc, riskPct, R, lev, target, rr: rrReal, per, qty, notional, real, liq, gap, feeR, margin, want };
  }
  return null;
}

export function orderAsks(c) {
  const { P, up, E, A, swing, stop, dist, acc, R, lev, qty, notional, liq, feeR } = c, word = up ? 'đáy' : 'đỉnh';
  const noFee = floorStep(R / dist, P.step);
  return [
    { id: 'stop', label: 'Giá dừng lỗ', ans: stop, tol: 0.0004, traps: [
      [swing, `Bạn đặt đúng tại ${word}. Thêm vùng đệm 0,3 ATR ra ngoài.`],
      [swing + (up ? 1 : -1) * 0.3 * A, `Vùng đệm phải nằm ngoài ${word}, bạn đặt vào phía trong.`],
      [E - (up ? 1 : -1) * 0.3 * A, `Vùng đệm tính từ ${word} nhịp hồi, không tính từ giá vào.`]] },
    { id: 'qty', label: `Khối lượng, làm tròn xuống theo bước ${f(P.step, 3)}`, unit: P.sym.replace('USDT', ''), ans: qty, abs: P.step * 1.01, tol: 0.0005, traps: [
      [noFee, 'Thiếu phí vào và ra. Lỗ thật khi chạm dừng lỗ sẽ vượt mức rủi ro.'],
      [floorStep(R * lev / dist, P.step), 'Đòn bẩy không tham gia phép tính này. Khối lượng chỉ phụ thuộc rủi ro và khoảng dừng lỗ.'],
      [floorStep(R / E, P.step), 'Bạn chia cho giá vào. Phải chia cho khoảng cách tới dừng lỗ.'],
      [floorStep(acc * lev / E, P.step), 'Đây là khối lượng tối đa sàn cho mở, không phải khối lượng theo rủi ro.']] },
    { id: 'real', label: 'Đòn bẩy thật', unit: 'x', ans: notional / acc, tol: 0.03, abs: 0.02, traps: [
      [lev, 'Đây là đòn bẩy trên thanh trượt. Đòn bẩy thật = giá trị vị thế ÷ vốn.'],
      [notional / acc * lev, 'Không nhân thêm đòn bẩy: giá trị vị thế đã là số đầy đủ.']] },
    { id: 'liq', label: 'Giá thanh lý gần đúng', ans: liq, tol: 0.003, traps: [
      [up ? E * (1 - 1 / lev) : E * (1 + 1 / lev), 'Thiếu ký quỹ duy trì 0,5%. Sàn thanh lý trước khi ký quỹ về 0.'],
      [up ? E * (1 + 1 / lev - MMR) : E * (1 - 1 / lev + MMR), `Sai chiều: ${up ? 'long bị thanh lý khi giá giảm' : 'short bị thanh lý khi giá tăng'}.`]] },
    { id: 'fee', label: 'Phí vào và ra bằng bao nhiêu % của 1R', unit: '%', ans: feeR, tol: 0.04, abs: 0.2, traps: [
      [feeR / 2, 'Mới tính một chiều. Lệnh nào cũng trả phí khi vào và khi ra.'],
      [0.1, 'Đây là phí trên giá trị lệnh. Đề hỏi phí so với số tiền rủi ro.']] }
  ];
}
export function orderGiven(c) {
  const { P, up, E, A, swing, acc, riskPct, lev, target } = c;
  return [
    ['Cặp và hướng', `${P.sym}, ${up ? 'long' : 'short'}`], ['Vốn', `${f(acc)} USDT`], ['Rủi ro', `${f(riskPct)}% vốn`], ['Giá vào', price(E)],
    [`${up ? 'Đáy' : 'Đỉnh'} nhịp hồi`, price(swing)], ['ATR(14) H4', price(A)], [up ? 'Đỉnh gần nhất' : 'Đáy gần nhất', price(target)],
    ['Đòn bẩy đặt trên sàn', `${lev}x, isolated`], ['Phí taker', '0,05% mỗi chiều'], ['Ký quỹ duy trì', '0,5%']
  ];
}
export function orderSteps(c) {
  const { P, up, E, A, swing, stop, dist, acc, riskPct, R, lev, rr, per, qty, notional, real, liq, gap, feeR, want } = c, s = up ? '−' : '+';
  return [
    `Dừng lỗ: ${price(swing)} ${s} 0,3 × ${price(A)} = <strong>${f(stop, 3)}</strong>, cách giá vào ${f(dist, 3)}.`,
    `1R = ${f(acc)} × ${f(riskPct)}% = ${f(R)} USDT.`,
    `Lỗ mỗi coin gồm phí: ${f(dist, 3)} + (${price(E)} + ${f(stop, 2)}) × 0,05% = ${f(per, 3)}.`,
    `Khối lượng: ${f(R)} ÷ ${f(per, 3)} = ${f(R / per, 5)}, làm tròn xuống còn <strong>${f(qty, 3)}</strong>.`,
    `Giá trị vị thế ${f(notional)} USDT, đòn bẩy thật ${f(notional)} ÷ ${f(acc)} = <strong>${f(real)}x</strong>.`,
    `Thanh lý: ${price(E)} × (1 ${s} 1/${lev} ${up ? '+' : '−'} 0,5%) = <strong>${f(liq, 2)}</strong>, xa gấp ${f(gap, 1)} lần khoảng dừng lỗ (cần từ 3 lần).`,
    `Phí vào và ra ${f(R * feeR / 100, 2)} USDT, bằng <strong>${f(feeR, 1)}%</strong> của 1R.`,
    `Tới vật cản có ${f(rr)}R (cần từ 2R). Kết luận: <strong>${VERDICTS.find(v => v[0] === want)[1].toLowerCase()}</strong>.`
  ];
}
export const VWHY = {
  go: 'Đủ 2R, thanh lý cách xa hơn 3 lần khoảng dừng lỗ, đòn bẩy thật dưới 3x.',
  rr: 'Từ giá vào tới vật cản gần nhất chưa đủ 2R. Các con số khác đẹp cũng không cứu được.',
  liq: 'Giá thanh lý cách giá vào chưa tới 3 lần khoảng dừng lỗ. Hạ đòn bẩy trên thanh trượt là xong, khối lượng giữ nguyên.',
  lev: 'Dừng lỗ quá sát làm giá trị vị thế vượt 3 lần vốn. Trượt giá nhẹ cũng thành lỗ lớn hơn 1R.'
};
