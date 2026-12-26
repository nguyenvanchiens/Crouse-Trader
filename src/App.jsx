import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { UIProvider } from './lib/ui.jsx';
import Layout from './components/Layout.jsx';
import { Boundary, Loading } from './components/Visuals.jsx';
import Home from './pages/Home.jsx';

const Learn = lazy(() => import('./pages/Learn.jsx'));
const Program = lazy(() => import('./pages/Program.jsx'));
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'));
const Practice = lazy(() => import('./pages/Practice.jsx'));
const Drill = lazy(() => import('./pages/Drill.jsx'));
const OrderDrill = lazy(() => import('./pages/OrderDrill.jsx'));
const ChartRoom = lazy(() => import('./pages/ChartRoom.jsx'));
const Lab = lazy(() => import('./pages/Lab.jsx'));
const Review = lazy(() => import('./pages/Review.jsx'));
const Exam = lazy(() => import('./pages/Exam.jsx'));
const Project = lazy(() => import('./pages/Project.jsx'));
const Journal = lazy(() => import('./pages/Journal.jsx'));
const ToolsPage = lazy(() => import('./pages/ToolsPage.jsx'));
const Glossary = lazy(() => import('./pages/Glossary.jsx'));
const Certificate = lazy(() => import('./pages/Certificate.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

// Cuộn lên đầu khi đổi trang; có #hash thì cuộn tới mục đó
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return; }
    let n = 0;
    const go = () => { const el = document.getElementById(decodeURIComponent(hash.slice(1))); if (el) el.scrollIntoView(); else if (n++ < 20) setTimeout(go, 50); };
    go();
  }, [pathname, hash]);
  return null;
}
const Page = () => { const { pathname } = useLocation(); return <Boundary key={pathname}><Suspense fallback={<Loading h="60vh" />}><Outlet /></Suspense></Boundary>; };

export default function App() {
  return (
    <UIProvider>
      <ScrollManager />
      <Routes>
        <Route element={<Page />}>
          <Route path="bai-hoc/:id" element={<Learn />} />
        </Route>
        <Route element={<Layout />}><Route element={<Page />}>
          <Route index element={<Home />} />
          <Route path="lo-trinh" element={<Program />} />
          <Route path="luyen-tap" element={<Practice />} />
          <Route path="luyen-tap/cau-truc" element={<Drill kind="trend" />} />
          <Route path="luyen-tap/quyet-dinh" element={<Drill kind="decide" />} />
          <Route path="luyen-tap/tinh-lenh" element={<OrderDrill />} />
          <Route path="luyen-tap/phong-luyen" element={<ChartRoom />} />
          <Route path="luyen-tap/kiem-chung" element={<Lab />} />
          <Route path="luyen-tap/on-tap" element={<Review />} />
          <Route path="luyen-tap/thi" element={<Exam />} />
          <Route path="du-an/:id" element={<Project />} />
          <Route path="cong-cu" element={<ToolsPage />} />
          <Route path="nhat-ky" element={<Journal />} />
          <Route path="hoc-cua-toi" element={<Dashboard />} />
          <Route path="chung-nhan" element={<Certificate />} />
          <Route path="thuat-ngu" element={<Glossary />} />
          <Route path="*" element={<NotFound />} />
        </Route></Route>
        <Route path="bai-hoc" element={<Navigate to="/bai-hoc/c1-b1" replace />} />
        <Route path="lo-trinh-futures" element={<Navigate to="/lo-trinh" replace />} />
      </Routes>
    </UIProvider>
  );
}
