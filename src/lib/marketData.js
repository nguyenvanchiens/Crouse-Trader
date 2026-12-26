// Tải nến thật khi cần: H4 của ba mã (giấu tên trong giao diện) và D1 của 12 mã cho phòng kiểm chứng.
import a from '../data/market/h4-a.json?url';
import b from '../data/market/h4-b.json?url';
import c from '../data/market/h4-c.json?url';
import lab from '../data/market/lab-d1.json?url';
import { decode, prepare } from './market.js';
import { loadLab } from './backtest.js';

const URLS = { a, b, c };
export const MARKETS = ['a', 'b', 'c'];
const cache = new Map();
function once(key, url, make) {
  if (!cache.has(key)) {
    const p = fetch(url).then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); }).then(make);
    cache.set(key, p);
    p.catch(() => cache.delete(key));
  }
  return cache.get(key);
}
export const loadMarket = k => once(k, URLS[k], j => prepare(decode(j)));
export const loadLabData = () => once('lab', lab, loadLab);
