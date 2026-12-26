// Nhật ký mô phỏng 40 lệnh cho dự án module 7: có đúng một nhóm lỗi đắt nhất để tìm ra.
import { rng } from './rng.js';

export const FIELDS = { setup: 'Setup', mood: 'Cảm xúc', stop: 'Dừng lỗ' };
export const LEAKS = [
  ['setup', 'Ngoài kế hoạch', 'Vào lệnh ngoài kế hoạch'],
  ['mood', 'Muốn gỡ', 'Vào lệnh để gỡ lỗ'],
  ['stop', 'Đã nới', 'Nới dừng lỗ']
];
const PLAN = ['Hồi theo xu hướng', 'Phá vỡ rồi kiểm tra lại'];
const sum = a => a.reduce((x, y) => x + y, 0), r2 = x => Math.round(x * 100) / 100;

export function makeJournal(seed) {
  const leak = rng(seed).pick([0, 1, 2]);
  for (let n = 0; n < 600; n++) {
    const r = rng(seed + n * 977 + 1);
    const kinds = r.shuffle([...Array(8).fill(leak), ...LEAKS.map((_, i) => i).filter(i => i !== leak).flatMap(i => Array(4).fill(i)), ...Array(24).fill(-1)]);
    const list = kinds.map((k, i) => {
      const t = { n: i + 1, dir: r.bool(0.55) ? 'Long' : 'Short', setup: r.pick(PLAN), mood: r.bool(0.8) ? 'Bình tĩnh' : 'Sợ lỡ', stop: 'Giữ' };
      if (k >= 0) t[LEAKS[k][0]] = LEAKS[k][1];
      const win = r.next() < (k === leak ? 0.2 : k >= 0 ? 0.42 : 0.45);
      t.r = r2(win ? r.f(0.9, 2.6) : k === 2 ? -r.f(1.4, 2.4) : -r.f(0.85, 1.12));
      return t;
    });
    const cost = LEAKS.map(([f, v]) => r2(sum(list.filter(t => t[f] === v).map(t => t.r)))), rest = cost.filter((_, i) => i !== leak);
    if (cost[leak] > -6 || Math.min(...rest) - cost[leak] < 3) continue;
    const mood = r2(sum(list.filter(t => t.mood === 'Sợ lỡ').map(t => t.r)));
    if (mood - cost[leak] < 3) continue;
    const rs = list.map(t => t.r), w = sum(rs.filter(x => x > 0)), l = -sum(rs.filter(x => x <= 0)), keep = list.filter(t => t[LEAKS[leak][0]] !== LEAKS[leak][1]).map(t => t.r);
    const exp = sum(rs) / 40, exp2 = sum(keep) / keep.length;
    if (exp2 < 0.05 || Math.abs(exp) < 0.015) continue;
    let eq = 0, pk = 0, mdd = 0;
    for (const x of rs) { eq += x; pk = Math.max(pk, eq); mdd = Math.max(mdd, pk - eq); }
    const sd = Math.sqrt(sum(keep.map(x => (x - exp2) ** 2)) / (keep.length - 1));
    if (exp2 - 2 * sd / Math.sqrt(keep.length) > -0.03) continue;
    return { list, leak, cost, exp, pf: w / l, mdd, exp2, nKeep: keep.length, w, l, low: exp2 - 2 * sd / Math.sqrt(keep.length) };
  }
  return null;
}
