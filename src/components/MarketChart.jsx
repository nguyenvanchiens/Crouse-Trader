// Biểu đồ nến tương tác: con trỏ đọc số, kéo mức giá, bấm chọn nến. Vẽ theo điểm ảnh thật nên chữ luôn đủ lớn trên điện thoại.
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { price, f } from '../lib/num.js';

function useWidth() {
  const ref = useRef(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current;
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w];
}

const Bodies = memo(function Bodies({ c, X, Y, bw, from = 0 }) {
  return c.map((b, i) => {
    const up = b.c >= b.o, top = Y(Math.max(b.o, b.c)), bot = Y(Math.min(b.o, b.c));
    return (
      <g key={i} className={`${up ? 'k-up' : 'k-dn'}${i < from ? ' k-old' : ''}`}>
        <line x1={X(i)} x2={X(i)} y1={Y(b.h)} y2={Y(b.l)} />
        <rect x={X(i) - bw / 2} y={top} width={bw} height={Math.max(1, bot - top)} />
      </g>
    );
  });
});

function niceStep(span, n) {
  const raw = span / n, m = 10 ** Math.floor(Math.log10(raw));
  return [1, 2, 2.5, 5, 10].map(k => k * m).find(k => k >= raw);
}

// candles: nến đang hiện · emas: [{ v, label, tone }] · levels: [{ id, p, label, tone, drag }] · zones: [{ a, b, tone, label }]
// marks: [{ i, p, label, pos: 'above' | 'below', tone }] · atr: bật lưới 1 ATR · slots: số cột tối thiểu (để nến không nhảy khi thêm nến)
export default function MarketChart({ candles, h = 300, tf, emas = [], levels = [], zones = [], marks = [], atr, slots, onLevel, onTap, label, picked, fit = [], from }) {
  const [ref, W] = useWidth();
  const [cur, setCur] = useState(null);
  const svg = useRef(null);
  const drag = useRef(null);
  const n = Math.max(slots || 0, candles.length) + 1, axis = 62, top = 14, bot = 22, R = Math.max(40, W - axis);
  const step = R / n, bw = Math.max(1.5, Math.min(12, step * 0.66));

  const last = candles.at(-1);
  const [lo, hi] = useMemo(() => {
    let a = Infinity, b = -Infinity;
    for (const k of candles) { if (k.l < a) a = k.l; if (k.h > b) b = k.h; }
    for (const p of fit) if (Number.isFinite(p)) { a = Math.min(a, p); b = Math.max(b, p); }
    const pad = (b - a) * 0.07 || b * 0.01;
    return [a - pad, b + pad];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [candles, fit.join()]);
  const X = useCallback(i => step * (i + 0.5), [step]);
  const Y = useCallback(p => top + (hi - p) / (hi - lo) * (h - top - bot), [hi, lo, h]);
  const P = y => hi - (y - top) / (h - top - bot) * (hi - lo);

  const grid = useMemo(() => {
    const out = [];
    if (atr) {
      let g = atr;
      while ((h - top - bot) * g / (hi - lo) < 15) g *= 2;
      for (let k = Math.ceil((lo - last.c) / g); last.c + k * g < hi; k++) out.push(last.c + k * g);
      return { g: g / atr, at: out };
    }
    const s = niceStep(hi - lo, 5);
    for (let p = Math.ceil(lo / s) * s; p < hi; p += s) out.push(p);
    return { at: out };
  }, [atr, lo, hi, h, last]);

  const at = e => { const r = svg.current.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const clamp = p => Math.min(hi, Math.max(lo, p));
  function move(e) {
    const [x, y] = at(e);
    if (drag.current) { onLevel(drag.current, clamp(P(y))); return; }
    const i = Math.min(candles.length - 1, Math.max(0, Math.floor(x / step)));
    setCur({ i, y });
  }
  function tap(e) {
    if (!onTap || drag.current) return;
    const [x, y] = at(e), i0 = x / step - 0.5;
    let best = null;
    // chọn râu nến gần ngón tay nhất trong vòng vài nến
    for (let i = Math.max(0, Math.round(i0) - 4); i <= Math.min(candles.length - 1, Math.round(i0) + 4); i++) {
      for (const [kind, p] of [['H', candles[i].h], ['L', candles[i].l]]) {
        const local = kind === 'H' ? (candles[i - 1]?.h ?? 0) <= p && (candles[i + 1]?.h ?? 0) <= p : (candles[i - 1]?.l ?? Infinity) >= p && (candles[i + 1]?.l ?? Infinity) >= p;
        const d = Math.hypot(X(i) - x, Y(p) - y) + (local ? 0 : 14);
        if (!best || d < best.d) best = { i, kind, d };
      }
    }
    if (best && best.d < 44) onTap(best);
  }
  const key = (e, l) => {
    const k = { ArrowUp: 1, ArrowDown: -1 }[e.key];
    if (!k) return;
    e.preventDefault();
    onLevel(l.id, clamp(l.p + k * (hi - lo) / (e.shiftKey ? 40 : 200)));
  };

  // Chọn điểm bằng bàn phím: trái phải để đi từng nến, lên để chọn giá cao nhất, xuống để chọn giá thấp nhất
  function pickKey(e) {
    const i = cur ? cur.i : candles.length - 1, d = { ArrowLeft: -1, ArrowRight: 1 }[e.key], kind = { ArrowUp: 'H', ArrowDown: 'L' }[e.key];
    if (!d && !kind) return;
    e.preventDefault();
    if (kind) { onTap({ i, kind }); return; }
    const j = Math.min(candles.length - 1, Math.max(0, i + d));
    setCur({ i: j, y: Y(candles[j].c) });
  }

  const b = candles[cur ? cur.i : candles.length - 1], off = (cur ? cur.i : candles.length - 1) - (candles.length - 1);
  // Giãn các nhãn mức giá để không đè lên nhau
  const placed = useMemo(() => {
    const s = levels.map(l => ({ ...l, y: Y(l.p) })).filter(l => l.y > 0 && l.y < h).sort((a, z) => a.y - z.y);
    s.forEach((l, i) => { l.ty = i ? Math.max(l.y, s[i - 1].ty + 19) : l.y; });
    return s;
  }, [levels, Y, h]);

  return (
    <figure className="mchart" ref={ref}>
      <figcaption>
        {tf && <strong>{tf}</strong>}
        <span className="ohlc num" aria-live={onTap ? 'polite' : undefined}>{off === 0 ? 'Nến cuối' : `${-off} nến trước`}: mở {price(b.o)}, cao {price(b.h)}, thấp {price(b.l)}, đóng {price(b.c)}</span>
      </figcaption>
      {W > 0 && (
        <svg ref={svg} width={W} height={h} role={onTap ? 'group' : 'img'} tabIndex={onTap ? 0 : undefined} onKeyDown={onTap ? pickKey : undefined} aria-label={onTap ? 'Biểu đồ nến ngày. Phím trái phải để đi từng nến, phím lên để chọn đỉnh, phím xuống để chọn đáy' : label || `Biểu đồ nến ${tf || ''}, giá đóng gần nhất ${price(last.c)}`}
          onPointerMove={move} onPointerLeave={() => setCur(null)} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }} onClick={tap} className={onTap ? 'tappable' : ''}>
          {grid.at.map((p, i) => <line key={i} className="k-grid" x1="0" x2={R} y1={Y(p)} y2={Y(p)} />)}
          {grid.at.filter((_, i) => !(grid.at.length > 9 && i % 2)).map((p, i) => <text key={i} className="k-ax" x={R + 6} y={Y(p) + 4}>{price(p)}</text>)}
          {[20, 40, 60, 80, 100].filter(k => k < candles.length - 4).map(k => <text key={k} className="k-ax" x={X(candles.length - 1 - k)} y={h - 6} textAnchor="middle">−{k}</text>)}
          {zones.map((z, i) => <g key={i} className={`k-zone t-${z.tone || 'zone'}`}><rect x="0" width={R} y={Y(Math.max(z.a, z.b))} height={Math.max(2, Math.abs(Y(z.a) - Y(z.b)))} />{z.label && <text x="6" y={Y(Math.max(z.a, z.b)) - 5}>{z.label}</text>}</g>)}
          {emas.map(e => <polyline key={e.label} className={`k-ema t-${e.tone || 'a'}`} fill="none" points={e.v.map((v, i) => (Number.isFinite(v) && v > lo && v < hi ? `${X(i).toFixed(1)},${Y(v).toFixed(1)}` : '')).filter(Boolean).join(' ')} />)}
          <Bodies c={candles} X={X} Y={Y} bw={bw} from={from} />
          {picked?.map(s => { const p = s.kind === 'H' ? candles[s.i].h : candles[s.i].l; return <circle key={s.i + s.kind} className="k-pick" cx={X(s.i)} cy={Y(p)} r="8" />; })}
          {marks.filter(m => m.i >= 0 && m.i < candles.length).map((m, i) => {
            const y = Y(m.p), up = m.pos !== 'below';
            return <g key={i} className={`k-mark t-${m.tone || 'ink'}`}><path d={up ? `M${X(m.i)},${y - 4}l-5,-7h10z` : `M${X(m.i)},${y + 4}l-5,7h10z`} /><text x={Math.min(R - 4, Math.max(4, X(m.i)))} y={up ? y - 15 : y + 24} textAnchor={X(m.i) > R - 50 ? 'end' : X(m.i) < 50 ? 'start' : 'middle'}>{m.label}</text></g>;
          })}
          {placed.map(l => (
            <g key={l.id} className={`k-lvl t-${l.tone || 'ink'}${l.drag ? ' drag' : ''}`}>
              <line x1="0" x2={R} y1={l.y} y2={l.y} />
              {l.label && <text className="k-lab" x="6" y={l.y < 24 ? l.y + 15 : l.y - 6}>{l.label}</text>}
              <rect x={R} y={l.ty - 10} width={axis} height="20" rx="3" />
              <text className="k-tag" x={R + 6} y={l.ty + 4}>{price(l.p)}</text>
              {l.drag && (
                <rect className="k-grab" x="0" y={l.y - 22} width={W} height="44" tabIndex="0" role="slider" aria-orientation="vertical" aria-label={`${l.label}. Kéo hoặc dùng phím mũi tên lên xuống`} aria-valuenow={l.p} aria-valuetext={price(l.p)}
                  onKeyDown={e => key(e, l)} onPointerDown={e => { drag.current = l.id; svg.current.setPointerCapture?.(e.pointerId); }} />
              )}
            </g>
          ))}
          {cur && !drag.current && (
            <g className="k-cross" pointerEvents="none">
              <line x1={X(cur.i)} x2={X(cur.i)} y1={top} y2={h - bot} /><line x1="0" x2={R} y1={cur.y} y2={cur.y} />
              {cur.y > top && cur.y < h - bot && <><rect x={R} y={cur.y - 10} width={axis} height="20" rx="3" /><text x={R + 6} y={cur.y + 4}>{price(P(cur.y))}</text></>}
            </g>
          )}
        </svg>
      )}
      {(emas.length > 0 || atr) && (
        <p className="k-legend">
          {emas.map(e => <span key={e.label}><i className={`t-${e.tone || 'a'}`} />{e.label}</span>)}
          {atr && <span>Mỗi ô ngang = {grid.g > 1 ? `${f(grid.g)} ` : '1 '}ATR ({price(atr)})</span>}
        </p>
      )}
    </figure>
  );
}
