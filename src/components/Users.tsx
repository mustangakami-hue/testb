import { Users as UsersIcon, Mail, MoreVertical, Shield, Ban, Eye } from 'lucide-react';
import { users, properties } from '../data/mockData';
import { useState } from 'react';

export default function Users() {
  const [filter, setFilter] = useState<'all' | 'host' | 'guest'>('all');

  const filteredUsers = filter === 'all' ? users : users.filter((u) => u.role === filter);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Users Management</h2>
          <p className="text-gray-600 mt-1">Manage hosts and guests on the platform</p>
        </div>
        <button className="px-6 py-3 bg-cyan-500 text-white rounded-lg font-semibold hover:bg-cyan-600 transition-colors shadow-lg shadow-cyan-500/30">
          Add New User
        </button>
      </div>

      <div className="flex gap-3">
        {['all', 'host', 'guest'].map((role) => (
          <button
            key={role}
            onClick={() => setFilter(role as 'all' | 'host' | 'guest')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
              filter === role
                ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/20'
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            {role.charAt(0).toUpperCase() + role.slice(1)}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">User</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Role</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Joined</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Activity</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="text-left py-4 px-6 text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                        user.role === 'host' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {user.role === 'host' ? <Shield className="w-3 h-3" /> : <UsersIcon className="w-3 h-3" />}
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">{user.joined}</td>
                  <td className="py-4 px-6">
                    {user.role === 'host' ? (
                      <div className="text-sm">
                        <span className="font-semibold text-gray-900">{user.properties}</span>
                        <span className="text-gray-500"> properties</span>
                      </div>
                    ) : (
                      <div className="text-sm">
                        <span className="font-semibold text-gray-900">{user.bookings}</span>
                        <span className="text-gray-500"> bookings</span>
                      </div>
                    )}
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                        user.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="View Details">
                        <Eye className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-red-50 rounded-lg transition-colors" title="Suspend User">
                        <Ban className="w-4 h-4 text-red-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <MoreVertical className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm opacity-90">Total Hosts</p>
              <p className="text-3xl font-bold">{users.filter((u) => u.role === 'host').length}</p>
            </div>
          </div>
          <p className="text-sm opacity-80">
            Managing {properties.length} properties
          </p>
        </div>

        <div className="bg-gradient-to-br from-slate-700 to-slate-800 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <UsersIcon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm opacity-90">Total Guests</p>
              <p className="text-3xl font-bold">{users.filter((u) => u.role === 'guest').length}</p>
            </div>
          </div>
          <p className="text-sm opacity-80">Active travelers on platform</p>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <Ban className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm opacity-90">Suspended</p>
              <p className="text-3xl font-bold">{users.filter((u) => u.status === 'suspended').length}</p>
            </div>
          </div>
          <p className="text-sm opacity-80">Accounts under review</p>
        </div>
      </div>
    </div>
  );
}
