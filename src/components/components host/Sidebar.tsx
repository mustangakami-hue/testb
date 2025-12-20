import { Home, Building2, Calendar, MessageSquare, Star, DollarSign, Settings, Menu, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
  subItems?: { id: string; label: string }[];
}

function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const menuItems: MenuItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    {
      id: 'listings',
      label: 'Listings',
      icon: Building2,
      subItems: [
        { id: 'all-listings', label: 'All Listings' },
        { id: 'add-listing', label: 'Add New' },
      ],
    },
    { id: 'reservations', label: 'Reservations', icon: Calendar },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'reviews', label: 'Reviews', icon: Star },
    {
      id: 'earnings',
      label: 'Earnings',
      icon: DollarSign,
      subItems: [
        { id: 'overview', label: 'Overview' },
        { id: 'transactions', label: 'Transactions' },
      ],
    },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const toggleExpand = (itemId: string) => {
    setExpandedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  return (
    <aside
      className={`bg-[#1e40af] text-white transition-all duration-300 flex flex-col ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="p-4 flex items-center justify-between border-b border-blue-700">
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <img src="/iru_voyage_1765463194437.png" alt="IRU Voyage" className="w-10 h-10" />
            <span className="font-bold text-xl">IRU Voyage</span>
          </div>
        )}
        {isCollapsed && (
          <img src="/iru_voyage_1765463194437.png" alt="IRU Voyage" className="w-10 h-10 mx-auto" />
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
                    onPageChange(item.id);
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
                        onClick={() => onPageChange(subItem.id)}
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
    </aside>
  );
}

export default Sidebar;
