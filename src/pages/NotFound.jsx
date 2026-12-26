import { Link } from 'react-router-dom';
import { useTitle } from '../lib/ui.jsx';
export default function NotFound() {
  useTitle('Không tìm thấy trang');
  return <main id="main" className="wrap page narrow"><header className="page-h"><h1>Không tìm thấy trang này</h1><p>Đường dẫn có thể bị gõ sai. Mọi bài học đều nằm trong lộ trình.</p></header><div className="part-act"><Link className="btn primary" to="/lo-trinh">Mở lộ trình</Link><Link className="btn" to="/">Về trang chủ</Link></div></main>;
}
