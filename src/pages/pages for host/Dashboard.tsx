import { TrendingUp, Users, Calendar, DollarSign, Eye, Heart, MessageSquare } from 'lucide-react';

function Dashboard() {
  const stats = [
    { label: 'Total Earnings', value: '$12,450', change: '+12%', icon: DollarSign, color: 'bg-green-500' },
    { label: 'Active Bookings', value: '24', change: '+5%', icon: Calendar, color: 'bg-blue-500' },
    { label: 'Total Views', value: '1,234', change: '+18%', icon: Eye, color: 'bg-purple-500' },
    { label: 'Guest Reviews', value: '89', change: '+8%', icon: Heart, color: 'bg-pink-500' },
  ];

  const recentBookings = [
    { guest: 'John Smith', property: 'Sunset Villa', checkIn: '2024-01-15', status: 'Confirmed' },
    { guest: 'Sarah Johnson', property: 'Beach House', checkIn: '2024-01-18', status: 'Pending' },
    { guest: 'Mike Brown', property: 'Mountain Cabin', checkIn: '2024-01-20', status: 'Confirmed' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your properties.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp size={14} className="text-green-500" />
                  <span className="text-sm text-green-500 font-medium">{stat.change}</span>
                </div>
              </div>
              <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                <stat.icon size={24} className="text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Bookings</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Guest</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Property</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Check-in</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((booking, idx) => (
                  <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-900">{booking.guest}</td>
                    <td className="py-3 px-4 text-sm text-gray-900">{booking.property}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{booking.checkIn}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          booking.status === 'Confirmed'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 p-4 bg-[#1e40af] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors">
              <Calendar size={20} />
              <span className="font-medium">View Calendar</span>
            </button>
            <button className="w-full flex items-center gap-3 p-4 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition-colors">
              <MessageSquare size={20} />
              <span className="font-medium">Messages</span>
            </button>
            <button className="w-full flex items-center gap-3 p-4 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition-colors">
              <Users size={20} />
              <span className="font-medium">Guest Reviews</span>
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Property Performance</h2>
        <div className="h-64 flex items-center justify-center text-gray-500">
          Chart visualization would go here
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
