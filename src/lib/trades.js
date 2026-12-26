// Tính toán trên nhật ký lệnh của người học
import { num } from './num.js';

// R của một lệnh: lãi lỗ theo giá chia cho khoảng dừng lỗ ban đầu, trừ phí hai chiều nếu lệnh có ghi phí (%)
export function rOf(t) {
  const E = num(t.entry), S = num(t.stop), X = num(t.exit), fee = num(t.fee) || 0;
  if (!(E > 0 && S > 0 && X > 0) || E === S) return NaN;
  if (t.side === 'long' ? S > E : S < E) return NaN;
  return ((t.side === 'long' ? X - E : E - X) - (E + X) * fee / 100) / Math.abs(E - S);
}
const avg = a => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : NaN);

export function stats(list) {
  const rs = list.map(rOf).filter(Number.isFinite), n = rs.length, w = rs.filter(r => r > 0), l = rs.filter(r => r <= 0);
  const W = w.reduce((a, b) => a + b, 0), Lo = -l.reduce((a, b) => a + b, 0), exp = avg(rs);
  const sd = n > 1 ? Math.sqrt(rs.reduce((s, r) => s + (r - exp) ** 2, 0) / (n - 1)) : NaN;
  let eq = 0, pk = 0, mdd = 0;
  const curve = [0];
  for (const r of rs) { eq += r; curve.push(eq); pk = Math.max(pk, eq); mdd = Math.max(mdd, pk - eq); }
  return { n, wr: n ? w.length / n * 100 : NaN, exp, se: sd / Math.sqrt(n), total: eq, pf: Lo ? W / Lo : NaN, mdd, curve, follow: list.length ? list.filter(t => t.followed === 'yes').length / list.length * 100 : NaN };
}
// Gom theo một trường, nhóm mất nhiều R nhất đứng đầu
export function groupBy(list, key, label = x => x) {
  const m = new Map();
  for (const t of list) { const r = rOf(t); if (!Number.isFinite(r)) continue; const k = label(t[key]) || 'Chưa ghi'; const g = m.get(k) || { k, n: 0, r: 0 }; g.n++; g.r += r; m.set(k, g); }
  return [...m.values()].sort((a, b) => a.r - b.r);
}
