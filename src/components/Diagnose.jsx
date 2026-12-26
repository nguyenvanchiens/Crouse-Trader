// Dự án module 7: đọc nhật ký 40 lệnh mô phỏng, tính số và tìm lỗi đắt nhất.
import { useMemo, useState } from 'react';
import { AskField } from './Exercise.jsx';
import { Verdict } from './ChartTask.jsx';
import { checkAsk } from '../lib/exercise.js';
import { FIELDS, LEAKS, makeJournal } from '../lib/caseJournal.js';
import { f, rFmt } from '../lib/num.js';
import { useUI } from '../lib/ui.jsx';

const COLS = [['n', 'Số'], ['dir', 'Hướng'], ['setup', FIELDS.setup], ['mood', FIELDS.mood], ['stop', FIELDS.stop], ['r', 'R']];

export default function Diagnose({ seed, onResult, onNew }) {
  const j = useMemo(() => makeJournal(seed), [seed]), { toast } = useUI();
  const [by, setBy] = useState(null), [vals, setVals] = useState({}), [res, setRes] = useState(null), [leak, setLeak] = useState(null), [say, setSay] = useState(null), [tries, setTries] = useState(0);
  const asks = [
    { id: 'exp', label: 'Kỳ vọng mỗi lệnh (có dấu)', unit: 'R', ans: j.exp, abs: 0.006, traps: [[j.exp * 40, 'Đây là tổng R. Chia cho 40 lệnh.']] },
    { id: 'pf', label: 'Profit factor', ans: j.pf, abs: 0.012, traps: [[1 / j.pf, 'Chia ngược. Lấy tổng lãi chia tổng lỗ.']] },
    { id: 'mdd', label: 'Sụt giảm sâu nhất (số dương)', unit: 'R', ans: j.mdd, abs: 0.06, traps: [[-Math.min(...j.list.map(t => t.r)), 'Đây là lệnh lỗ lớn nhất. Sụt giảm đo từ đỉnh cộng dồn tới đáy sau đó.']] },
    { id: 'exp2', label: 'Kỳ vọng nếu bỏ hết các lệnh thuộc nhóm lỗi đắt nhất (có dấu)', unit: 'R', ans: j.exp2, abs: 0.006, traps: [[(j.exp2 * j.nKeep) / 40, `Mẫu số phải là ${j.nKeep} lệnh còn lại, không phải 40.`], ...LEAKS.map(([k, v], i) => { const keep = j.list.filter(t => t[k] !== v); return i === j.leak ? null : [keep.reduce((s, t) => s + t.r, 0) / keep.length, `Bạn bỏ nhóm "${v}". Nhóm này chưa phải nhóm lấy đi nhiều R nhất.`]; }).filter(Boolean)] }
  ];
  const rows = by ? [...j.list].sort((a, b) => (by === 'r' ? a.r - b.r : by === 'n' ? a.n - b.n : String(a[by]).localeCompare(String(b[by]), 'vi') || a.n - b.n)) : j.list;
  const ok = res && Object.values(res).every(x => x.state === 'ok') && leak === j.leak && say === 'no', full = asks.every(a => (vals[a.id] || '').trim()) && leak !== null && say;
  function copy() {
    const t = [COLS.map(c => c[1]).join('\t'), ...j.list.map(x => COLS.map(([k]) => (k === 'r' ? String(x.r).replace('.', ',') : x[k])).join('\t'))].join('\n');
    navigator.clipboard?.writeText(t).then(() => toast('Đã chép 40 dòng, dán vào bảng tính'), () => toast('Trình duyệt không cho chép. Bôi đen bảng rồi chép tay.'));
  }
  function submit(e) {
    e.preventDefault();
    const r = Object.fromEntries(asks.map(a => [a.id, checkAsk(a, vals[a.id])]));
    setRes(r); setTries(n => n + 1);
    onResult(Object.values(r).every(x => x.state === 'ok') && leak === j.leak && say === 'no');
  }
  const edit = fn => { fn(); setRes(null); };
  return (
    <form onSubmit={submit} noValidate>
      <p className="q-text">Nhật ký dưới đây do máy sinh để luyện tập, không phải lệnh của người thật. Mỗi lệnh tính theo R, đã trừ phí. Nên dán vào bảng tính (Google Sheets, Excel); bấm tiêu đề cột để sắp xếp.</p>
      <div className="part-act"><button type="button" className="btn" onClick={copy}>Chép bảng</button><button type="button" className="link-btn" onClick={onNew}>Đổi nhật ký khác</button></div>
      <div className="table-wrap tall" tabIndex="0" role="group" aria-label="Nhật ký 40 lệnh"><table className="dense"><thead><tr>{COLS.map(([k, t]) => <th key={k} scope="col" aria-sort={by === k ? 'ascending' : undefined}><button type="button" onClick={() => setBy(k)}>{t}</button></th>)}</tr></thead>
        <tbody>{rows.map(t => <tr key={t.n}>{COLS.map(([k]) => <td key={k} className={k === 'r' || k === 'n' ? 'num' : ''}>{k === 'r' ? rFmt(t.r) : t[k]}</td>)}</tr>)}</tbody></table></div>
      <div className="asks n2">{asks.map(a => <AskField key={a.id} ask={a} value={vals[a.id] || ''} res={res?.[a.id]} disabled={ok} onChange={v => edit(() => setVals(o => ({ ...o, [a.id]: v })))} />)}</div>
      <fieldset className="q"><legend>Nhóm nào lấy đi nhiều R nhất?</legend><div className="opts">{LEAKS.map(([, , t], i) => <button key={t} type="button" disabled={ok} aria-pressed={leak === i} className={`opt${res && leak === i ? (i === j.leak ? ' ok' : ' no') : leak === i ? ' sel' : ''}`} onClick={() => edit(() => setLeak(i))}>{t}</button>)}</div>{res && leak !== j.leak && <p className="ask-r">Cộng R của từng nhóm rồi so. Nhóm có nhiều lệnh thua chưa chắc là nhóm mất nhiều nhất.</p>}</fieldset>
      <fieldset className="q"><legend>Sau khi bỏ nhóm lỗi đó, đã nói được hệ thống có lợi thế chưa?</legend><div className="opts">{[['yes', 'Rồi, vì kỳ vọng đã dương'], ['no', 'Chưa, số lệnh còn ít và lệnh xấu bị bỏ sau khi đã biết kết quả']].map(([k, t]) => <button key={k} type="button" disabled={ok} aria-pressed={say === k} className={`opt${res && say === k ? (k === 'no' ? ' ok' : ' no') : say === k ? ' sel' : ''}`} onClick={() => edit(() => setSay(k))}>{t}</button>)}</div></fieldset>
      {!res && <div className="part-act"><button className="btn primary" type="submit" disabled={!full}>{full ? 'Chấm chẩn đoán' : 'Điền đủ các ô để chấm'}</button></div>}
      {res && <Verdict ok={ok} title={ok ? 'Chẩn đoán đúng' : 'Còn chỗ chưa đúng'}>
        {ok || tries >= 3 ? <><p>{LEAKS.map(([, , t], i) => `${t}: ${rFmt(j.cost[i])}`).join('; ')}. Tổng lãi {f(j.w)}R, tổng lỗ {f(j.l)}R.</p><p>Bỏ nhóm đắt nhất, kỳ vọng từ {rFmt(j.exp)} thành {rFmt(j.exp2)} trên {j.nKeep} lệnh. Trừ 2 sai số chuẩn còn {rFmt(j.low)}, nên chưa thể nói có lợi thế. Nhưng chỗ cần sửa trước thì đã rõ.</p></> : <p>Xem ghi chú ở từng ô, sửa rồi chấm lại.</p>}
        {!ok && tries >= 3 && <p>Đã hiện lời giải nên nhật ký này không tính đạt nữa. Đổi nhật ký khác để làm lại.</p>}
      </Verdict>}
      {res && !ok && tries >= 3 && <div className="part-act"><button type="button" className="btn primary" onClick={onNew}>Đổi nhật ký khác</button></div>}
    </form>
  );
}
