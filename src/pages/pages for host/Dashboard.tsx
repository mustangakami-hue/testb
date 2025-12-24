import { TrendingUp, Users, Calendar, Eye, Heart, MessageSquare, Loader } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getApiUrl } from '../../config/api';

interface APIBooking {
  id: string;
  totalPrice?: number;
  amount?: number;
  guestName?: string;
  guest?: { name: string };
  user?: { name: string };
  guestEmail?: string;
  propertyName?: string;
  property?: { name: string };
  listing?: { name?: string; title?: string };
  listingTitle?: string;
  checkInDate?: string;
  checkinDate?: string;
  check_in_date?: string;
  startDate?: string;
  fromDate?: string;
  dateFrom?: string;
  createdAt?: string;
  status?: string;
  bookingStatus?: string;
}

interface APIListing {
  id: string;
  name?: string;
  reviews?: Array<{ rating: number }>;
}

interface BookingData {
  id: string;
  guestName: string;
  propertyName: string;
  checkInDate: string;
  status: string;
}

interface StatsData {
  totalEarnings: number;
  activeBookings: number;
  totalProperties: number;
  averageRating: number;
}

function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<StatsData | null>(null);
  const [recentBookings, setRecentBookings] = useState<BookingData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.id) return;

    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        const token = localStorage.getItem('token') || localStorage.getItem('authToken');

        // Fetch bookings for this host
        const bookingsResponse = await fetch(getApiUrl('/bookings/host-bookings'), {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        // Fetch listings for this host
        const listingsResponse = await fetch(getApiUrl('/listings/host'), {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        const bookingsData = bookingsResponse.ok ? await bookingsResponse.json() : [];
        const listingsData = listingsResponse.ok ? await listingsResponse.json() : [];

        console.log('Bookings API Response:', bookingsData);
        console.log('Listings API Response:', listingsData);

        // Get bookings array from various possible response structures
        const bookingsArray: APIBooking[] = Array.isArray(bookingsData) ? bookingsData : bookingsData?.data || bookingsData?.bookings || [];
        const listingsArray: APIListing[] = Array.isArray(listingsData) ? listingsData : listingsData?.data || listingsData?.listings || [];

        console.log('Bookings Array:', bookingsArray);
        console.log('Listings Array:', listingsArray);

        // Calculate stats
        const totalBookings = bookingsArray.length;
        const totalProperties = listingsArray.length;

        // Calculate total earnings from bookings
        const totalEarnings = bookingsArray.reduce((sum: number, booking: APIBooking) => sum + (booking.totalPrice || booking.amount || 0), 0);

        // Calculate average rating
        const allRatings = listingsArray.flatMap((listing: APIListing) => listing.reviews?.map((r) => r.rating) || []);
        const averageRating = allRatings.length > 0 ? (allRatings.reduce((a: number, b: number) => a + b, 0) / allRatings.length).toFixed(1) : '0';

        console.log('Total Bookings:', totalBookings, 'Total Properties:', totalProperties, 'Total Earnings:', totalEarnings);

        setStats({
          totalEarnings,
          activeBookings: totalBookings,
          totalProperties,
          averageRating: parseFloat(averageRating as string),
        });

        // Set recent bookings (limit to 5)
        const recentList = bookingsArray
          .slice(0, 5)
          .map((booking: APIBooking) => {
            // Log the booking object to help debug field names
            console.log('Full Booking object:', JSON.stringify(booking, null, 2));
            console.log('Booking keys:', Object.keys(booking));
            
            const guestName = booking.guestName || booking.guest?.name || booking.user?.name || booking.guestEmail || 'Guest';
            const propertyName = booking.propertyName || booking.property?.name || booking.listing?.title || booking.listing?.name || booking.listingTitle || 'Property';
            
            // Try multiple possible date field names
            let checkInDate = 'N/A';
            const dateString = booking.checkInDate || booking.checkinDate || booking.check_in_date || booking.startDate || booking.fromDate || booking.dateFrom;
            
            console.log('Checking date fields - checkInDate:', booking.checkInDate, 'startDate:', booking.startDate, 'dateFrom:', booking.dateFrom, 'resolved dateString:', dateString);
            
            if (dateString) {
              try {
                checkInDate = new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
              } catch (e) {
                console.error('Error parsing date:', dateString, e);
                checkInDate = dateString; // fallback to raw string
              }
            }
            
            const status = booking.status || booking.bookingStatus || 'Pending';
            
            return {
              id: booking.id || 'unknown',
              guestName,
              propertyName,
              checkInDate,
              status,
            };
          });

        console.log('Recent Bookings List:', recentList);
        setRecentBookings(recentList);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user?.id]);

  const statsCards = stats ? [
    { label: 'Active Bookings', value: stats.activeBookings.toString(), change: '+5%', icon: Calendar, color: 'bg-blue-500' },
    { label: 'Properties', value: stats.totalProperties.toString(), change: '+2%', icon: Eye, color: 'bg-purple-500' },
    { label: 'Avg Rating', value: stats.averageRating.toString(), change: '+8%', icon: Heart, color: 'bg-pink-500' },
  ] : [];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your properties.</p>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-12">
          <Loader size={40} className="text-blue-500 animate-spin" />
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          {error}
        </div>
      )}

      {!loading && statsCards.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsCards.map((stat) => (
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
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Bookings</h2>
          {recentBookings.length === 0 ? (
            <p className="text-gray-500 py-8 text-center">No bookings yet</p>
          ) : (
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
                  {recentBookings.map((booking) => (
                    <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-900">{booking.guestName}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{booking.propertyName}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{booking.checkInDate}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                            booking.status === 'Confirmed'
                              ? 'bg-green-100 text-green-700'
                              : booking.status === 'Pending'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-gray-100 text-gray-700'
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
          )}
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
