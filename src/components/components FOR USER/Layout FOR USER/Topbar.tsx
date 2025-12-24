import { Search, Bell, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';

interface TopbarProps {
  onMenuToggle: () => void;
  isMobileMenuOpen: boolean;
}

const Topbar = ({ onMenuToggle, isMobileMenuOpen }: TopbarProps) => {
  const [notifications] = useState(5);
  const { user } = useAuth();

  return (
    <header className="fixed top-16 md:top-0 right-0 left-0 md:left-64 h-16 bg-white border-b border-gray-200 z-30">
      <div className="h-full px-3 sm:px-4 md:px-6 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-4 flex-1">
          <button
            onClick={onMenuToggle}
            className="md:hidden p-1 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>

          <div className="hidden sm:flex flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-9 pr-3 py-1.5 sm:py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-2 md:gap-4 flex-shrink-0">
          <button className="relative p-1 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0">
            <Bell className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
            {notifications > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 sm:w-5 sm:h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center text-[10px] sm:text-xs">
                {notifications}
              </span>
            )}
          </button>

          <div className="flex items-center gap-2 sm:gap-3 pl-1 sm:pl-4 border-l border-gray-200">
            <div className="text-right hidden sm:block">
              <p className="text-xs sm:text-sm font-semibold text-gray-900 truncate max-w-[100px]">{user?.firstName} {user?.lastName}</p>
              <p className="text-xs text-gray-500 truncate">{user?.role === 'HOST' ? 'Host' : 'Guest'}</p>
            </div>
            <button className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] flex items-center justify-center text-white font-semibold text-xs sm:text-sm hover:shadow-lg transition-shadow flex-shrink-0">
              {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
