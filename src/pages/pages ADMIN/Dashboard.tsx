import { TrendingUp, TrendingDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getApiUrl } from '../../config/api';

export default function Dashboard() {
  const [stats, setStats] = useState([
    { label: 'Total Properties', value: 'Loading...', change: '+0%', trend: 'up' },
    { label: 'Total Users', value: 'Loading...', change: '+0%', trend: 'up' },
    { label: 'Total Revenue', value: 'Loading...', change: '+0%', trend: 'down' },
    { label: 'Total Transactions', value: 'Loading...', change: '+0%', trend: 'up' },
  ]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers: HeadersInit = {
          'Content-Type': 'application/json',
        };

        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }

        // Fetch all data
        const [usersRes, propertiesRes, transactionsRes] = await Promise.all([
          fetch(getApiUrl('/users'), { headers }),
          fetch(getApiUrl('/properties'), { headers }),
          fetch(getApiUrl('/payment/admin/transactions'), { headers }),
        ]);

        const usersData = usersRes.ok ? await usersRes.json() : { data: [] };
        const propertiesData = propertiesRes.ok ? await propertiesRes.json() : { data: [] };
        const transactionsData = transactionsRes.ok ? await transactionsRes.json() : { data: [] };

        const totalUsers = usersData.data?.length || 0;
        const totalProperties = propertiesData.data?.length || 0;
        const totalTransactions = transactionsData.data?.length || 0;
        
        // Calculate total revenue from succeeded transactions
        const totalRevenue = transactionsData.data?.reduce((sum: number, t: { paypackStatus: string; amount: number }) => {
          return (t.paypackStatus === 'SUCCEEDED' || t.paypackStatus === 'confirmed') ? sum + t.amount : sum;
        }, 0) || 0;

        setStats([
          { label: 'Total Properties', value: totalProperties.toString(), change: '+12%', trend: 'up' },
          { label: 'Total Users', value: totalUsers.toString(), change: '+15%', trend: 'up' },
          { label: 'Total Revenue', value: `RWF ${totalRevenue.toLocaleString()}`, change: '+5%', trend: 'up' },
          { label: 'Total Transactions', value: totalTransactions.toString(), change: `+${totalTransactions > 0 ? '8' : '0'}%`, trend: 'up' },
        ]);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8">
      <div className="mb-4 sm:mb-6 lg:mb-8 px-4 sm:px-0">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">Welcome back, Super Admin</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-6 px-4 sm:px-0 mb-4 sm:mb-6 lg:mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-3 sm:p-4 lg:p-6 shadow-sm border border-gray-200">
            <p className="text-gray-600 text-xs sm:text-sm mb-1 sm:mb-2 truncate">{stat.label}</p>
            <div className="flex items-end justify-between gap-2">
              <h3 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-gray-900 truncate">{stat.value}</h3>
              <div className={`flex items-center gap-0.5 sm:gap-1 text-xs sm:text-sm font-semibold flex-shrink-0 ${
                stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                <span className="truncate">{stat.change}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold mb-4">Revenue Overview</h2>
          <div className="h-64 flex items-end justify-between gap-2">
            {[65, 45, 78, 52, 88, 67, 92, 58, 75, 82, 69, 95].map((height, i) => (
              <div key={i} className="flex-1 bg-[#1E40AF] rounded-t-lg opacity-80 hover:opacity-100 transition-opacity" style={{ height: `${height}%` }}></div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
            <span>Jul</span>
            <span>Aug</span>
            <span>Sep</span>
            <span>Oct</span>
            <span>Nov</span>
            <span>Dec</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold mb-4">Quick Stats</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Occupancy Rate</span>
                <span className="font-semibold">78%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-[#1E40AF] h-2 rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Customer Satisfaction</span>
                <span className="font-semibold">92%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Response Time</span>
                <span className="font-semibold">65%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold">Quick Navigation</h2>
        </div>
        <div className="p-6 grid grid-cols-2 gap-4">
          <a href="/admin/users" className="p-4 text-center border border-gray-300 rounded-lg hover:border-[#1E40AF] hover:bg-blue-50 transition-colors">
            <div className="font-semibold text-gray-900">View All Users</div>
            <div className="text-sm text-gray-600">Manage platform users</div>
          </a>
          <a href="/admin/properties" className="p-4 text-center border border-gray-300 rounded-lg hover:border-[#1E40AF] hover:bg-blue-50 transition-colors">
            <div className="font-semibold text-gray-900">View Properties</div>
            <div className="text-sm text-gray-600">Manage all properties</div>
          </a>
          <a href="/admin/transactions" className="p-4 text-center border border-gray-300 rounded-lg hover:border-[#1E40AF] hover:bg-blue-50 transition-colors">
            <div className="font-semibold text-gray-900">View Transactions</div>
            <div className="text-sm text-gray-600">Payment history</div>
          </a>
        </div>
      </div>
    </div>
  );
}
