import { Calendar, DollarSign, User, Home, CheckCircle, Clock, XCircle, Filter } from 'lucide-react';
import { bookings } from '../data/mockData';
import { useState } from 'react';

export default function Bookings() {
  const [filter, setFilter] = useState<'all' | 'confirmed' | 'pending' | 'cancelled' | 'completed'>('all');

  const filteredBookings = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);

  const totalRevenue = bookings.reduce((sum, b) => (b.status !== 'cancelled' ? sum + b.amount : sum), 0);
  const confirmedCount = bookings.filter((b) => b.status === 'confirmed').length;
  const pendingCount = bookings.filter((b) => b.status === 'pending').length;
  const completedCount = bookings.filter((b) => b.status === 'completed').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Bookings Management</h2>
          <p className="text-gray-600 mt-1">Track and manage all reservations</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-8 h-8 opacity-80" />
          </div>
          <p className="text-sm opacity-90 mb-1">Confirmed</p>
          <p className="text-3xl font-bold">{confirmedCount}</p>
        </div>

        <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8 opacity-80" />
          </div>
          <p className="text-sm opacity-90 mb-1">Pending</p>
          <p className="text-3xl font-bold">{pendingCount}</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-8 h-8 opacity-80" />
          </div>
          <p className="text-sm opacity-90 mb-1">Completed</p>
          <p className="text-3xl font-bold">{completedCount}</p>
        </div>

        <div className="bg-gradient-to-br from-slate-700 to-slate-800 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-8 h-8 opacity-80" />
          </div>
          <p className="text-sm opacity-90 mb-1">Total Revenue</p>
          <p className="text-3xl font-bold">${(totalRevenue / 1000).toFixed(1)}K</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Filter className="w-5 h-5 text-gray-600" />
        <div className="flex gap-2">
          {['all', 'confirmed', 'pending', 'completed', 'cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status as 'all' | 'confirmed' | 'pending' | 'cancelled' | 'completed')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                filter === status
                  ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/20'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Booking ID</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Property</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Guest</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Check In</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Check Out</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Amount</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <span className="text-sm font-mono font-semibold text-gray-900">{booking.id.toUpperCase()}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <Home className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-900">{booking.property}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{booking.guest}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{booking.checkIn}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{booking.checkOut}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4 text-emerald-600" />
                      <span className="text-sm font-bold text-gray-900">{booking.amount.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                        booking.status === 'confirmed'
                          ? 'bg-emerald-100 text-emerald-700'
                          : booking.status === 'pending'
                          ? 'bg-amber-100 text-amber-700'
                          : booking.status === 'completed'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {booking.status === 'confirmed' && <CheckCircle className="w-3 h-3" />}
                      {booking.status === 'pending' && <Clock className="w-3 h-3" />}
                      {booking.status === 'completed' && <CheckCircle className="w-3 h-3" />}
                      {booking.status === 'cancelled' && <XCircle className="w-3 h-3" />}
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredBookings.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No bookings found</h3>
          <p className="text-gray-600">There are no bookings matching your filter criteria.</p>
        </div>
      )}
    </div>
  );
}
