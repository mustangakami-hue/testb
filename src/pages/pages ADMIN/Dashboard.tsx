import { TrendingUp, TrendingDown } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { label: 'Total Properties', value: '1,234', change: '+12%', trend: 'up' },
    { label: 'Active Bookings', value: '856', change: '+8%', trend: 'up' },
    { label: 'Total Users', value: '45,678', change: '+15%', trend: 'up' },
    { label: 'Revenue', value: '$892,450', change: '-3%', trend: 'down' },
  ];

  const recentBookings = [
    { id: 1, property: 'Luxury Villa Bali', guest: 'John Smith', checkIn: '2024-01-15', status: 'Confirmed' },
    { id: 2, property: 'Beach House Miami', guest: 'Sarah Johnson', checkIn: '2024-01-16', status: 'Pending' },
    { id: 3, property: 'Mountain Cabin Aspen', guest: 'Mike Davis', checkIn: '2024-01-17', status: 'Confirmed' },
    { id: 4, property: 'City Loft NYC', guest: 'Emma Wilson', checkIn: '2024-01-18', status: 'Confirmed' },
    { id: 5, property: 'Desert Oasis Dubai', guest: 'Ahmed Hassan', checkIn: '2024-01-19', status: 'Cancelled' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back, Super Admin</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
            <div className="flex items-end justify-between">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">{stat.value}</h3>
              <div className={`flex items-center gap-1 text-sm font-semibold ${
                stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                {stat.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold mb-4">Revenue Overview</h2>
          <div className="h-64 flex items-end justify-between gap-2">
            {[65, 45, 78, 52, 88, 67, 92, 58, 75, 82, 69, 95].map((height, i) => (
              <div key={i} className="flex-1 bg-[#1E40AF] rounded-t-lg opacity-80 hover:opacity-100 transition-opacity" style={{ height: `${height}%` }}></div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
            <span>Jul</span>
            <span>Aug</span>
            <span>Sep</span>
            <span>Oct</span>
            <span>Nov</span>
            <span>Dec</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold mb-4">Quick Stats</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Occupancy Rate</span>
                <span className="font-semibold">78%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-[#1E40AF] h-2 rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Customer Satisfaction</span>
                <span className="font-semibold">92%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Response Time</span>
                <span className="font-semibold">65%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold">Recent Bookings</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Property</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Guest</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Check-in</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentBookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{booking.property}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{booking.guest}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{booking.checkIn}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                      booking.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                      booking.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
