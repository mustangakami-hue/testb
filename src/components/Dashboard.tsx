import { DollarSign, Calendar, Home, Users, TrendingUp, TrendingDown } from 'lucide-react';
import { stats, revenueData, bookings, properties } from '../data/mockData';

export default function Dashboard() {
  const statCards = [
    {
      title: 'Total Revenue',
      value: `$${(stats.totalRevenue / 1000).toFixed(1)}K`,
      change: stats.revenueChange,
      icon: DollarSign,
      color: 'bg-gradient-to-br from-emerald-500 to-emerald-600',
    },
    {
      title: 'Total Bookings',
      value: stats.totalBookings.toLocaleString(),
      change: stats.bookingsChange,
      icon: Calendar,
      color: 'bg-gradient-to-br from-blue-500 to-blue-600',
    },
    {
      title: 'Active Properties',
      value: stats.activeProperties.toLocaleString(),
      change: stats.propertiesChange,
      icon: Home,
      color: 'bg-gradient-to-br from-amber-500 to-amber-600',
    },
    {
      title: 'Total Users',
      value: stats.totalUsers.toLocaleString(),
      change: stats.usersChange,
      icon: Users,
      color: 'bg-gradient-to-br from-cyan-500 to-cyan-600',
    },
  ];

  const maxRevenue = Math.max(...revenueData.map((d) => d.revenue));

  const recentBookings = bookings.slice(0, 5);
  const topProperties = properties.slice(0, 4);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          const isPositive = stat.change > 0;
          return (
            <div key={stat.title} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className={`flex items-center gap-1 text-sm font-semibold ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
                    {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    <span>{Math.abs(stat.change)}%</span>
                  </div>
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Revenue Overview</h3>
          <div className="space-y-4">
            {revenueData.map((data) => {
              const percentage = (data.revenue / maxRevenue) * 100;
              return (
                <div key={data.month}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-600">{data.month}</span>
                    <span className="text-sm font-bold text-gray-900">${(data.revenue / 1000).toFixed(0)}K</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Top Properties</h3>
          <div className="space-y-4">
            {topProperties.map((property, index) => (
              <div key={property.id} className="flex items-center gap-3">
                <div className="relative">
                  <img src={property.image} alt={property.title} className="w-12 h-12 rounded-lg object-cover" />
                  <div className="absolute -top-1 -left-1 w-5 h-5 bg-cyan-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {index + 1}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">{property.title}</p>
                  <p className="text-xs text-gray-500">${(property.revenue / 1000).toFixed(1)}K revenue</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Recent Bookings</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Property</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Guest</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Check In</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Check Out</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Amount</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((booking) => (
                <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-4 text-sm font-medium text-gray-900">{booking.property}</td>
                  <td className="py-4 px-4 text-sm text-gray-600">{booking.guest}</td>
                  <td className="py-4 px-4 text-sm text-gray-600">{booking.checkIn}</td>
                  <td className="py-4 px-4 text-sm text-gray-600">{booking.checkOut}</td>
                  <td className="py-4 px-4 text-sm font-semibold text-gray-900">${booking.amount.toLocaleString()}</td>
                  <td className="py-4 px-4">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                        booking.status === 'confirmed'
                          ? 'bg-emerald-100 text-emerald-700'
                          : booking.status === 'pending'
                          ? 'bg-amber-100 text-amber-700'
                          : booking.status === 'completed'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-red-100 text-red-700'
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
    </div>
  );
}
