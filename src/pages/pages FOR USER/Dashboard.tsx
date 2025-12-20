import { TrendingUp, Calendar, MapPin, DollarSign } from 'lucide-react';

interface DashboardProps {
  onNewBooking?: () => void;
}

const Dashboard = ({ onNewBooking }: DashboardProps) => {
  const stats = [
    { label: 'Total Bookings', value: '12', change: '+3 this month', icon: Calendar, color: 'bg-blue-500' },
    { label: 'Completed Trips', value: '8', change: '+2 this month', icon: MapPin, color: 'bg-green-500' },
    { label: 'Total Spent', value: '$12,450', change: '+$2,340 this month', icon: DollarSign, color: 'bg-purple-500' },
    { label: 'Upcoming Trips', value: '4', change: 'Next: Dec 20', icon: TrendingUp, color: 'bg-orange-500' },
  ];

  const upcomingBookings = [
    { id: 1, property: 'Luxury Beach Villa', location: 'Bali, Indonesia', checkIn: '2024-12-20', checkOut: '2024-12-27', image: 'https://images.pexels.com/photos/1268871/pexels-photo-1268871.jpeg?auto=compress&cs=tinysrgb&w=400', status: 'Confirmed' },
    { id: 2, property: 'Mountain Retreat', location: 'Swiss Alps, Switzerland', checkIn: '2025-01-15', checkOut: '2025-01-22', image: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=400', status: 'Confirmed' },
    { id: 3, property: 'Urban Loft', location: 'New York, USA', checkIn: '2025-02-10', checkOut: '2025-02-14', image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=400', status: 'Pending' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Welcome back, Sarah!</h1>
        <p className="text-gray-600 mt-1">Here's what's happening with your travels</p>
      </div>

      <div className="flex justify-end">
        <button
          onClick={onNewBooking}
          className="px-6 py-2 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#1E40AF] transition-colors"
        >
          + New Booking
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-2">{stat.change}</p>
                </div>
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Upcoming Bookings</h2>
          <p className="text-sm text-gray-600 mt-1">Your next adventures await</p>
        </div>
        <div className="p-6 space-y-4">
          {upcomingBookings.map((booking) => (
            <div key={booking.id} className="flex gap-4 p-4 border border-gray-200 rounded-lg hover:border-[#1E3A8A] transition-colors">
              <img
                src={booking.image}
                alt={booking.property}
                className="w-24 h-24 object-cover rounded-lg"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">{booking.property}</h3>
                    <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                      <MapPin className="w-4 h-4" />
                      {booking.location}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    booking.status === 'Confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {booking.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
                  <span>Check-in: {booking.checkIn}</span>
                  <span>•</span>
                  <span>Check-out: {booking.checkOut}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
