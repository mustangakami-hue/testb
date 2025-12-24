import { Calendar, MapPin, Users, DollarSign, CheckCircle, XCircle, Clock, Loader } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getApiUrl } from '../../config/api';

interface HostBooking {
  id: string;
  bookingNumber: string;
  status: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalAmount: number;
  listing?: {
    title: string;
    thumbnail?: string;
    thumbnailUrl?: string;
    images?: string[];
    location?: {
      address: string;
    };
  };
  guest?: {
    firstName: string;
    lastName: string;
  };
}

function Bookings() {
  const { token, user } = useAuth();
  const [bookings, setBookings] = useState<HostBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch host bookings from API
  useEffect(() => {
    const fetchBookings = async () => {
      if (!token || !user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await fetch(getApiUrl('/bookings/host-bookings'), {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (res.ok) {
          const data = await res.json();
          const bookingsList = data.data || data || [];
          setBookings(Array.isArray(bookingsList) ? bookingsList : []);
        } else {
          setError('Failed to load bookings');
        }
      } catch (err) {
        console.error('Error fetching bookings:', err);
        setError('Error loading bookings');
        setBookings([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [token, user]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return <CheckCircle size={16} className="text-green-500" />;
      case 'Pending':
        return <Clock size={16} className="text-yellow-500" />;
      case 'Completed':
        return <CheckCircle size={16} className="text-blue-500" />;
      case 'Cancelled':
        return <XCircle size={16} className="text-red-500" />;
      default:
        return <Clock size={16} className="text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-green-100 text-green-700';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'Completed':
        return 'bg-blue-100 text-blue-700';
      case 'Cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="p-4 sm:p-6 flex items-center justify-center min-h-screen">
        <Loader className="animate-spin text-[#1e40af]" size={40} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 sm:p-6">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <div className="flex items-center justify-between flex-col sm:flex-row gap-4 sm:gap-0">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Bookings</h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">Manage your reservations</p>
        </div>
        <button className="px-6 py-3 bg-[#1e40af] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors font-medium">
          Export Bookings
        </button>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
          <p className="text-gray-600">No bookings yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {bookings.map((booking) => (
            <div key={booking.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <img 
                  src={
                    booking.listing?.thumbnail || 
                    booking.listing?.thumbnailUrl || 
                    booking.listing?.images?.[0] || 
                    'https://via.placeholder.com/400x300?text=No+Image'
                  } 
                  alt={booking.listing?.title || 'Listing'} 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute top-3 right-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(booking.status)}`}>
                    {getStatusIcon(booking.status)}
                    {booking.status}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-900">{booking.listing?.title || 'Unknown'}</h3>
                
                <div className="flex items-center gap-1 text-gray-600 mt-2">
                  <MapPin size={16} />
                  <span className="text-sm">{booking.listing?.location?.address || 'Address not available'}</span>
                </div>

                <div className="flex items-center gap-1 text-gray-600 mt-2">
                  <Users size={16} />
                  <span className="text-sm">{booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}</span>
                </div>

                <div className="flex items-center gap-1 text-gray-600 mt-2">
                  <Calendar size={16} />
                  <span className="text-sm">
                    {new Date(booking.checkIn).toLocaleDateString()} - {new Date(booking.checkOut).toLocaleDateString()}
                  </span>
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-1">
                    <DollarSign size={16} className="text-[#1e40af]" />
                    <span className="text-lg font-bold text-gray-900">${booking.totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="text-sm text-gray-500">Total</div>
                </div>

                <div className="flex items-center gap-2 mt-4">
                  <button className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
                    View Details
                  </button>
                  <button className="flex-1 px-3 py-2 bg-[#1e40af] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors text-sm font-medium">
                    Message Guest
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Bookings;
