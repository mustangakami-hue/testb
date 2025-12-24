import { LayoutDashboard, Calendar, Heart, MessageSquare, User, Settings, LogOut } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import logo from '@assets/IRU_Voyage_1765463194437.png';

interface UserSidebarProps {
  currentPage: string;
  onPageChange: (pageId: string) => void;
}

function UserSidebar({ currentPage, onPageChange }: UserSidebarProps) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'bookings',
      label: 'My Bookings',
      icon: Calendar,
      badge: null,
    },
    {
      id: 'favorites',
      label: 'Favorites',
      icon: Heart,
      badge: null,
    },
    {
      id: 'messages',
      label: 'Messages',
      icon: MessageSquare,
      badge: null,
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: User,
      badge: null,
    },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="user-sidebar">
      {/* Logo */}
      <Link to="/" className="sidebar-logo">
        <img src={logo} alt="IRU Voyage" />
        <span>My Account</span>
      </Link>

      {/* Navigation Menu */}
      <nav className="sidebar-nav">
        <ul className="nav-list">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
                  onClick={() => onPageChange(item.id)}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                  {item.badge && <span className="badge">{item.badge}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <button
          className="nav-item settings"
          onClick={() => onPageChange('settings')}
        >
          <Settings size={20} />
          <span>Settings</span>
        </button>
        <button
          className="nav-item logout"
          onClick={handleLogout}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}

export default UserSidebar;
