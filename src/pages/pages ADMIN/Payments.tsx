import { CreditCard, TrendingUp } from 'lucide-react';

export default function Payments() {
  const transactions = [
    {
      id: 'TXN-001',
      property: 'Luxury Villa Bali',
      amount: '$2,250',
      host: 'John Smith',
      date: '2024-01-15',
      status: 'Completed',
    },
    {
      id: 'TXN-002',
      property: 'Beach House Miami',
      amount: '$2,280',
      host: 'Sarah Johnson',
      date: '2024-01-16',
      status: 'Pending',
    },
    {
      id: 'TXN-003',
      property: 'Mountain Cabin Aspen',
      amount: '$3,640',
      host: 'Mike Davis',
      date: '2024-01-17',
      status: 'Completed',
    },
    {
      id: 'TXN-004',
      property: 'City Loft NYC',
      amount: '$870',
      host: 'Emma Wilson',
      date: '2024-01-18',
      status: 'Completed',
    },
    {
      id: 'TXN-005',
      property: 'Desert Oasis Dubai',
      amount: '$4,760',
      host: 'Ahmed Hassan',
      date: '2024-01-19',
      status: 'Refunded',
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-4 sm:mb-6 lg:mb-8">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Payments</h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">Transaction history and financial overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-6 lg:mb-8">
        <div className="bg-white rounded-xl p-3 sm:p-4 lg:p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-600 text-xs sm:text-sm">Total Revenue</p>
            <TrendingUp className="text-green-500" size={18} />
          </div>
          <h3 className="text-lg sm:text-2xl lg:text-3xl font-bold text-gray-900 truncate">$892,450</h3>
          <p className="text-green-600 text-xs sm:text-sm mt-2">+12% from last month</p>
        </div>
        <div className="bg-white rounded-xl p-3 sm:p-4 lg:p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-600 text-xs sm:text-sm">This Month</p>
            <CreditCard className="text-[#1E40AF]" size={20} />
          </div>
          <h3 className="text-3xl font-bold text-gray-900">$78,420</h3>
          <p className="text-gray-600 text-sm mt-2">245 transactions</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm mb-2">Pending Payouts</p>
          <h3 className="text-3xl font-bold text-yellow-600">$12,850</h3>
          <p className="text-gray-600 text-sm mt-2">18 pending</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm mb-2">Platform Fees</p>
          <h3 className="text-3xl font-bold text-gray-900">$44,622</h3>
          <p className="text-gray-600 text-sm mt-2">5% commission</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-bold mb-4">Payment Methods</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="border border-gray-200 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Credit Cards</p>
            <p className="text-2xl font-bold text-gray-900">76%</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">PayPal</p>
            <p className="text-2xl font-bold text-gray-900">18%</p>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Bank Transfer</p>
            <p className="text-2xl font-bold text-gray-900">6%</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold">Recent Transactions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Transaction ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Property
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Host
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{transaction.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{transaction.property}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{transaction.host}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">{transaction.amount}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{transaction.date}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                        transaction.status === 'Completed'
                          ? 'bg-green-100 text-green-800'
                          : transaction.status === 'Pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {transaction.status}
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
