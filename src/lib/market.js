// Đọc thị trường theo đúng quy tắc của khóa học, dùng chung cho bài tập, phòng luyện và bài thi.
// Nến: { t, o, h, l, c }. Mọi hàm chỉ dùng nến đã đóng tới chỉ số được hỏi, không nhìn trước tương lai.

// Các con số của bộ quy tắc phòng luyện, lấy từ bài 5.5, 5.7, 5.8, 5.9
export const RULES = {
  swing: 2,        // đỉnh/đáy swing: cao/thấp hơn hẳn 2 nến mỗi bên
  ema: 50,         // EMA 50 trên D1
  atr: 14,
  look: 30,        // tìm đỉnh (đáy) khởi đầu nhịp hồi trong 30 nến H4 gần nhất
  minDepth: 2,     // nhịp hồi sâu ít nhất 2 ATR
  bufLo: 0.2, buf: 0.3, bufHi: 0.5, // vùng đệm dừng lỗ, tính bằng ATR(14) H4
  maxDist: 3,      // khoảng dừng lỗ tối đa 3 ATR
  room: 60,        // vật cản: đỉnh (đáy) của 60 nến H4 gần nhất
  minR: 2,         // từ giá vào tới vật cản ít nhất 2R
  timeExit: 12,    // sau 12 nến H4 chưa đạt 1R thì đóng
  taker: 0.0005, maker: 0.0002, slip: 0.0002,
  maxHold: 120
};

export function ema(v, n) {
  const k = 2 / (n + 1), out = new Array(v.length).fill(NaN);
  let e = 0;
  for (let i = 0; i < v.length; i++) {
    if (i < n - 1) { e += v[i]; continue; }
    e = i === n - 1 ? (e + v[i]) / n : v[i] * k + e * (1 - k);
    out[i] = e;
  }
  return out;
}

export const trueRange = (c, i) => {
  const pc = i ? c[i - 1].c : c[i].o;
  return Math.max(c[i].h - c[i].l, Math.abs(c[i].h - pc), Math.abs(c[i].l - pc));
};

// ATR làm mượt kiểu Wilder
export function atr(c, n = 14) {
  const out = new Array(c.length).fill(NaN);
  let s = 0, v = NaN;
  for (let i = 0; i < c.length; i++) {
    const tr = trueRange(c, i);
    if (i < n) { s += tr; if (i === n - 1) out[i] = v = s / n; continue; }
    out[i] = v = (v * (n - 1) + tr) / n;
  }
  return out;
}

// Đỉnh/đáy swing. `known`: nến mà tại đó ta mới biết nó là swing (2 nến sau).
export function swings(c, k = RULES.swing) {
  const out = [];
  for (let i = k; i < c.length - k; i++) {
    let H = true, L = true;
    for (let j = i - k; j <= i + k && (H || L); j++) {
      if (j === i) continue;
      if (!(c[i].h > c[j].h)) H = false;
      if (!(c[i].l < c[j].l)) L = false;
    }
    if (H) out.push({ i, kind: 'H', p: c[i].h, known: i + k });
    if (L) out.push({ i, kind: 'L', p: c[i].l, known: i + k });
  }
  return out;
}

// Số swing đã biết tới nến idx (mảng đã sắp theo thời gian)
function knownCount(sw, idx) {
  let a = 0, b = sw.length;
  while (a < b) { const m = (a + b) >> 1; if (sw[m].known <= idx) a = m + 1; else b = m; }
  return a;
}

// Cấu trúc tại nến idx: 2 đỉnh và 2 đáy swing gần nhất cùng cao dần (thấp dần), và chưa có nến đóng cửa phá đáy (đỉnh) gần nhất.
export function structure(c, sw, idx) {
  const H = [], L = [];
  for (let n = knownCount(sw, idx) - 1; n >= 0 && (H.length < 2 || L.length < 2); n--) {
    const s = sw[n];
    if (s.kind === 'H' && H.length < 2) H.unshift(s);
    if (s.kind === 'L' && L.length < 2) L.unshift(s);
  }
  if (H.length < 2 || L.length < 2) return { label: 0, raw: 0, H, L, hh: 0, hl: 0, broken: false, level: null };
  const hh = Math.sign(H[1].p - H[0].p), hl = Math.sign(L[1].p - L[0].p);
  const raw = hh === 1 && hl === 1 ? 1 : hh === -1 && hl === -1 ? -1 : 0;
  const lv = raw === 1 ? L[1] : raw === -1 ? H[1] : null;
  let brokenAt = -1;
  if (lv) for (let i = lv.i; i <= idx; i++) if (raw === 1 ? c[i].c < lv.p : c[i].c > lv.p) { brokenAt = i; break; }
  return { label: brokenAt >= 0 ? 0 : raw, raw, H, L, hh, hl, broken: brokenAt >= 0, brokenAt, level: lv ? lv.p : null };
}

