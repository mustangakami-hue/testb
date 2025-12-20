import { TrendingUp, Users, Home, DollarSign } from 'lucide-react';

export default function Analytics() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600 mt-1">Platform insights and statistics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="text-[#1E40AF]" size={24} />
            </div>
            <TrendingUp className="text-green-500" size={20} />
          </div>
          <p className="text-gray-600 text-sm mb-1">Total Users</p>
          <h3 className="text-2xl font-bold text-gray-900">45,678</h3>
          <p className="text-green-600 text-sm mt-2">+15.3% this month</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Home className="text-green-600" size={24} />
            </div>
            <TrendingUp className="text-green-500" size={20} />
          </div>
          <p className="text-gray-600 text-sm mb-1">Active Properties</p>
          <h3 className="text-2xl font-bold text-gray-900">1,234</h3>
          <p className="text-green-600 text-sm mt-2">+8.2% this month</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <DollarSign className="text-yellow-600" size={24} />
            </div>
            <TrendingUp className="text-green-500" size={20} />
          </div>
          <p className="text-gray-600 text-sm mb-1">Revenue</p>
          <h3 className="text-2xl font-bold text-gray-900">$892K</h3>
          <p className="text-green-600 text-sm mt-2">+12.5% this month</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📅</span>
            </div>
            <TrendingUp className="text-green-500" size={20} />
          </div>
          <p className="text-gray-600 text-sm mb-1">Bookings</p>
          <h3 className="text-2xl font-bold text-gray-900">856</h3>
          <p className="text-green-600 text-sm mt-2">+18.7% this month</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold mb-6">User Growth</h3>
          <div className="h-64 flex items-end justify-between gap-2">
            {[45, 52, 48, 65, 58, 72, 68, 85, 78, 92, 88, 95].map((height, i) => (
              <div key={i} className="flex-1">
                <div
                  className="bg-gradient-to-t from-[#1E40AF] to-blue-400 rounded-t-lg hover:opacity-80 transition-opacity"
                  style={{ height: `${height}%` }}
                ></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month) => (
              <span key={month}>{month}</span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold mb-6">Booking Trends</h3>
          <div className="h-64 flex items-end justify-between gap-2">
            {[52, 48, 65, 58, 72, 68, 85, 78, 92, 88, 82, 90].map((height, i) => (
              <div key={i} className="flex-1">
                <div
                  className="bg-gradient-to-t from-green-600 to-green-400 rounded-t-lg hover:opacity-80 transition-opacity"
                  style={{ height: `${height}%` }}
                ></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month) => (
              <span key={month}>{month}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold mb-6">Top Performing Properties</h3>
          <div className="space-y-4">
            {[
              { name: 'Coastal Villa Greece', revenue: '$85,420', bookings: 203 },
              { name: 'Luxury Villa Bali', revenue: '$67,250', bookings: 145 },
              { name: 'Desert Oasis Dubai', revenue: '$52,680', bookings: 76 },
              { name: 'Beach House Miami', revenue: '$50,160', bookings: 132 },
              { name: 'Mountain Cabin Aspen', revenue: '$48,960', bookings: 98 },
            ].map((property, i) => (
              <div key={i} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">{property.name}</p>
                  <p className="text-sm text-gray-600">{property.bookings} bookings</p>
                </div>
                <span className="font-bold text-[#1E40AF]">{property.revenue}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold mb-6">Geographic Distribution</h3>
          <div className="space-y-4">
            {[
              { region: 'North America', percentage: 42 },
              { region: 'Europe', percentage: 28 },
              { region: 'Asia', percentage: 18 },
              { region: 'Middle East', percentage: 8 },
              { region: 'Other', percentage: 4 },
            ].map((region, i) => (
              <div key={i}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">{region.region}</span>
                  <span className="text-sm font-semibold text-gray-900">{region.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-[#1E40AF] h-2 rounded-full"
                    style={{ width: `${region.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
