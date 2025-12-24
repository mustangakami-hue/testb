import { Home, Building2, Calendar, MessageSquare, Settings, Menu, ChevronDown, Edit, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
  path?: string;
  subItems?: { id: string; label: string; path: string }[];
}

function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const navigate = useNavigate();
  const { logout } = useAuth();

  const menuItems: MenuItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/dashboard' },
    {
      id: 'listings',
      label: 'Listings',
      icon: Building2,
      subItems: [
        { id: 'all-listings', label: 'All Listings', path: '/dashboard/listings' },
        { id: 'add-listing', label: 'Add New', path: '/dashboard/listings/new' },
      ],
    },
    { id: 'reservations', label: 'Reservations', icon: Calendar, path: '/dashboard/bookings' },
    { id: 'messages', label: 'Messages', icon: MessageSquare, path: '/dashboard/messages' },
    { id: 'edit-profile', label: 'Edit Profile', icon: Edit, path: '/dashboard/edit-profile' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/dashboard/settings' },
  ];

  const toggleExpand = (itemId: string) => {
    setExpandedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleMenuClick = (item: MenuItem) => {
    onPageChange(item.id);
    if (item.path) {
      navigate(item.path);
    }
  };

  const handleSubItemClick = (subItem: { id: string; label: string; path: string }) => {
    onPageChange(subItem.id);
    navigate(subItem.path);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside
      className={`bg-[#1e40af] text-white transition-all duration-300 flex flex-col ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="p-4 flex items-center justify-between border-b border-blue-700">
        {!isCollapsed && (
          <button onClick={() => navigate('/')} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img src="/IRU_Voyage_1765463194437.png" alt="IRU Voyage" className="w-10 h-10" />
            <span className="font-bold text-xl">IRU Voyage</span>
          </button>
        )}
        {isCollapsed && (
          <button onClick={() => navigate('/')} className="mx-auto hover:opacity-80 transition-opacity">
            <img src="/IRU_Voyage_1765463194437.png" alt="IRU Voyage" className="w-10 h-10 mx-auto" />
          </button>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`p-2 hover:bg-blue-700 rounded-lg ${isCollapsed ? 'mx-auto mt-2' : ''}`}
        >
          <Menu size={20} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => {
                  if (item.subItems) {
                    toggleExpand(item.id);
                  } else {
                    handleMenuClick(item);
                  }
                }}
                className={`w-full flex items-center justify-between px-3 py-3 rounded-lg transition-colors ${
                  currentPage === item.id
                    ? 'bg-blue-700 text-white'
                    : 'hover:bg-blue-700/50 text-blue-50'
                } ${isCollapsed ? 'justify-center' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={20} />
                  {!isCollapsed && <span className="font-medium">{item.label}</span>}
                </div>
                {!isCollapsed && item.subItems && (
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      expandedItems.includes(item.id) ? 'rotate-180' : ''
                    }`}
                  />
                )}
              </button>

              {!isCollapsed && item.subItems && expandedItems.includes(item.id) && (
                <ul className="ml-4 mt-1 space-y-1">
                  {item.subItems.map((subItem) => (
                    <li key={subItem.id}>
                      <button
                        onClick={() => handleSubItemClick(subItem)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          currentPage === subItem.id
                            ? 'bg-blue-700 text-white'
                            : 'hover:bg-blue-700/50 text-blue-100'
                        }`}
                      >
                        {subItem.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-blue-700">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-3 rounded-lg hover:bg-blue-700/50 text-blue-50 transition-colors"
        >
          <LogOut size={20} />
          {!isCollapsed && <span className="font-medium">Logout</span>}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