const DAY = 864e5;
export function toDaily(h4) {
  const d1 = [], last = [];
  let cur = null;
  h4.forEach((b, i) => {
    const day = Math.floor(b.t / DAY) * DAY;
    if (!cur || cur.t !== day) { cur = { t: day, o: b.o, h: b.h, l: b.l, c: b.c }; d1.push(cur); last.push(i); }
    else { cur.h = Math.max(cur.h, b.h); cur.l = Math.min(cur.l, b.l); cur.c = b.c; last[last.length - 1] = i; }
  });
  return { d1, last };
}

// Tính sẵn mọi thứ cần cho một mã từ nến H4
export function prepare(h4) {
  const { d1, last } = toDaily(h4);
  const dayOf = new Array(h4.length).fill(-1);
  let k = -1;
  for (let j = 0; j < h4.length; j++) { while (k + 1 < last.length && last[k + 1] <= j) k++; dayOf[j] = k; }
  const cH = h4.map(b => b.c);
  return {
    h4, d1, dayOf, lastOf: last,
    swD: swings(d1), swH: swings(h4),
    e50D: ema(d1.map(b => b.c), RULES.ema),
    e20H: ema(cH, 20), e50H: ema(cH, 50),
    atrH: atr(h4, RULES.atr)
  };
}

// Bối cảnh D1 tại nến D1 đã đóng thứ k: hướng được phép giao dịch (1 long, -1 short, 0 đứng ngoài)
export function context(M, k) {
  const s = structure(M.d1, M.swD, k), close = M.d1[k].c, e = M.e50D[k];
  const side = close > e ? 1 : close < e ? -1 : 0;
  return { k, s, close, ema: e, side, dir: s.label !== 0 && s.label === side ? s.label : 0 };
}

// Kiểm tra ý định vào lệnh theo hướng dir tại giá đóng cửa nến H4 thứ j
export function setup(M, j, dir) {
  const { h4 } = M, b = h4[j], A = M.atrH[j], up = dir === 1;
  const ctx = context(M, M.dayOf[j]);
  const trigger = up ? b.c > h4[j - 1].h : b.c < h4[j - 1].l;
  let pk = j;
  for (let i = j; i >= Math.max(0, j - RULES.look); i--) if (up ? h4[i].h > h4[pk].h : h4[i].l < h4[pk].l) pk = i;
  let ex = -1;
  for (let i = pk + 1; i <= j; i++) if (ex < 0 || (up ? h4[i].l < h4[ex].l : h4[i].h > h4[ex].h)) ex = i;
  const peak = up ? h4[pk].h : h4[pk].l;
  const ext = ex < 0 ? (up ? b.l : b.h) : up ? h4[ex].l : h4[ex].h;
  const depth = Math.abs(peak - ext) / A;
  const stop = ext - dir * RULES.buf * A;
  const dist = dir * (b.c - stop);
  let ob = pk;
  for (let i = Math.max(0, j - RULES.room); i <= j; i++) if (up ? h4[i].h > h4[ob].h : h4[i].l < h4[ob].l) ob = i;
  const obs = up ? h4[ob].h : h4[ob].l;
  const roomR = dir * (obs - b.c) / dist;
  const checks = {
    context: ctx.dir === dir,
    trigger,
    pullback: ex >= 0 && depth >= RULES.minDepth,
    dist: dist > 0 && dist <= RULES.maxDist * A,
    room: roomR >= RULES.minR
  };
  return { dir, j, entry: b.c, atr: A, ctx, pk, ex, ob, peak, ext, depth, stop, dist, distAtr: dist / A, obs, roomR, checks, ok: Object.values(checks).every(Boolean) };
}

// Kết luận theo quy tắc tại nến j: hướng nên vào hoặc đứng ngoài, kèm điều kiện đầu tiên không đạt
export function verdict(M, j) {
  const ctx = context(M, M.dayOf[j]);
  if (!ctx.dir) return { dir: 0, ctx, why: 'context', s: null };
  const s = setup(M, j, ctx.dir);
  return { dir: s.ok ? ctx.dir : 0, ctx, why: s.ok ? 'ok' : ['trigger', 'pullback', 'dist', 'room'].find(k => !s.checks[k]), s };
}

// Đáy (đỉnh) swing H4 vừa được xác nhận đúng tại nến i
export function confirmedAt(M, i, kind) {
  const p = i - RULES.swing;
  for (let n = knownCount(M.swH, i) - 1; n >= 0 && M.swH[n].i >= p; n--) if (M.swH[n].i === p && M.swH[n].kind === kind) return M.swH[n];
  return null;
}

// Bối cảnh D1 bị phá theo chiều lệnh: D1 đóng cửa dưới đáy (trên đỉnh) swing gần nhất
export function contextBroken(M, i, dir) {
  const k = M.dayOf[i];
  if (k < 1 || k === M.dayOf[i - 1]) return false;
  const s = structure(M.d1, M.swD, k), lv = dir === 1 ? s.L[1] : s.H[1];
  return !!lv && (dir === 1 ? M.d1[k].c < lv.p : M.d1[k].c > lv.p);
}

