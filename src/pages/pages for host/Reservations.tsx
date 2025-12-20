import { Calendar, User, MapPin, DollarSign, Check, X, Clock } from 'lucide-react';

function Reservations() {
  const reservations = [
    {
      id: 1,
      guest: 'John Smith',
      property: 'Sunset Villa',
      location: 'Bali, Indonesia',
      checkIn: '2024-01-15',
      checkOut: '2024-01-20',
      nights: 5,
      amount: 1250,
      status: 'Confirmed',
    },
    {
      id: 2,
      guest: 'Sarah Johnson',
      property: 'Beach House',
      location: 'Maldives',
      checkIn: '2024-01-18',
      checkOut: '2024-01-25',
      nights: 7,
      amount: 3150,
      status: 'Pending',
    },
    {
      id: 3,
      guest: 'Mike Brown',
      property: 'Mountain Cabin',
      location: 'Swiss Alps',
      checkIn: '2024-01-20',
      checkOut: '2024-01-27',
      nights: 7,
      amount: 2240,
      status: 'Confirmed',
    },
    {
      id: 4,
      guest: 'Emily Davis',
      property: 'City Loft',
      location: 'New York, USA',
      checkIn: '2024-01-22',
      checkOut: '2024-01-26',
      nights: 4,
      amount: 720,
      status: 'Pending',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-green-100 text-green-700';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'Cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reservations</h1>
          <p className="text-gray-600 mt-1">Manage your bookings and guest stays</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
            Filter
          </button>
          <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Check size={24} className="text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Confirmed</p>
              <p className="text-2xl font-bold text-gray-900">18</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock size={24} className="text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">6</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <X size={24} className="text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Cancelled</p>
              <p className="text-2xl font-bold text-gray-900">2</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Guest</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Property</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Check-in</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Check-out</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Nights</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Amount</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Status</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((reservation) => (
                <tr key={reservation.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#1e40af] rounded-full flex items-center justify-center">
                        <User size={20} className="text-white" />
                      </div>
                      <span className="font-medium text-gray-900">{reservation.guest}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-medium text-gray-900">{reservation.property}</p>
                      <div className="flex items-center gap-1 text-gray-500 text-sm">
                        <MapPin size={14} />
                        <span>{reservation.location}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-gray-400" />
                      <span className="text-sm text-gray-900">{reservation.checkIn}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-gray-400" />
                      <span className="text-sm text-gray-900">{reservation.checkOut}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-900">{reservation.nights}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-1">
                      <DollarSign size={16} className="text-[#1e40af]" />
                      <span className="font-semibold text-gray-900">{reservation.amount}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(reservation.status)}`}>
                      {reservation.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex gap-2">
                      <button className="px-3 py-1 text-sm bg-[#1e40af] text-white rounded hover:bg-[#1e3a8a] transition-colors">
                        View
                      </button>
                      {reservation.status === 'Pending' && (
                        <button className="px-3 py-1 text-sm bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors">
                          Accept
                        </button>
                      )}
                    </div>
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

export default Reservations;
