// So sánh Turtle 55/20 trên 12 mã lớn và 24 altcoin ngoài top (cùng tham số, không tối ưu lại).
// Chạy: node alt.mjs   (SLIP=0.002 node alt.mjs để giả định trượt giá 0,2% mỗi chiều)
import { simulate, stat, portfolio } from './trend.mjs';
const SPLIT = Date.UTC(2024, 0, 1);
const TOP = ['BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'XRPUSDT', 'DOGEUSDT', 'ADAUSDT', 'LINKUSDT', 'LTCUSDT', 'AVAXUSDT', 'DOTUSDT', 'TRXUSDT', 'BCHUSDT'];
const ALT = ['AXSUSDT', 'SANDUSDT', 'MANAUSDT', 'GALAUSDT', 'CHZUSDT', 'ENJUSDT', 'FILUSDT', 'NEARUSDT', 'ATOMUSDT', 'ALGOUSDT', 'EGLDUSDT', 'THETAUSDT', 'ZILUSDT', 'ONEUSDT', 'KAVAUSDT', 'CRVUSDT', 'SUSHIUSDT', '1INCHUSDT', 'UNIUSDT', 'AAVEUSDT', 'SNXUSDT', 'LRCUSDT', 'IOTAUSDT', '1000SHIBUSDT'];
const p = { N: 55, M: 20, K: 2, sides: 'both', filter: 'none' };
for (const [name, list] of [['12 mã lớn', TOP], ['24 altcoin', ALT]]) {
  const full = list.flatMap(s => simulate(s, p)), test = full.filter(t => t.t >= SPLIT);
  console.log(`\n== ${name}: toàn bộ ${JSON.stringify(stat(full))}`);
  console.log('  2024–2026:', JSON.stringify(stat(test)));
  console.log('  long / short 2024–2026:', JSON.stringify(stat(test.filter(t => t.dir === 1))), JSON.stringify(stat(test.filter(t => t.dir === -1))));
  console.log('  long toàn bộ:', JSON.stringify(stat(full.filter(t => t.dir === 1))));
  console.log('  danh mục 1%, tối đa 3 lệnh — 2024–2026:', JSON.stringify(portfolio(test, 0.01, 3)), '| toàn bộ:', JSON.stringify(portfolio(full, 0.01, 3)));
  if (name === '24 altcoin') { const per = list.map(s => [s, stat(full.filter(t => t.sym === s))]).sort((a, b) => b[1].totalR - a[1].totalR); console.log('  theo mã (tổng R):', per.map(([s, x]) => `${s.replace('USDT', '')} ${x.totalR}`).join(', ')); }
  const r = full.map(t => t.r).sort((a, b) => b - a), tot = r.reduce((a, b) => a + b, 0);
  console.log(`  5% lệnh tốt nhất đóng góp ${(r.slice(0, Math.ceil(r.length * 0.05)).reduce((a, b) => a + b, 0) / tot * 100).toFixed(0)}% tổng R`);
}
