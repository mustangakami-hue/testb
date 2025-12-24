import { ReactNode, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HostSidebar from './HostSidebar';
import HostTopbar from './HostTopbar';
import '../../styles/dashboards.css';

interface HostLayoutProps {
  children: ReactNode;
  currentPage: string;
}

function HostLayout({ children, currentPage }: HostLayoutProps) {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNavigate = (pageId: string) => {
    const pageRoutes: { [key: string]: string } = {
      dashboard: '/host',
      overview: '/host/overview',
      properties: '/host/properties',
      bookings: '/host/bookings',
      messages: '/host/messages',
      reviews: '/host/reviews',
      settings: '/host/settings',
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
          <HostSidebar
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
          <HostTopbar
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

export default HostLayout;
