import { BarChart3, Users, Building2, CreditCard, MessageSquare, Settings, LogOut, User } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import logo from '@assets/IRU_Voyage_1765463194437.png';

interface AdminSidebarProps {
  currentPage: string;
  onPageChange: (pageId: string) => void;
}

function AdminSidebar({ currentPage, onPageChange }: AdminSidebarProps) {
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
      id: 'users',
      label: 'Users',
      icon: Users,
      badge: null,
    },
    {
      id: 'properties',
      label: 'Properties',
      icon: Building2,
      badge: null,
    },
    {
      id: 'transactions',
      label: 'Transactions',
      icon: CreditCard,
      badge: null,
    },
    {
      id: 'host-inquiries',
      label: 'Host Inquiries',
      icon: MessageSquare,
      badge: null,
    },
    {
      id: 'contact-inquiries',
      label: 'Contact Inquiries',
      icon: MessageSquare,
      badge: null,
    },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="admin-sidebar">
      {/* Logo */}
      <Link to="/" className="sidebar-logo">
        <img src={logo} alt="IRU Voyage" />
        <span>Admin Panel</span>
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
          className="nav-item profile"
          onClick={() => onPageChange('profile')}
        >
          <User size={20} />
          <span>Profile</span>
        </button>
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

export default AdminSidebar;
