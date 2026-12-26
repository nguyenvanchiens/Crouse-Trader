// Đóng gói dữ liệu giá thật cho phòng luyện và phòng kiểm chứng.
// Vào: research/backtest/data/*.json (tải bằng research/backtest/download.mjs). Ra: src/data/market/*.json
// Mỗi nến 4 số nguyên theo bước giá: mở − đóng trước, đóng − mở, cao − max(mở,đóng), min(mở,đóng) − thấp.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const IN = process.argv[2], OUT = process.argv[3];
fs.mkdirSync(OUT, { recursive: true });
const load = s => JSON.parse(fs.readFileSync(path.join(IN, `${s}.json`), 'utf8'));

// Bước giá để giữ sai số làm tròn dưới 0,02% mà số vẫn ngắn
function encode(rows, tick) {
  const q = x => Math.round(x / tick), d = [];
  let pc = q(rows[0][1]);
  for (const [, o, h, l, c] of rows) {
    const O = q(o), H = q(h), L = q(l), C = q(c);
    d.push(O - pc, C - O, H - Math.max(O, C), Math.min(O, C) - L);
    pc = C;
  }
  return { tick, p0: q(rows[0][1]), d };
}
const tickFor = rows => { const lo = Math.min(...rows.map(r => r[3])); let t = 1; while (t > lo * 0.0004) t /= 10; while (t * 10 <= lo * 0.0004) t *= 10; return +t.toPrecision(1); };
const size = f => { const b = fs.readFileSync(f); return `${(b.length / 1024).toFixed(0)}KB, nén ${(zlib.brotliCompressSync(b).length / 1024).toFixed(0)}KB`; };

// Phòng luyện: H4 của BTC, ETH, SOL
for (const [k, s] of [['a', 'BTCUSDT'], ['b', 'ETHUSDT'], ['c', 'SOLUSDT']]) {
  const { h4 } = load(s);
  for (let i = 1; i < h4.length; i++) if (h4[i][0] - h4[i - 1][0] !== 144e5) throw new Error(`${s} đứt nến ở ${i}`);
  const f = path.join(OUT, `h4-${k}.json`);
  fs.writeFileSync(f, JSON.stringify({ t0: h4[0][0], step: 144e5, ...encode(h4, tickFor(h4)) }));
  console.log(s, 'H4', h4.length, 'bước giá', tickFor(h4), size(f));
}
// Phòng kiểm chứng: D1 + funding theo ngày của 12 mã
const LAB = ['BTC', 'ETH', 'BNB', 'XRP', 'DOGE', 'ADA', 'LINK', 'LTC', 'AVAX', 'DOT', 'TRX', 'BCH'];
const lab = {};
for (const s of LAB) {
  const { d1, fund } = load(s + 'USDT');
  const f = new Array(d1.length).fill(0); let i = 0;
  // tổng funding (1/1.000.000) các mốc rơi trong mỗi ngày (mở < mốc <= đóng)
  for (const [t, r] of fund) { while (i < d1.length && t > d1[i][5]) i++; if (i < d1.length && t >= d1[i][0]) f[i] += r; }
  lab[s] = { t0: d1[0][0], n: d1.length, ...encode(d1, tickFor(d1)), f: f.map(x => Math.round(x * 1e6)) };
}
const f = path.join(OUT, 'lab-d1.json');
fs.writeFileSync(f, JSON.stringify(lab));
console.log('LAB D1', Object.entries(lab).map(([k, v]) => `${k}:${v.n}`).join(' '), size(f));
