import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { lessonNum, lessonUrl } from '../lib/course.js';
import { journal, useStore } from '../lib/store.js';
import { useTitle, useUI } from '../lib/ui.jsx';
import { groupBy, rOf, stats } from '../lib/trades.js';
import { f, num, pct, rFmt } from '../lib/num.js';

const SETUPS = ['Pullback theo xu hướng', 'Breakout-retest', 'Đảo chiều tại vùng lớn', 'DCA', 'Khác (ngoài kế hoạch)'];
const EMO = ['Bình tĩnh', 'Tự tin', 'Sợ lỡ cơ hội (FOMO)', 'Muốn gỡ lỗ', 'Sợ hãi', 'Chán, trade cho có'];
const BROKE = ['Vào sai setup', 'Nới dừng lỗ', 'Khối lượng quá lớn', 'Thoát sớm vì sợ', 'Vào sau khi đã chạm giới hạn', 'Khác'];
const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const blank = () => ({ date: today(), pair: 'BTCUSDT', side: 'long', mode: 'demo', setup: SETUPS[0], entry: '', stop: '', exit: '', fee: '0,05', emotion: EMO[0], followed: 'yes', broke: BROKE[0], note: '' });
const day = d => (d || '').split('-').reverse().join('/');

function csv(list) {
  const esc = v => `"${String(v ?? '').replace(/^([=+@])/, "'$1").replace(/"/g, '""')}"`;
  const rows = list.map(t => [t.date, t.mode === 'real' ? 'Tiền thật' : t.mode === 'demo' ? 'Demo' : '', t.pair, t.side, t.setup, t.entry, t.stop, t.exit, t.fee ?? '', Number.isFinite(rOf(t)) ? rOf(t).toFixed(2) : '', t.emotion, t.followed === 'yes' ? 'Có' : 'Không', t.followed === 'yes' ? '' : t.broke, t.note]);
  return `\ufeff${[['Ngày', 'Tài khoản', 'Cặp', 'Hướng', 'Setup', 'Giá vào', 'Dừng lỗ', 'Giá thoát', 'Phí %', 'R', 'Cảm xúc', 'Đúng quy tắc', 'Lỗi', 'Ghi chú'], ...rows].map(r => r.map(esc).join(',')).join('\n')}`;
}
function Curve({ y }) {
  const W = 640, H = 170, lo = Math.min(...y), hi = Math.max(...y), X = i => 44 + i / (y.length - 1) * (W - 110), Y = v => 12 + (hi - v) / (hi - lo || 1) * (H - 24);
  return <svg className="curve" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Tổng R cộng dồn, hiện ${rFmt(y.at(-1))}`}><line className="zero" x1="44" x2={W - 66} y1={Y(0)} y2={Y(0)} /><text x="38" y={Y(0) + 4} textAnchor="end">0R</text><polyline className="l1" points={y.map((v, i) => `${X(i)},${Y(v)}`).join(' ')} /><text className="b" x={W - 60} y={Y(y.at(-1)) + 4}>{rFmt(y.at(-1), 1)}</text></svg>;
}
const F = ({ l, children, wide, hint }) => <label className={`field${wide ? ' wide' : ''}`}><span>{l}</span>{children}{hint && <small>{hint}</small>}</label>;
const Seg = ({ l, v, o, on }) => <div className="field" role="group" aria-label={l}><span>{l}</span><div className="seg">{o.map(([k, t]) => <button key={k} type="button" aria-pressed={v === k} onClick={() => on(k)}>{t}</button>)}</div></div>;

export default function Journal() {
  useStore();
  useTitle('Nhật ký lệnh');
  const { toast } = useUI(), all = journal.all(), [form, setForm] = useState(blank), [edit, setEdit] = useState(null), [mode, setMode] = useState('all'), [err, setErr] = useState('');
  const list = useMemo(() => all.filter(t => mode === 'all' || t.mode === mode).sort((a, b) => (b.date || '').localeCompare(a.date || '')), [all, mode]);
  const s = useMemo(() => stats([...list].reverse()), [list]), set = (k, v) => { setForm(o => ({ ...o, [k]: v })); setErr(''); }, r = rOf(form);
  function submit(e) {
    e.preventDefault();
    const E = num(form.entry), S = num(form.stop), X = num(form.exit);
    const m = !(E > 0) ? 'Điền giá vào.' : !(S > 0) ? 'Điền dừng lỗ ban đầu. Không có dừng lỗ thì không tính được R.' : S === E ? 'Dừng lỗ phải khác giá vào.' : (form.side === 'long' ? S > E : S < E) ? `Lệnh ${form.side} có dừng lỗ ${form.side === 'long' ? 'dưới' : 'trên'} giá vào. Ghi dừng lỗ lúc mở lệnh, không ghi mức đã dời.` : !(X > 0) ? 'Điền giá thoát.' : '';
    if (m) { setErr(m); return; }
    if (edit) journal.update(edit, form); else journal.add(form);
    toast(edit ? 'Đã sửa lệnh' : 'Đã ghi lệnh vào nhật ký');
    setEdit(null); setForm(o => ({ ...blank(), pair: o.pair, setup: o.setup, mode: o.mode, fee: o.fee }));
  }
  const start = t => { setEdit(t.id); setForm({ ...blank(), fee: '', ...t }); document.getElementById('jf')?.scrollIntoView(); };
  function save() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv(list)], { type: 'text/csv;charset=utf-8' })); a.download = `nhat-ky-${today()}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }
  const groups = [['Theo setup', groupBy(list, 'setup')], ['Theo cảm xúc', groupBy(list, 'emotion')], ['Đúng hay phá quy tắc', groupBy(list, 'followed', x => (x === 'yes' ? 'Đúng quy tắc' : 'Phá quy tắc'))]], leak = list.length >= 10 ? groups.slice(0, 2).flatMap(g => g[1]).filter(g => g.r < 0).sort((a, b) => a.r - b.r)[0] : null;
  return (
    <main id="main" className="wrap page">
      <header className="page-h"><h1>Nhật ký lệnh</h1><p>Ghi bằng R để so được các lệnh với nhau dù vốn thay đổi. Cách đọc các con số ở <Link to={lessonUrl('c6-b5')}>bài {lessonNum('c6-b5')}</Link>.</p></header>
      {all.length > 0 && <div className="part-act"><div className="seg" role="group" aria-label="Lọc theo tài khoản">{[['all', 'Tất cả'], ['demo', 'Demo'], ['real', 'Tiền thật']].map(([k, t]) => <button key={k} type="button" aria-pressed={mode === k} onClick={() => setMode(k)}>{t}</button>)}</div></div>}
      {s.n > 0 && (
        <section className="sec" aria-label="Thống kê">
          <dl className="given"><div><dt>Số lệnh</dt><dd>{s.n}</dd></div><div><dt>Kỳ vọng mỗi lệnh</dt><dd className={s.exp > 0 ? 't-target' : 't-stop'}>{rFmt(s.exp)}</dd></div><div><dt>Sai số chuẩn</dt><dd>{Number.isFinite(s.se) ? `${f(s.se)}R` : 'Cần 2 lệnh'}</dd></div><div><dt>Tỷ lệ thắng</dt><dd>{pct(s.wr, 0)}</dd></div><div><dt>Profit factor</dt><dd>{Number.isFinite(s.pf) ? f(s.pf) : 'Chưa có lệnh lỗ'}</dd></div><div><dt>Sụt sâu nhất</dt><dd>{f(s.mdd)}R</dd></div><div><dt>Đúng quy tắc</dt><dd>{pct(s.follow, 0)}</dd></div><div><dt>Tổng</dt><dd>{rFmt(s.total)}</dd></div></dl>
          <p className="sub">{s.n < 30 ? `Mới có ${s.n} lệnh. Đủ 30 lệnh thì mới đánh giá được kỷ luật.` : s.n < 100 ? `${s.n} lệnh đủ để đánh giá kỷ luật (cần đúng quy tắc từ 90%). Muốn nói về lợi thế cần từ 100 lệnh.` : s.exp - 2 * s.se > 0 ? `Trung bình trừ 2 sai số chuẩn là ${rFmt(s.exp - 2 * s.se)}, lớn hơn 0. Còn phải so với vào lệnh ngẫu nhiên.` : `Trung bình trừ 2 sai số chuẩn là ${rFmt(s.exp - 2 * s.se)}, chưa lớn hơn 0: chưa đủ bằng chứng có lợi thế.`}{leak && ` Nhóm mất nhiều nhất: "${leak.k}", ${rFmt(leak.r)} qua ${leak.n} lệnh.`}</p>
          {s.n >= 3 && <Curve y={s.curve} />}
          <div className="three">{groups.map(([t, g]) => <div key={t}><h3>{t}</h3><table className="plain"><tbody>{g.map(x => <tr key={x.k}><th scope="row">{x.k}</th><td className="num">{x.n} lệnh</td><td className={`num ${x.r > 0 ? 't-target' : 't-stop'}`}>{rFmt(x.r)}</td></tr>)}</tbody></table></div>)}</div>
        </section>
      )}
      <form className="part" id="jf" onSubmit={submit} noValidate>
        <header><div><h2>{edit ? 'Sửa lệnh' : 'Ghi lệnh mới'}</h2></div></header>
        <div className="part-body"><div className="fields">
          <F l="Ngày"><input type="date" value={form.date} onChange={e => set('date', e.target.value)} /></F>
          <F l="Cặp"><input value={form.pair} maxLength={20} onChange={e => set('pair', e.target.value.toUpperCase())} /></F>
          <Seg l="Tài khoản" v={form.mode || 'demo'} o={[['demo', 'Demo'], ['real', 'Tiền thật']]} on={v => set('mode', v)} />
          <Seg l="Hướng" v={form.side} o={[['long', 'Long'], ['short', 'Short']]} on={v => set('side', v)} />
          <F l="Giá vào"><input inputMode="decimal" value={form.entry} onChange={e => set('entry', e.target.value)} /></F>
          <F l="Dừng lỗ lúc mở lệnh"><input inputMode="decimal" value={form.stop} onChange={e => set('stop', e.target.value)} /></F>
          <F l="Giá thoát" hint="Thoát nhiều phần: ghi giá trung bình"><input inputMode="decimal" value={form.exit} onChange={e => set('exit', e.target.value)} /></F>
          <F l="Phí mỗi chiều (%)"><input inputMode="decimal" value={form.fee} onChange={e => set('fee', e.target.value)} /></F>
          <F l="Setup"><select value={form.setup} onChange={e => set('setup', e.target.value)}>{SETUPS.map(x => <option key={x}>{x}</option>)}</select></F>
          <F l="Cảm xúc khi vào"><select value={form.emotion} onChange={e => set('emotion', e.target.value)}>{EMO.map(x => <option key={x}>{x}</option>)}</select></F>
          <Seg l="Làm đúng quy tắc?" v={form.followed} o={[['yes', 'Có'], ['no', 'Không']]} on={v => set('followed', v)} />
          {form.followed === 'no' && <F l="Phá quy tắc nào"><select value={form.broke} onChange={e => set('broke', e.target.value)}>{BROKE.map(x => <option key={x}>{x}</option>)}</select></F>}
          <F l="Lý do vào và điều học được" wide><textarea rows="2" value={form.note} onChange={e => set('note', e.target.value)} /></F>
        </div>
        {err && <p className="err" role="alert">{err}</p>}
        <div className="part-act"><button className="btn primary" type="submit">{edit ? 'Lưu thay đổi' : 'Ghi lệnh'}</button>{edit && <button type="button" className="btn" onClick={() => { setEdit(null); setForm(blank()); }}>Bỏ sửa</button>}{Number.isFinite(r) && <span>Kết quả <strong className={r > 0 ? 't-target' : 't-stop'}>{rFmt(r)}</strong></span>}</div></div>
      </form>
      <section className="sec"><div className="sec-h"><h2>Các lệnh đã ghi</h2>{list.length > 0 && <button type="button" className="btn" onClick={save}>Tải CSV</button>}</div>
        {!list.length ? <p className="empty">{all.length ? 'Không có lệnh nào thuộc loại tài khoản này.' : 'Chưa có lệnh nào. Bắt đầu từ lệnh demo gần nhất của bạn; nếu chưa có, chạy thử vài lệnh trong phòng luyện.'}</p> : (
          <ul className="trades">{list.map(t => { const x = rOf(t); return <li key={t.id}><div><strong>{t.pair} {t.side}</strong><span>{day(t.date)}, {t.mode === 'real' ? 'tiền thật' : t.mode === 'demo' ? 'demo' : 'chưa ghi loại tài khoản'}</span></div><div><span>{t.setup}</span><span>{t.emotion}{t.followed !== 'yes' ? `. Phá quy tắc${t.broke ? `: ${t.broke.toLowerCase()}` : ''}` : ''}</span>{t.note && <p>{t.note}</p>}</div><b className={`num ${x > 0 ? 't-target' : 't-stop'}`}>{rFmt(x)}</b><div className="ta"><button type="button" className="link-btn" onClick={() => start(t)}>Sửa</button><button type="button" className="link-btn danger" onClick={() => { if (confirm(`Xóa lệnh ${t.pair} ngày ${day(t.date)}?`)) journal.remove(t.id); }}>Xóa</button></div></li>; })}</ul>)}
      </section>
    </main>
  );
}
