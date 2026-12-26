// Bộ kiểm chứng hệ thống theo xu hướng khung ngày chạy ngay trong trình duyệt.
// Chuyển từ research/backtest/trend.mjs; cùng quy tắc, cùng chi phí, để người học tự lặp lại được kết quả bài 7.2.
import { decode, atr } from './market.js';
import { rng } from './rng.js';

export const SPLIT = Date.UTC(2024, 0, 1);
export const MAJORS = ['BTC', 'ETH'];
const DAY = 864e5, TAKER = 0.0005, WARM = 200;
const slipOf = s => (MAJORS.includes(s) ? 0.0002 : 0.0005);

export function loadLab(raw) {
  const out = {};
  for (const [s, v] of Object.entries(raw)) {
    const c = decode({ ...v, step: DAY });
    const sma = new Array(c.length).fill(NaN);
    let sum = 0;
    c.forEach((b, i) => { sum += b.c; if (i >= 200) sum -= c[i - 200].c; if (i >= 199) sma[i] = sum / 200; });
    out[s] = { sym: s, c, fund: v.f.map(x => x / 1e6), atr: atr(c, 20), sma, ext: new Map() };
  }
  return out;
}

// Đỉnh/đáy của n nến TRƯỚC nến i (không gồm nến i), tính một lần cho mỗi n
function extremes(D, n) {
  if (D.ext.has(n)) return D.ext.get(n);
  const N = D.c.length, hi = new Float64Array(N).fill(NaN), lo = new Float64Array(N).fill(NaN);
  for (let i = n; i < N; i++) {
    let a = -Infinity, b = Infinity;
    for (let j = i - n; j < i; j++) { if (D.c[j].h > a) a = D.c[j].h; if (D.c[j].l < b) b = D.c[j].l; }
    hi[i] = a; lo[i] = b;
  }
  const e = { hi, lo };
  D.ext.set(n, e);
  return e;
}

// p = { N: phá đỉnh N ngày, M: thoát khi thủng đáy M ngày, K: dừng lỗ K×ATR(20), sides: 'both'|'long', filter: 'none'|'sma200' }
// opt: { from, to: chỉ mở lệnh trong khoảng; cut: không cho nhìn dữ liệu sau mốc này; random: hạt giống vào lệnh ngẫu nhiên; prob; cost: hệ số chi phí }
export function simulate(D, p, opt = {}) {
  const { c, fund, atr: a, sma } = D;
  let end = c.length;
  if (opt.cut) while (end > 0 && c[end - 1].t + DAY > opt.cut) end--;
  const inn = extremes(D, p.N), out = extremes(D, p.M);
  const k = opt.cost ?? 1, slip = slipOf(D.sym) * k, fee = TAKER * k;
  const R = opt.random ? rng(opt.random) : null, from = opt.from ?? 0, to = opt.to ?? Infinity;
  const trades = [];
  let pos = null;
  for (let i = Math.max(p.N, WARM) + 1; i < end; i++) {
    const b = c[i], ct = b.t + DAY;
    if (pos) {
      pos.fund += pos.dir * pos.qty * b.c * fund[i] * (k ? 1 : 0);
      let px = null, how = '';
      if (pos.dir === 1) { if (b.o <= pos.stop) { px = b.o; how = 'stop'; } else if (b.l <= pos.stop) { px = pos.stop; how = 'stop'; } else if (b.c < out.lo[i]) { px = b.c; how = 'exit'; } }
      else if (b.o >= pos.stop) { px = b.o; how = 'stop'; } else if (b.h >= pos.stop) { px = pos.stop; how = 'stop'; } else if (b.c > out.hi[i]) { px = b.c; how = 'exit'; }
      if (px === null && i === end - 1) { px = b.c; how = 'end'; }
      if (px !== null) {
        px *= 1 - pos.dir * slip;
        const r = pos.dir * (px - pos.entry) * pos.qty - pos.qty * (pos.entry + px) * fee - pos.fund;
        trades.push({ sym: D.sym, dir: pos.dir, t: pos.t, exitT: ct, r, hold: (ct - pos.t) / DAY, how, i0: pos.i, i1: i, entry: pos.entry, exit: px, stop: pos.stop });
        pos = null;
      }
      continue;
    }
    if (ct < from || ct >= to || !(a[i] > 0)) continue;
    let dir = 0;
    if (R) { if (R.next() < opt.prob) dir = R.next() < 0.5 ? 1 : -1; }
    else dir = b.c > inn.hi[i] ? 1 : b.c < inn.lo[i] ? -1 : 0;
    if (dir === -1 && p.sides === 'long') dir = 0;
    if (dir && p.filter === 'sma200' && !(dir === 1 ? b.c > sma[i] : b.c < sma[i])) dir = 0;
    if (!dir) continue;
    const entry = b.c * (1 + dir * slip), dist = p.K * a[i];
    pos = { dir, entry, stop: entry - dir * dist, qty: 1 / dist, t: ct, i, fund: 0 };
  }
  return trades;
}

