import { Calendar, MapPin, Users, DollarSign, Download, Eye, Loader } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getApiUrl } from '../../config/api';

interface BookingsProps {
  onNewBooking?: () => void;
}

interface Booking {
  id: string;
  bookingNumber: string;
  listing?: {
    title: string;
    thumbnail: string;
    location?: {
      address: string;
    };
  };
  checkIn: string;
  checkOut: string;
  guests: number;
  totalAmount: number;
  status: string;
  image?: string;
  property?: string;
  location?: string;
  bookingRef?: string;
  totalPrice?: number;
}

const Bookings = ({ onNewBooking }: BookingsProps) => {
  const navigate = useNavigate();
  const { token, user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBookings = async () => {
      if (!token || !user) {
        console.log('No token or user, skipping fetch');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const apiUrl = getApiUrl('/bookings/my-bookings');
        console.log('Fetching bookings from:', apiUrl);
        
        const res = await fetch(apiUrl, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        console.log('Response status:', res.status);
        
        if (res.ok) {
          const data = await res.json();
          console.log('Bookings data:', data);
          
          const bookingsList = data.data || data || [];
          const validBookings = Array.isArray(bookingsList) ? bookingsList : [];
          
          console.log('Valid bookings:', validBookings);
          setBookings(validBookings);
          
          if (validBookings.length === 0) {
            console.log('No bookings found, using mock data');
          }
        } else {
          const errorText = await res.text();
          console.error('Failed to load bookings:', res.status, errorText);
          setError(`Failed to load bookings: ${res.status}`);
        }
      } catch (err) {
        console.error('Error fetching bookings:', err);
        setError('Error loading bookings');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [token, user]);

  const mockBookings = [
    {
      id: '1',
      bookingNumber: 'BK-001',
      property: 'Luxury Beach Villa',
      location: 'Bali, Indonesia',
      checkIn: '2024-12-20',
      checkOut: '2024-12-27',
      guests: 4,
      totalAmount: 2450,
      status: 'Confirmed',
      image: 'https://images.pexels.com/photos/1268871/pexels-photo-1268871.jpeg?auto=compress&cs=tinysrgb&w=400',
      bookingRef: 'IRU-2024-001'
    },
    {
      id: '2',
      bookingNumber: 'BK-002',
      property: 'Mountain Retreat',
      location: 'Swiss Alps, Switzerland',
      checkIn: '2025-01-15',
      checkOut: '2025-01-22',
      guests: 2,
      totalAmount: 3200,
      status: 'Confirmed',
      image: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=400',
      bookingRef: 'IRU-2024-002'
    },
    {
      id: '3',
      bookingNumber: 'BK-003',
      property: 'Urban Loft',
      location: 'New York, USA',
      checkIn: '2025-02-10',
      checkOut: '2025-02-14',
      guests: 2,
      totalAmount: 1800,
      status: 'Pending',
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=400',
      bookingRef: 'IRU-2024-003'
    },
    {
      id: '4',
      bookingNumber: 'BK-004',
      property: 'Coastal Cottage',
      location: 'Santorini, Greece',
      checkIn: '2024-11-10',
      checkOut: '2024-11-17',
      guests: 3,
      totalAmount: 2100,
      status: 'Completed',
      image: 'https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg?auto=compress&cs=tinysrgb&w=400',
      bookingRef: 'IRU-2024-004'
    },
  ];

  if (loading) {
    return (
      <div className="px-4 sm:px-0 flex items-center justify-center min-h-screen">
        <Loader className="animate-spin text-[#1E3A8A]" size={40} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-4 sm:px-0">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  const displayBookings = bookings.length > 0 ? bookings : mockBookings;

  const getBookingImage = (booking: Booking) => {
    // Try different image sources in order of preference
    if (booking.image) return booking.image;
    if (booking.listing?.thumbnail) return booking.listing.thumbnail;
    return 'https://via.placeholder.com/400x300';
  };

  const getBookingProperty = (booking: Booking) => {
    if (booking.property) return booking.property;
    if (booking.listing?.title) return booking.listing.title;
    return 'Unknown Property';
  };

  const getBookingLocation = (booking: Booking) => {
    if (booking.location) return booking.location;
    if (booking.listing?.location?.address) return booking.listing.location.address;
    return 'Unknown Location';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Completed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 px-4 sm:px-0">
      <div className="flex items-center justify-between flex-col sm:flex-row gap-4 sm:gap-0">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">My Bookings</h1>
          <p className="text-gray-600 mt-1">Manage all your reservations</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Filter
          </button>
          <button
            onClick={() => (onNewBooking ? onNewBooking() : navigate('/listings'))}
            className="px-4 py-2 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#1E40AF] transition-colors"
          >
            New Booking
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {displayBookings.length === 0 ? (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
            <p className="text-gray-600">No bookings yet</p>
          </div>
        ) : (
          displayBookings.map(booking => (
            <div key={booking.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row">
                <img
                  src={getBookingImage(booking)}
                  alt={getBookingProperty(booking)}
                  className="w-full md:w-64 h-32 sm:h-40 md:h-48 object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x300';
                  }}
                />
                <div className="flex-1 p-3 sm:p-4 md:p-6">
                  <div className="flex items-start justify-between mb-4 flex-col sm:flex-row gap-2 sm:gap-4">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-900 truncate">{getBookingProperty(booking)}</h3>
                      <p className="text-xs sm:text-sm text-gray-600 flex items-center gap-1 mt-1 truncate">
                        <MapPin className="w-3 sm:w-4 h-3 sm:h-4 flex-shrink-0" />
                        <span className="truncate">{getBookingLocation(booking)}</span>
                      </p>
                      <p className="text-xs text-gray-500 mt-2 truncate">Ref: {booking.bookingNumber || booking.bookingRef}</p>
                    </div>
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-semibold border flex-shrink-0 ${getStatusColor(booking.status)}`}>
                      {booking.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 mb-4">
                    <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 min-w-0">
                      <Calendar className="w-3 sm:w-4 h-3 sm:h-4 text-[#1E3A8A] flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs text-gray-500">Check-in</p>
                        <p className="font-medium text-xs sm:text-sm truncate">{booking.checkIn}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 min-w-0">
                      <Calendar className="w-3 sm:w-4 h-3 sm:h-4 text-[#1E3A8A] flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs text-gray-500">Check-out</p>
                        <p className="font-medium text-xs sm:text-sm truncate">{booking.checkOut}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 min-w-0">
                      <Users className="w-3 sm:w-4 h-3 sm:h-4 text-[#1E3A8A] flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs text-gray-500">Guests</p>
                        <p className="font-medium text-xs sm:text-sm">{booking.guests} {booking.guests === 1 ? 'Guest' : 'Guests'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 min-w-0">
                      <DollarSign className="w-3 sm:w-4 h-3 sm:h-4 text-[#1E3A8A] flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs text-gray-500">Total</p>
                        <p className="font-medium text-xs sm:text-sm truncate">${booking.totalAmount}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-1 sm:gap-2 pt-3 sm:pt-4 border-t border-gray-200 flex-wrap">
                    <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-medium text-[#1E3A8A] bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                      <Eye className="w-3 sm:w-4 h-3 sm:h-4" />
                      <span className="hidden sm:inline">View Details</span>
                      <span className="sm:hidden">View</span>
                    </button>
                    <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                      <Download className="w-3 sm:w-4 h-3 sm:h-4" />
                      <span className="hidden sm:inline">Download Invoice</span>
                      <span className="sm:hidden">Invoice</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Bookings;
