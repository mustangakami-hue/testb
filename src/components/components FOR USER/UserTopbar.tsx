import { Menu, Bell, Settings, LogOut, User } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface UserTopbarProps {
  onMenuClick: () => void;
}

function UserTopbar({ onMenuClick }: UserTopbarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="user-topbar">
      <div className="topbar-left">
        <button className="menu-btn" onClick={onMenuClick}>
          <Menu size={24} />
        </button>
        <h1 className="page-title">My Account</h1>
      </div>

      <div className="topbar-right">
        <button className="icon-btn">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="topbar-divider"></div>

        <div className="user-dropdown-wrapper">
          <button
            className="user-profile-btn"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <div className="avatar-small">
              {user?.photo ? (
                <img src={user.photo} alt={user.firstName} />
              ) : (
                <User size={18} />
              )}
            </div>
            <span className="user-name-short">{user?.firstName}</span>
          </button>

          {isDropdownOpen && (
            <div className="topbar-dropdown">
              <div className="dropdown-header">
                <div className="avatar-medium">
                  {user?.photo ? (
                    <img src={user.photo} alt={user.firstName} />
                  ) : (
                    <User size={24} />
                  )}
                </div>
                <div>
                  <p className="font-semibold">
                    {user?.firstName} {user?.lastName}
                  </p>
                  <p className="text-sm text-gray-500">{user?.email}</p>
                </div>
              </div>

              <div className="dropdown-divider"></div>

              <button
                className="dropdown-item"
                onClick={() => {
                  navigate('/user/settings');
                  setIsDropdownOpen(false);
                }}
              >
                <Settings size={18} />
                <span>Settings</span>
              </button>

              <button
                className="dropdown-item"
                onClick={() => {
                  navigate('/user/profile');
                  setIsDropdownOpen(false);
                }}
              >
                <User size={18} />
                <span>Profile</span>
              </button>

              <div className="dropdown-divider"></div>

              <button className="dropdown-item logout" onClick={handleLogout}>
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserTopbar;
