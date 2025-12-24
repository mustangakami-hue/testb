import { useState, useEffect } from 'react';
import { RefreshCw, Filter, Download, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { getApiUrl } from '../config/api';
import '../styles/admin-transactions.css';

interface PayPackDetails {
  ref: string;
  status: string;
  amount: number;
  provider: string;
  kind?: string;
  created_at?: string;
}

interface Transaction {
  id: string;
  bookingId: string;
  amount: number;
  currency: string;
  method: string;
  databaseStatus: string;
  paypackStatus: string;
  reference: string;
  createdAt: string;
  paidAt: string | null;
  paypackDetails: PayPackDetails | null;
}

export default function AdminTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterMethod, setFilterMethod] = useState<string>('all');
  const [lastSyncTime, setLastSyncTime] = useState<string>('');

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const url = getApiUrl('/payment/admin/transactions');
      console.log('📋 Fetching from URL:', url);
      
      const response = await fetch(url);
      console.log('📊 Response status:', response.status, response.statusText);
      
      const contentType = response.headers.get('content-type');
      console.log('📝 Content-Type:', contentType);
      
      const text = await response.text();
      console.log('📝 Response length:', text.length, 'bytes');
      
      if (!contentType?.includes('application/json')) {
        console.error('❌ Response is not JSON! Content-Type:', contentType);
        console.log('Response:', text.substring(0, 200));
        return;
      }
      
      const data = JSON.parse(text);
      console.log('✅ Parsed JSON successfully');
      console.log('📊 Data count:', data.data?.length);
      
      if (data.data && Array.isArray(data.data)) {
        console.log(`✅ Loaded ${data.data.length} transactions`);
        setTransactions(data.data);
      } else {
        console.warn('⚠️ No data array in response');
      }
    } catch (error) {
      console.error('❌ Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const syncNow = async () => {
    setSyncing(true);
    try {
      const url = getApiUrl('/payment/admin/sync-now');
      await fetch(url);
      setLastSyncTime(new Date().toLocaleTimeString());
      // Refresh transactions after sync
      await fetchTransactions();
    } catch (error) {
      console.error('Error syncing payments:', error);
    } finally {
      setSyncing(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
    // Refresh every 5 minutes
    const interval = setInterval(fetchTransactions, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const filteredTransactions = transactions.filter(t => {
    if (filterStatus !== 'all') {
      const lowerPaypackStatus = t.paypackStatus?.toLowerCase();
      const lowerFilterStatus = filterStatus?.toLowerCase();
      
      // Handle status mapping (success/confirmed/succeeded all map to confirmed)
      if (lowerFilterStatus === 'success' || lowerFilterStatus === 'confirmed') {
        const isSuccess = lowerPaypackStatus === 'success' || lowerPaypackStatus === 'confirmed' || lowerPaypackStatus === 'succeeded';
        if (!isSuccess) return false;
      } else if (lowerPaypackStatus !== lowerFilterStatus) {
        return false;
      }
    }
    if (filterMethod !== 'all' && t.method !== filterMethod) return false;
    return true;
  });

  const getStatusIcon = (status: string) => {
    const lowerStatus = status?.toLowerCase();
    if (lowerStatus === 'success' || lowerStatus === 'confirmed' || lowerStatus === 'succeeded') {
      return <CheckCircle className="status-icon success" />;
    } else if (lowerStatus === 'pending') {
      return <Clock className="status-icon pending" />;
    } else {
      return <AlertCircle className="status-icon failed" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const lowerStatus = status?.toLowerCase();
    const badges: Record<string, string> = {
      'success': 'Success',
      'confirmed': 'Confirmed',
      'succeeded': 'Confirmed',
      'pending': 'Pending',
      'failed': 'Failed',
      'canceled': 'Cancelled',
      'cancelled': 'Cancelled',
    };
    return badges[lowerStatus] || status;
  };

  const stats = {
    total: transactions.length,
    confirmed: transactions.filter(t => t.paypackStatus === 'success' || t.paypackStatus === 'confirmed' || t.paypackStatus === 'SUCCEEDED').length,
    pending: transactions.filter(t => t.paypackStatus === 'pending' || t.paypackStatus === 'PENDING').length,
    failed: transactions.filter(t => t.paypackStatus === 'failed' || t.paypackStatus === 'cancelled' || t.paypackStatus === 'CANCELED').length,
  };

  return (
    <div className="admin-transactions-container">
      <div className="transactions-header">
        <div>
          <h1>Transaction Management</h1>
          <p>Track all host subscription payments and statuses</p>
        </div>
        <button 
          className={`sync-button ${syncing ? 'syncing' : ''}`}
          onClick={syncNow}
          disabled={syncing}
        >
          <RefreshCw size={18} />
          {syncing ? 'Syncing...' : 'Sync Now'}
        </button>
      </div>

      {lastSyncTime && (
        <div className="last-sync-info">
          Last synced: {lastSyncTime}
        </div>
      )}

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total Transactions</div>
        </div>
        <div className="stat-card confirmed">
          <div className="stat-value">{stats.confirmed}</div>
          <div className="stat-label">Confirmed</div>
        </div>
        <div className="stat-card pending">
          <div className="stat-value">{stats.pending}</div>
          <div className="stat-label">Pending</div>
        </div>
        <div className="stat-card failed">
          <div className="stat-value">{stats.failed}</div>
          <div className="stat-label">Failed</div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-group">
          <Filter size={18} />
          <label>Status:</label>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="all">All Statuses</option>
            <option value="success">Confirmed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Payment Method:</label>
          <select value={filterMethod} onChange={(e) => setFilterMethod(e.target.value)}>
            <option value="all">All Methods</option>
            <option value="MTN_MOBILE_MONEY">MTN Mobile Money</option>
            <option value="AIRTEL_MONEY">Airtel Money</option>
            <option value="CARD">Card</option>
            <option value="STRIPE">Stripe</option>
          </select>
        </div>

        <button className="export-button">
          <Download size={18} />
          Export CSV
        </button>
      </div>

      {/* Transactions Table */}
      <div className="transactions-table-wrapper">
        {loading ? (
          <div className="loading">Loading transactions...</div>
        ) : filteredTransactions.length === 0 ? (
          <div className="no-data">No transactions found</div>
        ) : (
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Status</th>
                <th>PayPack Status</th>
                <th>Date</th>
                <th>Paid Date</th>
                <th>Reference</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((transaction) => (
                <tr key={transaction.id} className={`status-${transaction.paypackStatus}`}>
                  <td className="booking-id">{transaction.bookingId}</td>
                  <td className="amount">
                    {transaction.amount.toLocaleString()} {transaction.currency}
                  </td>
                  <td className="method">{transaction.method.replace(/_/g, ' ')}</td>
                  <td className="status">
                    <span className={`badge badge-${transaction.databaseStatus.toLowerCase()}`}>
                      {transaction.databaseStatus}
                    </span>
                  </td>
                  <td className="paypack-status">
                    <div className="status-with-icon">
                      {getStatusIcon(transaction.paypackStatus)}
                      <span className={`badge badge-${transaction.paypackStatus}`}>
                        {getStatusBadge(transaction.paypackStatus)}
                      </span>
                    </div>
                  </td>
                  <td className="date">
                    {new Date(transaction.createdAt).toLocaleDateString()}
                  </td>
                  <td className="paid-date">
                    {transaction.paidAt 
                      ? new Date(transaction.paidAt).toLocaleDateString()
                      : '-'
                    }
                  </td>
                  <td className="reference" title={transaction.reference || 'N/A'}>
                    {transaction.reference ? `${transaction.reference.substring(0, 8)}...` : 'N/A'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="transactions-footer">
        <p>Showing {filteredTransactions.length} of {transactions.length} transactions</p>
      </div>
    </div>
  );
}
