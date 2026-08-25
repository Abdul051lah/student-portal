import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

function MainLayout() {
  return (
    <div className="portal-layout">
      <Sidebar />

      <div className="portal-layout__main">
        <Topbar />

        <main className="portal-layout__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;