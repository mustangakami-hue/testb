import { useState, useEffect } from 'react';
import { UserPlus, Shield, Ban, Search, X } from 'lucide-react';
import { getApiUrl } from '../../config/api';

interface IRoles {
  id: string;
  userId: string;
  role: string;
}

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  roles: IRoles[];
  phoneNumber?: string;
  createdAt: string;
  updatedAt?: string;
  photo?: string;
}

interface ConfirmationModal {
  isOpen: boolean;
  action: 'promote' | 'ban' | 'delete' | null;
  user: User | null;
}

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [actionLoading, setActionLoading] = useState(false);
  const [confirmModal, setConfirmModal] = useState<ConfirmationModal>({
    isOpen: false,
    action: null,
    user: null,
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    let filtered = users;

    if (searchTerm) {
      filtered = filtered.filter(
        (user) =>
          user.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (roleFilter !== 'all') {
      filtered = filtered.filter((user) =>
        user.roles?.some((r) => r.role === roleFilter)
      );
    }

    setFilteredUsers(filtered);
  }, [users, searchTerm, roleFilter]);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
      };
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      // Use absolute backend URL
      const backendUrl = getApiUrl('/users');
      console.log('Fetching from:', backendUrl);

      const response = await fetch(backendUrl, { headers });
      const responseText = await response.text();
      
      console.log('Raw response:', responseText.substring(0, 200));

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText} - ${responseText.substring(0, 200)}`);
      }

      // Now parse the JSON
      let data;
      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        console.error('JSON Parse Error:', parseError);
        throw new Error(`Invalid JSON response: ${responseText.substring(0, 200)}`);
      }

      console.log('Users API Response:', data);

      if (data.data && Array.isArray(data.data)) {
        console.log(`Loaded ${data.data.length} users`);
        setUsers(data.data);
      } else if (Array.isArray(data)) {
        console.log(`Loaded ${data.length} users (direct array)`);
        setUsers(data);
      } else {
        console.warn('Unexpected response format:', data);
        setError('Unexpected response format from server');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch users';
      console.error('Error fetching users:', errorMessage);
      setError(errorMessage);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const handlePromoteToAdmin = async (user: User) => {
    setActionLoading(true);
    try {
      const token = localStorage.getItem('token');
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
      };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(getApiUrl(`/auth/users/${user.id}/make-admin`), {
        method: 'POST',
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Failed to promote user: ${response.status}`);
      }

      // Show success message
      console.log('User promoted successfully:', data);
      
      // Refresh users list
      await fetchUsers();
      
      // Close modal
      setConfirmModal({ isOpen: false, action: null, user: null });
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to promote user';
      console.error('Error promoting user:', errorMsg);
      setError(errorMsg);
    } finally {
      setActionLoading(false);
    }
  };

  const handleBanUser = async (user: User) => {
    setActionLoading(true);
    try {
      const token = localStorage.getItem('token');
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
      };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(getApiUrl(`/auth/users/${user.id}/ban`), {
        method: 'POST',
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Failed to ban user: ${response.status}`);
      }

      // Show success message
      console.log('User banned successfully:', data);
      
      // Refresh users list
      await fetchUsers();
      
      // Close modal
      setConfirmModal({ isOpen: false, action: null, user: null });
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to ban user';
      console.error('Error banning user:', errorMsg);
      setError(errorMsg);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteUser = async (user: User) => {
    setActionLoading(true);
    try {
      const token = localStorage.getItem('token');
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
      };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(getApiUrl(`/auth/users/${user.id}`), {
        method: 'DELETE',
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Failed to delete user: ${response.status}`);
      }

      // Show success message
      console.log('User deleted successfully:', data);
      
      // Refresh users list
      await fetchUsers();
      
      // Close modal
      setConfirmModal({ isOpen: false, action: null, user: null });
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to delete user';
      console.error('Error deleting user:', errorMsg);
      setError(errorMsg);
    } finally {
      setActionLoading(false);
    }
  };

  const openConfirmation = (action: 'promote' | 'ban' | 'delete', user: User) => {
    setConfirmModal({ isOpen: true, action, user });
  };

  const closeConfirmation = () => {
    setConfirmModal({ isOpen: false, action: null, user: null });
  };

  const executeAction = async () => {
    if (!confirmModal.user || !confirmModal.action) return;

    switch (confirmModal.action) {
      case 'promote':
        await handlePromoteToAdmin(confirmModal.user);
        break;
      case 'ban':
        await handleBanUser(confirmModal.user);
        break;
      case 'delete':
        await handleDeleteUser(confirmModal.user);
        break;
    }
  };

  const getConfirmationText = () => {
    if (!confirmModal.user) return '';
    const userName = `${confirmModal.user.firstName} ${confirmModal.user.lastName}`;

    switch (confirmModal.action) {
      case 'promote':
        return `Are you sure you want to promote ${userName} to ADMIN? They will have access to all admin features.`;
      case 'ban':
        return `Are you sure you want to ban ${userName}? This will remove their account from the system.`;
      case 'delete':
        return `Are you sure you want to permanently delete ${userName}? This action cannot be undone.`;
      default:
        return '';
    }
  };

  const getActionButtonText = () => {
    switch (confirmModal.action) {
      case 'promote':
        return 'Promote to Admin';
      case 'ban':
        return 'Ban User';
      case 'delete':
        return 'Delete User';
      default:
        return 'Confirm';
    }
  };

  const getActionButtonColor = () => {
    switch (confirmModal.action) {
      case 'promote':
        return 'bg-blue-600 hover:bg-blue-700';
      case 'ban':
      case 'delete':
        return 'bg-red-600 hover:bg-red-700';
      default:
        return 'bg-gray-600 hover:bg-gray-700';
    }
  };

  const stats = {
    total: users.length,
    // Count users who have HOST role (might also have CLIENT)
    hosts: users.filter((u) => u.roles?.some((r) => r.role === 'HOST')).length,
    // Count users who ONLY have CLIENT role (not HOST)
    guests: users.filter((u) => u.roles?.some((r) => r.role === 'CLIENT') && !u.roles?.some((r) => r.role === 'HOST')).length,
    admins: users.filter((u) => u.roles?.some((r) => r.role === 'ADMIN')).length,
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 lg:mb-8 gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Users</h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">Manage platform users</p>
        </div>
        <button className="flex items-center gap-2 bg-[#1E40AF] text-white px-6 py-3 rounded-lg hover:bg-[#1E3A8A] transition-colors font-semibold">
          <UserPlus size={20} />
          Add User
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm mb-2">Total Users</p>
          <h3 className="text-3xl font-bold text-gray-900">{stats.total.toLocaleString()}</h3>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm mb-2">Hosts</p>
          <h3 className="text-3xl font-bold text-[#1E40AF]">{stats.hosts.toLocaleString()}</h3>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm mb-2">Guests</p>
          <h3 className="text-3xl font-bold text-green-600">{stats.guests.toLocaleString()}</h3>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm mb-2">Admins</p>
          <h3 className="text-3xl font-bold text-yellow-600">{stats.admins.toLocaleString()}</h3>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6">
        <div className="p-4 sm:p-6 flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
              />
            </div>
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
          >
            <option value="all">All Roles</option>
            <option value="HOST">Hosts</option>
            <option value="CLIENT">Guests</option>
            <option value="ADMIN">Admins</option>
          </select>
          <button
            onClick={fetchUsers}
            disabled={loading}
            className="px-4 py-2 bg-[#1E40AF] text-white rounded-lg hover:bg-[#1E3A8A] disabled:opacity-50 transition-colors font-semibold"
          >
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <div className="flex gap-3">
            <div className="flex-1">
              <p className="text-sm font-medium text-red-800">Error loading users</p>
              <p className="text-sm text-red-600 mt-1">{error}</p>
            </div>
            <button
              onClick={fetchUsers}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-medium"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Activity
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Joined
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center">
                    <div className="flex justify-center items-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1E40AF]"></div>
                    </div>
                    <p className="text-sm text-gray-500 mt-2">Loading users...</p>
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <p className="text-gray-500 font-medium mb-2">
                      {users.length === 0 ? '📭 No users found in database' : '🔍 No users match your filters'}
                    </p>
                    <p className="text-sm text-gray-400">
                      {users.length === 0 
                        ? 'Try refreshing or check your database connection' 
                        : 'Try adjusting your search or filters'}
                    </p>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {user.firstName} {user.lastName}
                        </div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1 flex-wrap">
                        {user.roles?.length ? (
                          user.roles.map((userRole) => {
                            const roleColor = 
                              userRole.role === 'HOST'
                                ? 'bg-blue-100 text-blue-800'
                                : userRole.role === 'ADMIN'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-gray-100 text-gray-800';
                            const roleLabel = 
                              userRole.role === 'HOST' ? 'Host' 
                              : userRole.role === 'CLIENT' ? 'Guest'
                              : userRole.role;
                            
                            return (
                              <span
                                key={userRole.id}
                                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${roleColor}`}
                              >
                                {roleLabel}
                              </span>
                            );
                          })
                        ) : (
                          <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                            User
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {user.roles?.[0]?.role === 'HOST' ? '—' : 'Active'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                        Active
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openConfirmation('promote', user)}
                          disabled={actionLoading || user.roles?.some((r) => r.role === 'ADMIN')}
                          className="p-2 text-[#1E40AF] hover:bg-blue-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          title={user.roles?.some((r) => r.role === 'ADMIN') ? 'Already an admin' : 'Promote to admin'}
                        >
                          <Shield size={18} />
                        </button>
                        <button
                          onClick={() => openConfirmation('ban', user)}
                          disabled={actionLoading}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Ban user"
                        >
                          <Ban size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmModal.isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Confirm Action</h3>
              <button
                onClick={closeConfirmation}
                disabled={actionLoading}
                className="text-gray-400 hover:text-gray-600 disabled:opacity-50"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              <p className="text-gray-700 mb-6">{getConfirmationText()}</p>

              <div className="flex gap-3 justify-end">
                <button
                  onClick={closeConfirmation}
                  disabled={actionLoading}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors disabled:opacity-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={executeAction}
                  disabled={actionLoading}
                  className={`px-4 py-2 ${getActionButtonColor()} text-white rounded-lg transition-colors disabled:opacity-50 font-medium flex items-center gap-2`}
                >
                  {actionLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Processing...
                    </>
                  ) : (
                    getActionButtonText()
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
