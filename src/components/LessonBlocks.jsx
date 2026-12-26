// Hiển thị các block nội dung bài học (định dạng: src/data/SCHEMA.md)
import { useState } from 'react';
import { Html } from './Visuals.jsx';
import Figure from './Figures.jsx';
import { ToolBlock } from './Tools.jsx';
import { checks } from '../lib/store.js';
import { IInfo, IRisk, ITip, IWarn } from './Icons.jsx';

const TONE = {
  tip: { Icon: ITip, title: 'Mẹo' },
  warn: { Icon: IWarn, title: 'Cẩn thận' },
  note: { Icon: IInfo, title: 'Ghi chú' },
  risk: { Icon: IRisk, title: 'Cảnh báo rủi ro' }
};

export function Checklist({ items, title, storeKey, doneText, waitText, children }) {
  const [state, setState] = useState(() => checks.get(storeKey));
  const done = items.filter((_, i) => state[i]).length;
  const set = next => { setState(next); checks.set(storeKey, next); };
  return (
    <div className="checklist">
      <div className="ck-head"><strong>{title || 'Checklist'}</strong><span className="num">{done}/{items.length}</span></div>
      <ul>
        {items.map((it, i) => (
          <li key={i}><label className={state[i] ? 'on' : ''}><input type="checkbox" checked={!!state[i]} onChange={() => set(items.map((_, k) => (k === i ? !state[k] : !!state[k])))} /><Html html={it} /></label></li>
        ))}
      </ul>
      <div className="ck-foot">
        <p role="status">{done === items.length ? doneText || 'Đủ điều kiện theo checklist. Vẫn chỉ vào lệnh với khối lượng đã tính.' : waitText || `Còn ${items.length - done} mục. Một mục chưa đạt là đủ lý do để không vào lệnh.`}</p>
        {done > 0 && <button type="button" className="link-btn" onClick={() => set([])}>Bỏ chọn tất cả</button>}
        {children}
      </div>
    </div>
  );
}

function Block({ b, hIndex, i, lessonId }) {
  switch (b.type) {
    case 'h': return <Html as="h2" id={`muc-${hIndex}`} html={b.text} />;
    case 'p': return <Html as="p" html={b.text} />;
    case 'list': { const Tag = b.ordered ? 'ol' : 'ul'; return <Tag>{(b.items || []).map((it, k) => <Html as="li" key={k} html={it} />)}</Tag>; }
    case 'callout': {
      const tone = TONE[b.tone] ? b.tone : 'note', { Icon, title } = TONE[tone];
      return <aside className={`callout ${tone}`}><p className="ct"><Icon />{b.title || title}</p><Html as="div" html={b.text} /></aside>;
    }
    case 'example': return <div className="example"><p className="ct">{b.title || 'Ví dụ'}</p><Html as="div" html={b.text} /></div>;
    case 'analogy': return <Html as="p" className="analogy" html={b.text} />;
    case 'quote': return <blockquote><Html as="p" html={b.text} />{b.cite && <Html as="cite" html={b.cite} />}</blockquote>;
    case 'table':
      return (
        <div className="table-wrap" tabIndex="0" role="group" aria-label="Bảng, cuộn ngang nếu bị che"><table>
          <thead><tr>{(b.head || []).map((h, k) => <Html as="th" scope="col" key={k} html={h} />)}</tr></thead>
          <tbody>{(b.rows || []).map((r, k) => <tr key={k}>{r.map((c, j) => <Html as="td" key={j} html={String(c)} />)}</tr>)}</tbody>
        </table></div>
      );
    case 'steps': return <ol className="steps">{(b.items || []).map((s, k) => <li key={k}><Html as="strong" html={s.title} /><Html as="p" html={s.text} /></li>)}</ol>;
    case 'formula':
      return (
        <div className="formula">
          <p className="ct">{b.title || 'Công thức'}</p>
          <Html as="p" className="expr" html={b.expr} />
          {b.vars?.length > 0 && <dl>{b.vars.map(([k, d], j) => <div key={j}><Html as="dt" html={k} /><Html as="dd" html={d} /></div>)}</dl>}
          {b.note && <Html as="p" className="f-note" html={b.note} />}
        </div>
      );
    case 'calc':
      return (
        <div className="calc">
          <p className="ct">{b.title || 'Tính thử'}</p>
          <table><tbody>{(b.rows || []).map((r, k) => <tr key={k}><Html as="th" scope="row" html={String(r[0])} /><Html as="td" html={String(r[1] ?? '')} /></tr>)}</tbody></table>
          {b.result && <Html as="p" className="calc-r" html={b.result} />}
        </div>
      );
    case 'scenario':
      return (
        <div className="scenario">
          <Html as="p" className="ct" html={b.title || 'Tình huống'} />
          {b.setup && <Html as="p" html={b.setup} />}
          <div className="sc-cols">
            <div className="bad"><p className="sl">Làm theo cảm xúc</p><Html as="div" html={b.bad} /></div>
            <div className="good"><p className="sl">Làm theo kế hoạch</p><Html as="div" html={b.good} /></div>
          </div>
        </div>
      );
    case 'figure': return <Figure name={b.name} caption={b.caption} />;
    case 'tool': return <ToolBlock name={b.name} note={b.note} />;
    case 'checklist': return <Checklist items={b.items} title={b.title} doneText={b.doneText} waitText={b.waitText} storeKey={`${lessonId}:${b.key ?? i}`} />;
    case 'more':
      return <details className="more"><summary>{b.title}</summary><div>{b.blocks.map((x, k) => <Block key={k} b={x} i={`${i}m${k}`} lessonId={lessonId} hIndex={`${hIndex}-${k}`} />)}</div></details>;
    default: return b.text ? <Html as="p" html={b.text} /> : null;
  }
}

export default function LessonBlocks({ blocks, lessonId }) {
  let h = 0;
  return <>{blocks.map((b, i) => <Block key={i} b={b} i={i} hIndex={b.type === 'h' ? ++h : h} lessonId={lessonId} />)}</>;
}
