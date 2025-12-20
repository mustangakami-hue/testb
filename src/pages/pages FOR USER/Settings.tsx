import { Bell, Globe, CreditCard, Shield, User } from 'lucide-react';

const Settings = () => {
  const settingsSections = [
    {
      title: 'Account Settings',
      icon: User,
      items: [
        { label: 'Personal Information', description: 'Update your name, email, and phone number', action: 'Edit' },
        { label: 'Password', description: 'Change your password', action: 'Update' },
        { label: 'Email Preferences', description: 'Manage email notifications', action: 'Configure' },
      ]
    },
    {
      title: 'Privacy & Security',
      icon: Shield,
      items: [
        { label: 'Two-Factor Authentication', description: 'Add an extra layer of security', action: 'Enable', toggle: true, enabled: false },
        { label: 'Login Activity', description: 'See where you are logged in', action: 'View' },
        { label: 'Data Privacy', description: 'Control your data and privacy settings', action: 'Manage' },
      ]
    },
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        { label: 'Push Notifications', description: 'Get alerts about your bookings', action: '', toggle: true, enabled: true },
        { label: 'Email Notifications', description: 'Receive booking confirmations via email', action: '', toggle: true, enabled: true },
        { label: 'SMS Notifications', description: 'Get text messages for important updates', action: '', toggle: true, enabled: false },
      ]
    },
    {
      title: 'Payment Methods',
      icon: CreditCard,
      items: [
        { label: 'Saved Cards', description: 'Manage your payment methods', action: 'Manage' },
        { label: 'Billing History', description: 'View your past transactions', action: 'View' },
        { label: 'Currency', description: 'USD - US Dollar', action: 'Change' },
      ]
    },
    {
      title: 'Preferences',
      icon: Globe,
      items: [
        { label: 'Language', description: 'English', action: 'Change' },
        { label: 'Time Zone', description: 'Pacific Time (PT)', action: 'Change' },
        { label: 'Dark Mode', description: 'Switch to dark theme', action: '', toggle: true, enabled: false },
      ]
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Manage your account settings and preferences</p>
      </div>

      <div className="space-y-6">
        {settingsSections.map((section, index) => {
          const Icon = section.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#1E3A8A]" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
                </div>
              </div>
              <div className="divide-y divide-gray-200">
                {section.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{item.label}</h3>
                      <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                    </div>
                    {item.toggle ? (
                      <button
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          item.enabled ? 'bg-[#1E3A8A]' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            item.enabled ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    ) : (
                      <button className="px-4 py-2 text-sm font-medium text-[#1E3A8A] bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                        {item.action}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-red-200 p-6">
        <h2 className="text-xl font-bold text-red-600 mb-2">Danger Zone</h2>
        <p className="text-sm text-gray-600 mb-4">Irreversible actions that affect your account</p>
        <div className="space-y-3">
          <button className="w-full px-4 py-2 text-sm font-medium text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-colors">
            Deactivate Account
          </button>
          <button className="w-full px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
