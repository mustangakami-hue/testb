import { ReactNode, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

interface LayoutProps {
  children: ReactNode;
  currentPage: string;
}

function Layout({ children, currentPage }: LayoutProps) {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNavigate = (pageId: string) => {
    const pageRoutes: { [key: string]: string } = {
      overview: '/host',
      properties: '/host/properties',
      bookings: '/host/bookings',
      messages: '/host/messages',
      reviews: '/host/reviews',
      earnings: '/host/earnings',
      settings: '/host/settings',
    };

    const route = pageRoutes[pageId];
    if (route) {
      navigate(route);
      setSidebarOpen(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar - Hidden on mobile, visible on md and up */}
      <div className={`fixed md:relative inset-y-0 left-0 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out z-40 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        <Sidebar currentPage={currentPage} onPageChange={handleNavigate} />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden w-full">
        {/* Top bar with mobile menu button */}
        <div className="md:hidden flex items-center justify-between h-16 bg-white border-b border-gray-200 px-4 z-20">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <img src="/IRU_Voyage_1765463194437.png" alt="IRU Voyage" className="h-8 w-8 object-contain" />
          <div className="w-10" /> {/* Spacer for alignment */}
        </div>

        <Topbar />
        <main className="flex-1 overflow-y-auto pt-16 md:pt-0">
          <div className="p-4 sm:p-6 md:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Layout;
