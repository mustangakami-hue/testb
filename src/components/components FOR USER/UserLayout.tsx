import { ReactNode, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserSidebar from './UserSidebar';
import UserTopbar from './UserTopbar';
import '../../styles/dashboards.css';

interface UserLayoutProps {
  children: ReactNode;
  currentPage: string;
}

function UserLayout({ children, currentPage }: UserLayoutProps) {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNavigate = (pageId: string) => {
    const pageRoutes: { [key: string]: string } = {
      dashboard: '/user',
      bookings: '/user/bookings',
      trips: '/user/trips',
      favorites: '/user/favorites',
      messages: '/user/messages',
      profile: '/user/profile',
      settings: '/user/settings',
    };

    const route = pageRoutes[pageId];
    if (route) {
      navigate(route);
      setSidebarOpen(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <div className="dashboard-container">
        {/* Sidebar */}
        <div
          className={`dashboard-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}
        >
          <UserSidebar
            currentPage={currentPage}
            onPageChange={handleNavigate}
          />
        </div>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="sidebar-overlay"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <div className="dashboard-main">
          <UserTopbar
            onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          />
          <main className="dashboard-content">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

export default UserLayout;
