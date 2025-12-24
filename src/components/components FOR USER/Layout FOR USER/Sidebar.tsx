import { Home, Calendar, Heart, MessageSquare, User, Settings, LogOut, ChevronRight, Edit } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Sidebar = ({ currentPage, onNavigate }: SidebarProps) => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/account' },
    { id: 'bookings', label: 'My Bookings', icon: Calendar, path: '/account/bookings' },
    { id: 'favorites', label: 'Favorites', icon: Heart, path: '/account/favorites' },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: 3, path: '/account/messages' },
    { id: 'profile', label: 'Profile', icon: User, path: '/account/profile' },
    { id: 'edit-profile', label: 'Edit Profile', icon: Edit, path: '/account/edit-profile' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/account/settings' },
  ];

  const handleMenuClick = (item: typeof menuItems[0]) => {
    onNavigate(item.id);
    navigate(item.path);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 flex flex-col z-40">
      <div className="p-6 border-b border-gray-200">
        <button onClick={() => navigate('/')} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img
            src="/IRU_Voyage_1765463194437.png"
            alt="IRU Voyage"
            className="h-12 w-12 object-contain"
          />
          <div>
            <h1 className="text-xl font-bold text-[#1E3A8A]">IRU Voyage</h1>
            <p className="text-xs text-gray-500">Travel with wings</p>
          </div>
        </button>
      </div>

      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;

            return (
              <li key={item.id}>
                <button
                  onClick={() => handleMenuClick(item)}
                  className={`
                    w-full flex items-center justify-between px-4 py-3 rounded-lg
                    transition-all duration-200 group
                    ${isActive
                      ? 'bg-[#1E3A8A] text-white shadow-md'
                      : 'text-gray-700 hover:bg-blue-50 hover:text-[#1E3A8A]'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className={`
                      px-2 py-0.5 rounded-full text-xs font-semibold
                      ${isActive ? 'bg-white text-[#1E3A8A]' : 'bg-red-500 text-white'}
                    `}>
                      {item.badge}
                    </span>
                  )}
                  {isActive && (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