// Một lệnh đang chạy. Dùng cho cả người học bấm tay lẫn máy chạy kế hoạch chuẩn.
// `risk`: khoảng dừng lỗ ban đầu theo giá; kết quả tính theo R ban đầu, đã trừ phí và trượt giá.
export function openTrade(M, j, dir, stop) {
  const entry = M.h4[j].c * (1 + dir * RULES.slip);
  return { j, dir, entry, stop0: stop, stop, risk: Math.abs(entry - stop), qty: 1, pnl: 0, fee: entry * RULES.taker, best: 0, worst: 0, half: false, done: false, how: null, exit: null, log: [{ i: j, k: 'in', p: entry }] };
}
export const tradeR = (T, price) => (T.pnl + (T.done ? 0 : T.dir * (price - T.entry) * T.qty) - T.fee) / T.risk;

export function reduce(T, i, part, price, k, maker = false) {
  const q = Math.min(part, T.qty);
  T.pnl += T.dir * (price - T.entry) * q;
  T.fee += q * price * (maker ? RULES.maker : RULES.taker);
  T.qty = Math.max(0, +(T.qty - q).toFixed(6));
  T.log.push({ i, k, p: price, q });
  if (T.qty === 0) { T.done = true; T.how = k; T.exit = i; }
}
const market = (T, p) => p * (1 - T.dir * RULES.slip);

// Cho nến i chạy qua các lệnh đang treo: dừng lỗ trước (giả định xấu nhất), rồi chốt 50% ở 2R nếu có đặt
export function stepOrders(M, T, i, takeHalf = true) {
  const b = M.h4[i], up = T.dir === 1;
  const slid = up ? b.o <= T.stop : b.o >= T.stop;
  if (slid || (up ? b.l <= T.stop : b.h >= T.stop)) {
    reduce(T, i, T.qty, market(T, slid ? b.o : T.stop), T.half || T.stop !== T.stop0 ? 'trail' : 'stop');
    return T;
  }
  T.best = Math.max(T.best, T.dir * ((up ? b.h : b.l) - T.entry) / T.risk);
  T.worst = Math.min(T.worst, T.dir * ((up ? b.l : b.h) - T.entry) / T.risk);
  if (takeHalf && !T.half && T.best >= 2) { reduce(T, i, 0.5, T.entry + T.dir * 2 * T.risk, 'half', true); T.half = true; }
  return T;
}
export const breakeven = T => T.entry * (1 + T.dir * 2 * RULES.taker);

// Việc nên làm lúc nến i đóng, theo bài 5.8. Trả về { act, to?, why }
export function advise(M, T, i) {
  const up = T.dir === 1;
  if (contextBroken(M, i, T.dir)) return { act: 'close', why: 'context' };
  if (!T.half && i - T.j >= RULES.timeExit && T.best < 1) return { act: 'close', why: 'time' };
  let to = T.stop, why = null;
  const better = p => T.dir * (p - to) > 0;
  if (T.half && better(breakeven(T))) { to = breakeven(T); why = 'half'; }
  if (T.best >= 1) {
    const s = confirmedAt(M, i, up ? 'L' : 'H');
    if (s && s.i > T.j && T.dir * (s.p - T.entry) > 0) {
      const lv = s.p - T.dir * RULES.buf * M.atrH[i];
      if (better(lv)) { to = lv; why = 'swing'; }
      if (better(breakeven(T))) { to = breakeven(T); why = 'swing'; }
    }
  }
  return why ? { act: 'move', to, why } : { act: 'hold', why: 'hold' };
}

// Máy chạy trọn một lệnh theo kế hoạch chuẩn
export function runPlan(M, j, dir, stop) {
  const T = openTrade(M, j, dir, stop), end = Math.min(M.h4.length - 1, j + RULES.maxHold);
  for (let i = j + 1; i <= end && !T.done; i++) {
    stepOrders(M, T, i);
    if (T.done) break;
    const a = advise(M, T, i);
    if (a.act === 'close') reduce(T, i, T.qty, market(T, M.h4[i].c), a.why);
    else if (a.act === 'move') { T.stop = a.to; T.log.push({ i, k: 'move', p: a.to }); }
  }
  if (!T.done) reduce(T, end, T.qty, market(T, M.h4[end].c), 'end');
  return { ...T, r: T.pnl / T.risk - T.fee / T.risk };
}

// Giải mã dữ liệu nén (scripts/build-market-data.mjs)
export function decode({ t0, step, tick, p0, d }) {
  const out = [];
  let pc = p0;
  for (let i = 0; i < d.length; i += 4) {
    const o = pc + d[i], c = o + d[i + 1], h = Math.max(o, c) + d[i + 2], l = Math.min(o, c) - d[i + 3];
    out.push({ t: t0 + (i / 4) * step, o: o * tick, h: h * tick, l: l * tick, c: c * tick });
    pc = c;
  }
  return out;
}
export const scaleCandles = (c, k) => c.map(b => ({ t: b.t, o: b.o * k, h: b.h * k, l: b.l * k, c: b.c * k }));
