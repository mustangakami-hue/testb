import { BarChart3, Building2, Calendar, MessageSquare, Star, Settings, LogOut, Plus } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import logo from '@assets/IRU_Voyage_1765463194437.png';

interface HostSidebarProps {
  currentPage: string;
  onPageChange: (pageId: string) => void;
}

function HostSidebar({ currentPage, onPageChange }: HostSidebarProps) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: BarChart3,
      badge: null,
    },
    {
      id: 'properties',
      label: 'My Properties',
      icon: Building2,
      badge: null,
    },
    {
      id: 'bookings',
      label: 'Bookings',
      icon: Calendar,
      badge: null,
    },
    {
      id: 'messages',
      label: 'Messages',
      icon: MessageSquare,
      badge: null,
    },
    {
      id: 'reviews',
      label: 'Reviews',
      icon: Star,
      badge: null,
    },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="host-sidebar">
      {/* Logo */}
      <Link to="/" className="sidebar-logo">
        <img src={logo} alt="IRU Voyage" />
        <span>Host Dashboard</span>
      </Link>

      {/* Quick Action */}
      <div className="sidebar-action">
        <button className="action-btn" onClick={() => navigate('/host/properties/new')}>
          <Plus size={20} />
          <span>Add Listing</span>
        </button>
      </div>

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

export default HostSidebar;
