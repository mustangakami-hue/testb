import { DollarSign, TrendingUp, Calendar, Download } from 'lucide-react';

function Earnings() {
  const earningsData = {
    thisMonth: 12450,
    lastMonth: 10800,
    thisYear: 98650,
    pending: 3200,
  };

  const transactions = [
    { date: 'Jan 15, 2024', property: 'Sunset Villa', guest: 'John Smith', amount: 1250, status: 'Completed' },
    { date: 'Jan 14, 2024', property: 'Beach House', guest: 'Sarah Johnson', amount: 3150, status: 'Completed' },
    { date: 'Jan 12, 2024', property: 'Mountain Cabin', guest: 'Mike Brown', amount: 2240, status: 'Completed' },
    { date: 'Jan 10, 2024', property: 'City Loft', guest: 'Emily Davis', amount: 720, status: 'Pending' },
    { date: 'Jan 8, 2024', property: 'Sunset Villa', guest: 'David Wilson', amount: 1250, status: 'Completed' },
    { date: 'Jan 5, 2024', property: 'Beach House', guest: 'Lisa Anderson', amount: 3150, status: 'Completed' },
  ];

  const monthlyData = [
    { month: 'Jul', amount: 8500 },
    { month: 'Aug', amount: 9200 },
    { month: 'Sep', amount: 7800 },
    { month: 'Oct', amount: 10500 },
    { month: 'Nov', amount: 11200 },
    { month: 'Dec', amount: 10800 },
    { month: 'Jan', amount: 12450 },
  ];

  const maxAmount = Math.max(...monthlyData.map(d => d.amount));

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Earnings</h1>
          <p className="text-gray-600 mt-1">Track your income and payouts</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#1e40af] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors font-medium">
          <Download size={18} />
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign size={24} className="text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">This Month</p>
              <p className="text-2xl font-bold text-gray-900">${earningsData.thisMonth.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Calendar size={24} className="text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Last Month</p>
              <p className="text-2xl font-bold text-gray-900">${earningsData.lastMonth.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <TrendingUp size={24} className="text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">This Year</p>
              <p className="text-2xl font-bold text-gray-900">${earningsData.thisYear.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <DollarSign size={24} className="text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">${earningsData.pending.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Monthly Earnings</h2>
        <div className="flex items-end justify-between h-64 gap-4">
          {monthlyData.map((data, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center">
              <div className="w-full flex items-end h-48">
                <div
                  className="w-full bg-[#1e40af] rounded-t-lg hover:bg-[#1e3a8a] transition-colors cursor-pointer"
                  style={{ height: `${(data.amount / maxAmount) * 100}%` }}
                  title={`$${data.amount.toLocaleString()}`}
                />
              </div>
              <span className="text-sm text-gray-600 mt-2">{data.month}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Recent Transactions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Date</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Property</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Guest</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Amount</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction, idx) => (
                <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-6 text-sm text-gray-900">{transaction.date}</td>
                  <td className="py-4 px-6 text-sm text-gray-900">{transaction.property}</td>
                  <td className="py-4 px-6 text-sm text-gray-900">{transaction.guest}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-1">
                      <DollarSign size={16} className="text-[#1e40af]" />
                      <span className="font-semibold text-gray-900">{transaction.amount.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        transaction.status === 'Completed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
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

export default Earnings;