export const runAll = (lab, syms, p, opt) => syms.flatMap(s => simulate(lab[s], p, opt));

export function stat(tr) {
  const n = tr.length;
  if (!n) return { n: 0, exp: NaN, se: NaN, win: NaN, pf: NaN, total: 0, mdd: 0, streak: 0 };
  const rs = [...tr].sort((a, b) => a.exitT - b.exitT).map(t => t.r);
  const sum = a => a.reduce((x, y) => x + y, 0), total = sum(rs), exp = total / n;
  const w = rs.filter(r => r > 0), l = rs.filter(r => r <= 0);
  const sd = n > 1 ? Math.sqrt(sum(rs.map(r => (r - exp) ** 2)) / (n - 1)) : NaN;
  let eq = 0, pk = 0, mdd = 0, s = 0, streak = 0;
  for (const r of rs) { eq += r; pk = Math.max(pk, eq); mdd = Math.max(mdd, pk - eq); s = r <= 0 ? s + 1 : 0; streak = Math.max(streak, s); }
  return { n, exp, sd, se: sd / Math.sqrt(n), win: w.length / n * 100, pf: l.length ? sum(w) / -sum(l) : Infinity, avgW: w.length ? sum(w) / w.length : NaN, avgL: l.length ? sum(l) / l.length : NaN, total, mdd, streak, rs };
}

// Vào lệnh ngẫu nhiên cùng số lệnh xấp xỉ, cùng dừng lỗ và cách thoát: hệ thống có hơn may rủi không?
// `more(done)` cho phép giao diện nhường luồng giữa các lô.
export function randomRuns(lab, syms, p, opt, count, seed0 = 1) {
  const real = runAll(lab, syms, p, opt).length;
  const days = syms.reduce((n, s) => n + lab[s].c.filter(b => b.t + DAY >= (opt.from ?? 0) && b.t + DAY < (opt.to ?? Infinity) && (!opt.cut || b.t + DAY <= opt.cut)).length, 0);
  // hiệu chỉnh xác suất mở lệnh để số lệnh ngẫu nhiên gần bằng số lệnh thật
  let prob = Math.min(0.5, real / days * 1.6);
  for (let k = 0; k < 3; k++) { const n = runAll(lab, syms, p, { ...opt, prob, random: 900 + k }).length; if (n) prob = Math.min(0.9, prob * real / n); }
  const out = [];
  for (let k = 0; k < count; k++) out.push(stat(syms.flatMap((s, j) => simulate(lab[s], p, { ...opt, prob, random: (seed0 + k) * 131 + j }))).exp);
  return out.filter(Number.isFinite);
}

// Danh mục: rủi ro % vốn mỗi lệnh, tối đa maxOpen lệnh mở cùng lúc
export function portfolio(tr, risk = 0.01, maxOpen = 3) {
  const ev = [...tr].sort((a, b) => a.t - b.t);
  if (!ev.length) return { curve: [], eq: 1, mdd: 0, cagr: 0, taken: 0 };
  let eq = 1, pk = 1, mdd = 0, taken = 0;
  const open = [], curve = [{ t: ev[0].t, eq: 1 }];
  const settle = t => {
    open.sort((a, b) => a.exitT - b.exitT);
    while (open.length && open[0].exitT <= t) { const x = open.shift(); eq += x.r * x.amt; pk = Math.max(pk, eq); mdd = Math.max(mdd, 1 - eq / pk); curve.push({ t: x.exitT, eq }); }
  };
  for (const t of ev) { settle(t.t); if (open.length >= maxOpen) continue; open.push({ ...t, amt: eq * risk }); taken++; }
  settle(Infinity);
  const yrs = (curve.at(-1).t - ev[0].t) / (365.25 * DAY);
  return { curve, eq, mdd: mdd * 100, cagr: (eq ** (1 / yrs) - 1) * 100, taken };
}
