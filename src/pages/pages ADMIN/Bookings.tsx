import { Filter, Download } from 'lucide-react';

export default function Bookings() {
  const bookings = [
    {
      id: 'BK-001',
      property: 'Luxury Villa Bali',
      guest: 'John Smith',
      checkIn: '2024-01-15',
      checkOut: '2024-01-20',
      amount: '$2,250',
      status: 'Confirmed',
    },
    {
      id: 'BK-002',
      property: 'Beach House Miami',
      guest: 'Sarah Johnson',
      checkIn: '2024-01-16',
      checkOut: '2024-01-22',
      amount: '$2,280',
      status: 'Pending',
    },
    {
      id: 'BK-003',
      property: 'Mountain Cabin Aspen',
      guest: 'Mike Davis',
      checkIn: '2024-01-17',
      checkOut: '2024-01-24',
      amount: '$3,640',
      status: 'Confirmed',
    },
    {
      id: 'BK-004',
      property: 'City Loft NYC',
      guest: 'Emma Wilson',
      checkIn: '2024-01-18',
      checkOut: '2024-01-21',
      amount: '$870',
      status: 'Confirmed',
    },
    {
      id: 'BK-005',
      property: 'Desert Oasis Dubai',
      guest: 'Ahmed Hassan',
      checkIn: '2024-01-19',
      checkOut: '2024-01-26',
      amount: '$4,760',
      status: 'Cancelled',
    },
    {
      id: 'BK-006',
      property: 'Coastal Villa Greece',
      guest: 'Sophie Martin',
      checkIn: '2024-01-20',
      checkOut: '2024-01-27',
      amount: '$3,850',
      status: 'Confirmed',
    },
    {
      id: 'BK-007',
      property: 'Luxury Villa Bali',
      guest: 'David Lee',
      checkIn: '2024-01-22',
      checkOut: '2024-01-28',
      amount: '$2,700',
      status: 'Pending',
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 lg:mb-8 gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Bookings</h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">Manage all reservations</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium">
            <Filter size={20} />
            <span className="hidden sm:inline">Filter</span>
          </button>
          <button className="flex items-center gap-2 bg-[#1E40AF] text-white px-4 py-2 rounded-lg hover:bg-[#1E3A8A] transition-colors font-medium">
            <Download size={20} />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm mb-2">Total Bookings</p>
          <h3 className="text-3xl font-bold text-gray-900">856</h3>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm mb-2">Confirmed</p>
          <h3 className="text-3xl font-bold text-green-600">654</h3>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm mb-2">Pending</p>
          <h3 className="text-3xl font-bold text-yellow-600">145</h3>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm mb-2">Cancelled</p>
          <h3 className="text-3xl font-bold text-red-600">57</h3>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Booking ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Property
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Guest
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Check-in
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Check-out
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {bookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{booking.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{booking.property}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{booking.guest}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{booking.checkIn}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{booking.checkOut}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">{booking.amount}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                        booking.status === 'Confirmed'
                          ? 'bg-green-100 text-green-800'
                          : booking.status === 'Pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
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
