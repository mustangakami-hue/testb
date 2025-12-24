import { ReactNode, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminTopbar from './AdminTopbar';
import '../../styles/dashboards.css';

interface AdminLayoutProps {
  children: ReactNode;
  currentPage: string;
}

function AdminLayout({ children, currentPage }: AdminLayoutProps) {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNavigate = (pageId: string) => {
    const pageRoutes: { [key: string]: string } = {
      dashboard: '/admin',
      users: '/admin/users',
      properties: '/admin/properties',
      bookings: '/admin/bookings',
      analytics: '/admin/analytics',
      transactions: '/admin/transactions',
      'host-inquiries': '/admin/host-inquiries',
      'contact-inquiries': '/admin/contact-inquiries',
      profile: '/admin/profile',
      settings: '/admin/settings',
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
          <AdminSidebar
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
          <AdminTopbar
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

export default AdminLayout;
