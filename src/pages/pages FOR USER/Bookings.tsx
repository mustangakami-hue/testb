import { Calendar, MapPin, Users, DollarSign, Download, Eye } from 'lucide-react';

interface BookingsProps {
  onNewBooking?: () => void;
}

const Bookings = ({ onNewBooking }: BookingsProps) => {
  const bookings = [
    {
      id: 1,
      property: 'Luxury Beach Villa',
      location: 'Bali, Indonesia',
      checkIn: '2024-12-20',
      checkOut: '2024-12-27',
      guests: 4,
      nights: 7,
      totalPrice: 2450,
      status: 'Confirmed',
      image: 'https://images.pexels.com/photos/1268871/pexels-photo-1268871.jpeg?auto=compress&cs=tinysrgb&w=400',
      bookingRef: 'IRU-2024-001'
    },
    {
      id: 2,
      property: 'Mountain Retreat',
      location: 'Swiss Alps, Switzerland',
      checkIn: '2025-01-15',
      checkOut: '2025-01-22',
      guests: 2,
      nights: 7,
      totalPrice: 3200,
      status: 'Confirmed',
      image: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=400',
      bookingRef: 'IRU-2024-002'
    },
    {
      id: 3,
      property: 'Urban Loft',
      location: 'New York, USA',
      checkIn: '2025-02-10',
      checkOut: '2025-02-14',
      guests: 2,
      nights: 4,
      totalPrice: 1800,
      status: 'Pending',
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=400',
      bookingRef: 'IRU-2024-003'
    },
    {
      id: 4,
      property: 'Coastal Cottage',
      location: 'Santorini, Greece',
      checkIn: '2024-11-10',
      checkOut: '2024-11-17',
      guests: 3,
      nights: 7,
      totalPrice: 2100,
      status: 'Completed',
      image: 'https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg?auto=compress&cs=tinysrgb&w=400',
      bookingRef: 'IRU-2024-004'
    },
  ];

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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
          <p className="text-gray-600 mt-1">Manage all your reservations</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Filter
          </button>
          <button
            onClick={onNewBooking}
            className="px-4 py-2 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#1E40AF] transition-colors"
          >
            New Booking
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {bookings.map((booking) => (
          <div key={booking.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row">
              <img
                src={booking.image}
                alt={booking.property}
                className="w-full md:w-64 h-48 object-cover"
              />
              <div className="flex-1 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{booking.property}</h3>
                    <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                      <MapPin className="w-4 h-4" />
                      {booking.location}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">Ref: {booking.bookingRef}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(booking.status)}`}>
                    {booking.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4 text-[#1E3A8A]" />
                    <div>
                      <p className="text-xs text-gray-500">Check-in</p>
                      <p className="font-medium">{booking.checkIn}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4 text-[#1E3A8A]" />
                    <div>
                      <p className="text-xs text-gray-500">Check-out</p>
                      <p className="font-medium">{booking.checkOut}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="w-4 h-4 text-[#1E3A8A]" />
                    <div>
                      <p className="text-xs text-gray-500">Guests</p>
                      <p className="font-medium">{booking.guests} Guests</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <DollarSign className="w-4 h-4 text-[#1E3A8A]" />
                    <div>
                      <p className="text-xs text-gray-500">Total</p>
                      <p className="font-medium">${booking.totalPrice}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t border-gray-200">
                  <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#1E3A8A] bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                    <Eye className="w-4 h-4" />
                    View Details
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <Download className="w-4 h-4" />
                    Download Invoice
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bookings;
