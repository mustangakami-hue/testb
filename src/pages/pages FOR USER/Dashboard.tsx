import { TrendingUp, Calendar, MapPin, DollarSign, Loader } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getApiUrl } from '../../config/api';

interface DashboardProps {
  onNewBooking?: () => void;
}

interface BookingData {
  id: string;
  status: string;
  totalAmount: number;
  checkIn: string;
  checkOut: string;
  listing?: {
    title: string;
    thumbnail?: string;
    location?: {
      address: string;
    };
  };
}

const Dashboard = ({ onNewBooking }: DashboardProps) => {
  const { token, user } = useAuth();
  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [stats, setStats] = useState({
    totalBookings: 0,
    completedTrips: 0,
    totalSpent: 0,
    upcomingTrips: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!token || !user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await fetch(getApiUrl('/bookings/my-bookings'), {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (res.ok) {
          const data = await res.json();
          const bookingsList: BookingData[] = data.data || data || [];
          const list = Array.isArray(bookingsList) ? bookingsList : [];
          setBookings(list);

          // Calculate stats
          const completed = list.filter((b: BookingData) => b.status === 'COMPLETED').length;
          const upcoming = list.filter((b: BookingData) => b.status === 'CONFIRMED' || b.status === 'PENDING').length;
          const total = list.reduce((sum: number, b: BookingData) => sum + (b.totalAmount || 0), 0);

          setStats({
            totalBookings: list.length,
            completedTrips: completed,
            totalSpent: total,
            upcomingTrips: upcoming
          });
        } else {
          setError('Failed to load dashboard data');
        }
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Error loading dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token, user]);

  const mockStats = [
    { label: 'Total Bookings', value: '12', change: '+3 this month', icon: Calendar, color: 'bg-blue-500' },
    { label: 'Completed Trips', value: '8', change: '+2 this month', icon: MapPin, color: 'bg-green-500' },
    { label: 'Total Spent', value: '$12,450', change: '+$2,340 this month', icon: DollarSign, color: 'bg-purple-500' },
    { label: 'Upcoming Trips', value: '4', change: 'Next: Dec 20', icon: TrendingUp, color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="px-4 sm:px-0">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Welcome back, {user?.firstName || 'Guest'}!</h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">Here's what's happening with your travels</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader className="animate-spin text-[#1E3A8A]" size={40} />
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      ) : (
        <>
          <div className="flex justify-end px-4 sm:px-0">
            <button
              onClick={onNewBooking}
              className="px-4 sm:px-6 py-2 text-xs sm:text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#1E40AF] transition-colors whitespace-nowrap"
            >
              + New Booking
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 px-4 sm:px-0">
            {mockStats.map((stat, index) => {
              const Icon = stat.icon;
              const value = (() => {
                if (stat.label === 'Total Bookings') return stats.totalBookings;
                if (stat.label === 'Completed Trips') return stats.completedTrips;
                if (stat.label === 'Total Spent') return `$${stats.totalSpent.toLocaleString()}`;
                if (stat.label === 'Upcoming Trips') return stats.upcomingTrips;
                return stat.value;
              })();
              return (
                <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm text-gray-600 font-medium truncate">{stat.label}</p>
                      <p className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-gray-900 mt-1 sm:mt-2 truncate">{value}</p>
                      <p className="text-xs text-gray-500 mt-1 sm:mt-2 truncate">{stat.change}</p>
                    </div>
                    <div className={`${stat.color} w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 mx-4 sm:mx-0">
            <div className="p-4 sm:p-6 border-b border-gray-200">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">Upcoming Bookings</h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">Your next adventures await</p>
            </div>
            <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
              {bookings.filter(b => b.status === 'CONFIRMED' || b.status === 'PENDING').slice(0, 5).map((booking) => (
                <div key={booking.id} className="flex gap-2 sm:gap-4 p-3 sm:p-4 border border-gray-200 rounded-lg hover:border-[#1E3A8A] transition-colors overflow-hidden">
                  <img
                    src={booking.listing?.thumbnail || 'https://via.placeholder.com/100'}
                    alt={booking.listing?.title}
                    className="w-16 h-16 sm:w-24 sm:h-24 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-sm sm:text-base text-gray-900 truncate">{booking.listing?.title}</h3>
                        <p className="text-xs sm:text-sm text-gray-600 flex items-center gap-1 mt-1 truncate">
                          <MapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                          <span className="truncate">{booking.listing?.location?.address}</span>
                        </p>
                      </div>
                      <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${
                        booking.status === 'CONFIRMED' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-4 mt-2 sm:mt-3 text-xs sm:text-sm text-gray-600">
                      <span className="truncate">Check-in: {new Date(booking.checkIn).toLocaleDateString()}</span>
                      <span className="hidden sm:inline">•</span>
                      <span className="truncate">Check-out: {new Date(booking.checkOut).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
