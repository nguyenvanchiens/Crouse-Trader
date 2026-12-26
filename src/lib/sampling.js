// Chọn tình huống luyện tập từ nến thật và chấm câu trả lời.
// Tình huống sát ngưỡng (người đọc bằng mắt không thể phân biệt) bị loại, để chấm đúng sai luôn công bằng.
import { RULES, context, setup, structure, atr, swings } from './market.js';

export const WIN = { d1: 90, h4: 110 };      // số nến hiện trên mỗi khung
const START = 480, TAIL = RULES.maxHold + 6; // chừa đủ nến để tính trước và chạy lệnh sau

const atrD = new WeakMap();
const dAtr = M => { if (!atrD.has(M)) atrD.set(M, atr(M.d1, RULES.atr)); return atrD.get(M); };

// Biên an toàn của phần bối cảnh: đóng cửa cách EMA 50 và mức phá cấu trúc đủ xa để nhìn thấy
function contextClear(M, k) {
  const c = context(M, k), A = dAtr(M)[k];
  if (!(A > 0) || !(c.ema > 0)) return null;
  if (Math.abs(c.close - c.ema) < 0.25 * A) return null;
  const { H, L, level, broken, raw } = c.s;
  if (H.length < 2 || L.length < 2) return null;
  if (Math.abs(H[1].p - H[0].p) < 0.12 * A || Math.abs(L[1].p - L[0].p) < 0.12 * A) return null;
  if (raw && !broken && level && Math.abs(c.close - level) < 0.15 * A) return null;
  return c;
}

// Các điều kiện không đạt, kèm cờ sát ngưỡng
function failures(s) {
  const f = [];
  let edge = false;
  const near = (v, t, w) => { if (Math.abs(v - t) < w) edge = true; };
  if (!s.checks.trigger) f.push('trigger');
  if (!s.checks.pullback) f.push('pullback');
  if (!s.checks.dist) f.push('dist');
  if (!s.checks.room) f.push('room');
  near(s.depth, RULES.minDepth, 0.2);
  near(s.distAtr, RULES.maxDist, 0.25);
  near(s.roomR, RULES.minR, 0.25);
  return { f, edge };
}

// want: 'long' | 'short' | 'context' | 'trigger' | 'pullback' | 'dist' | 'room'
export const DECIDE_MIX = [['long', 22], ['short', 22], ['context', 26], ['trigger', 10], ['room', 16], ['pullback', 4]];
export function pickWeighted(r, mix) {
  let x = r.next() * mix.reduce((s, [, w]) => s + w, 0);
  for (const [k, w] of mix) if ((x -= w) < 0) return k;
  return mix[0][0];
}

export function matchDecide(M, j, want) {
  const c = contextClear(M, M.dayOf[j]);
  if (!c) return null;
  if (want === 'context') {
    // H4 trông hấp dẫn theo một hướng, nhưng D1 không cho phép hướng đó
    if (c.dir) return null;
    for (const d of [1, -1]) {
      const s = setup(M, j, d), { f, edge } = failures(s);
      if (!f.length && !edge) return { dir: 0, why: 'context', ctx: c, s };
    }
    return null;
  }
  if (!c.dir) return null;
  const s = setup(M, j, c.dir), { f, edge } = failures(s);
  if (edge) return null;
  if (want === 'long' || want === 'short') return !f.length && c.dir === (want === 'long' ? 1 : -1) ? { dir: c.dir, why: 'ok', ctx: c, s } : null;
  if (f.length !== 1 || f[0] !== want) return null;
  if (want === 'trigger') { // chỉ lấy lúc nến chưa đóng qua đỉnh (đáy) nến trước một khoảng nhìn thấy được
    const b = M.h4[j], p = M.h4[j - 1];
    if ((c.dir === 1 ? p.h - b.c : b.c - p.l) < 0.15 * s.atr) return null;
  }
  return { dir: 0, why: want, ctx: c, s };
}

export function sampleDecide(M, r, want) {
  const lo = START, hi = M.h4.length - TAIL;
  const from = lo + Math.floor(r.next() * (hi - lo));
  for (let n = 0; n < hi - lo; n++) {
    const j = lo + ((from - lo + n * 7) % (hi - lo)); // bước 7: tránh lấy các nến liền nhau
    const m = matchDecide(M, j, want);
    if (m) return { j, k: M.dayOf[j], ...m };
  }
  return null;
}

// Tình huống gắn nhãn cấu trúc D1. want: 1 | -1 | 0
export function sampleTrend(M, r, want) {
  const lo = 80, hi = M.d1.length - 2, from = lo + Math.floor(r.next() * (hi - lo));
  for (let n = 0; n < hi - lo; n++) {
    const k = lo + ((from - lo + n * 5) % (hi - lo));
    const c = contextClear(M, k);
    if (c && c.s.label === want) return { k, ctx: c, s: c.s, want };
  }
  return null;
}

// Vùng giá: nhóm các đỉnh (đáy) swing D1 nằm gần nhau quanh giá hiện tại
export function zonesOf(M, k, kind, look = 80) {
  const A = dAtr(M)[k], from = k - look + 1;
  const pts = M.swD.filter(s => s.kind === kind && s.i >= from && s.known <= k).sort((a, b) => a.p - b.p);
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const g = [pts[i]];
    for (let j = i + 1; j < pts.length && pts[j].p - pts[i].p <= 0.9 * A; j++) g.push(pts[j]);
    const idx = g.map(s => s.i);
    if (g.length >= 2 && Math.max(...idx) - Math.min(...idx) >= 5) {
      // Hai điểm gần như bằng giá thì nới vùng mẫu ra 0,3 ATR, để chính nó cũng qua được checkZone
      const pad = Math.max(0, 0.3 * A - (g.at(-1).p - g[0].p)) / 2;
      out.push({ lo: g[0].p - pad, hi: g.at(-1).p + pad, pts: g });
    }
  }
  return out;
}
export function checkZone(M, k, kind, a, b, look = 80) {
  const lo = Math.min(a, b), hi = Math.max(a, b), A = dAtr(M)[k], from = k - look + 1, pad = 0.1 * A;
  const inside = M.swD.filter(s => s.i >= from && s.known <= k && s.p >= lo - pad && s.p <= hi + pad);
  const best = inside.filter(s => s.kind === kind);
  const spread = best.length ? Math.max(...best.map(s => s.i)) - Math.min(...best.map(s => s.i)) : 0;
  return { widthAtr: (hi - lo) / A, touches: best, all: inside, enough: best.length >= 2 && spread >= 5, narrow: hi - lo <= 1.5 * A, thin: hi - lo < 0.15 * A };
}

// Đưa một đoạn nến ra màn hình: cắt cửa sổ và đổi thang giá để không đoán được mã và thời điểm
export function windowOf(c, end, n, scale) {
  const from = Math.max(0, end - n + 1);
  return { from, end, scale, c: c.slice(from, end + 1).map(b => ({ o: b.o * scale, h: b.h * scale, l: b.l * scale, c: b.c * scale })) };
}
export function scaleFor(r, price) {
  const target = r.pick([1.2, 8, 24, 60, 140, 420, 900, 2400, 6800, 18000, 52000]) * r.f(0.85, 1.35, 3);
  return target / price;
}
export { swings, structure };
