import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserSidebar from '../components/components FOR USER/Layout FOR USER/Sidebar';
import UserTopbar from '../components/components FOR USER/Layout FOR USER/Topbar';

interface UserLayoutProps {
  children: React.ReactNode;
  page: string;
}

export default function UserLayout({ children, page }: UserLayoutProps) {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNavigate = (pageId: string) => {
    const pageRoutes: { [key: string]: string } = {
      dashboard: '/account',
      bookings: '/account/bookings',
      trips: '/account/trips',
      favorites: '/account/favorites',
      messages: '/account/messages',
      profile: '/account/profile',
      settings: '/account/settings',
    };
    
    const route = pageRoutes[pageId];
    if (route) {
      navigate(route);
      setSidebarOpen(false);
    }
  };

  return (
    <div className="user-layout">
      <UserSidebar currentPage={page} onNavigate={handleNavigate} />
      <div className="user-main-content" style={{ marginLeft: sidebarOpen ? '0' : '0' }}>
        <UserTopbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="user-content">
          {children}
        </main>
      </div>
    </div>
  );
}
