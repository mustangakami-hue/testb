import { User, Bell, Shield, CreditCard, Globe, Moon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Settings() {
  const navigate = useNavigate();

  const settingsSections = [
    {
      id: 'profile',
      title: 'Profile Settings',
      icon: User,
      description: 'Update your personal information and profile details',
      route: '/host/profile',
    },
    {
      id: 'notifications',
      title: 'Notifications',
      icon: Bell,
      description: 'Manage your notification preferences',
      route: '/host/notifications',
    },
    {
      id: 'security',
      title: 'Security',
      icon: Shield,
      description: 'Change password and security settings',
      route: '/host/security',
    },
    {
      id: 'payments',
      title: 'Payment Methods',
      icon: CreditCard,
      description: 'Manage your payout methods and banking information',
      route: '/host/payments',
    },
    {
      id: 'preferences',
      title: 'Preferences',
      icon: Globe,
      description: 'Language, currency, and other preferences',
      route: '/host/preferences',
    },
  ];

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">Manage your account settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {settingsSections.map((section) => {
          const IconComponent = section.icon;
          return (
            <div key={section.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#1e40af] rounded-lg flex items-center justify-center">
                  <IconComponent size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{section.title}</h3>
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{section.description}</p>
              <div className="mt-4">
                <button 
                  onClick={() => navigate((section as { route: string }).route)}
                  className="w-full px-4 py-2 bg-[#1e40af] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors font-medium cursor-pointer"
                >
                  Manage
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
            <div className="flex items-center gap-3 mb-2">
              <Moon size={20} className="text-gray-600" />
              <span className="font-medium text-gray-900">Dark Mode</span>
            </div>
            <p className="text-sm text-gray-600">Toggle dark theme</p>
          </button>

          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
            <div className="flex items-center gap-3 mb-2">
              <Shield size={20} className="text-gray-600" />
              <span className="font-medium text-gray-900">Privacy</span>
            </div>
            <p className="text-sm text-gray-600">Privacy settings</p>
          </button>

          <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
            <div className="flex items-center gap-3 mb-2">
              <Globe size={20} className="text-gray-600" />
              <span className="font-medium text-gray-900">Language</span>
            </div>
            <p className="text-sm text-gray-600">Change language</p>
          </button>

          <button className="p-4 border border-gray-200 rounded-lg hover:bg-red-50 border-red-200 text-left">
            <div className="flex items-center gap-3 mb-2">
              <span className="font-medium text-red-600">Delete Account</span>
            </div>
            <p className="text-sm text-red-600">Permanently delete</p>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
