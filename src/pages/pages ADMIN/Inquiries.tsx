import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Trash2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface Inquiry {
  id: string;
  name: string;
  email: string;
  phoneNumber?: string;
  location?: string;
  message: string;
  createdAt: string;
}

export default function AdminInquiries() {
  const { token } = useAuth();
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          `http://localhost:3000/api/admin/inquiries?page=${page}&limit=10`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        if (!response.ok) {
          throw new Error('Failed to fetch inquiries');
        }

        const data = await response.json();
        setInquiries(data.data || []);
        setTotal(data.pagination?.total || 0);
        setTotalPages(data.pagination?.pages || 1);
      } catch (err) {
        console.error('Error fetching inquiries:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch inquiries');
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchInquiries();
    }
  }, [page, token]);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this inquiry?')) return;

    try {
      const response = await fetch(`http://localhost:3000/api/admin/inquiries/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!response.ok) {
        throw new Error('Failed to delete inquiry');
      }

      setInquiries(inquiries.filter(i => i.id !== id));
      setSelectedInquiry(null);
    } catch (err) {
      console.error('Error deleting inquiry:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete inquiry');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Contact Inquiries</h1>
        <p className="text-gray-600 mt-1">Manage and respond to customer inquiries</p>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inquiries List */}
        <div className="lg:col-span-2">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading inquiries...</p>
            </div>
          ) : inquiries.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
              <Mail className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No inquiries yet</p>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {inquiries.map(inquiry => (
                  <div
                    key={inquiry.id}
                    onClick={() => setSelectedInquiry(inquiry)}
                    className={`bg-white rounded-xl shadow-sm border p-4 cursor-pointer transition-all hover:shadow-md ${
                      selectedInquiry?.id === inquiry.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 truncate">{inquiry.name}</h3>
                        <p className="text-sm text-gray-600 truncate">{inquiry.email}</p>
                        <p className="text-sm text-gray-500 mt-1 line-clamp-2">{inquiry.message}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-xs text-gray-500">
                          {new Date(inquiry.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-6 flex justify-between items-center">
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg disabled:opacity-50 hover:bg-gray-300"
                  >
                    Previous
                  </button>
                  <span className="text-gray-600">
                    Page {page} of {totalPages} ({total} total)
                  </span>
                  <button
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg disabled:opacity-50 hover:bg-gray-300"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Inquiry Details */}
        {selectedInquiry && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Details</h2>
              <button
                onClick={() => handleDelete(selectedInquiry.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>

            <div className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <p className="text-gray-900">{selectedInquiry.name}</p>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <a
                  href={`mailto:${selectedInquiry.email}`}
                  className="text-blue-600 hover:underline flex items-center gap-2"
                >
                  <Mail size={16} />
                  {selectedInquiry.email}
                </a>
              </div>

              {/* Phone */}
              {selectedInquiry.phoneNumber && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>
                  <a
                    href={`tel:${selectedInquiry.phoneNumber}`}
                    className="text-blue-600 hover:underline flex items-center gap-2"
                  >
                    <Phone size={16} />
                    {selectedInquiry.phoneNumber}
                  </a>
                </div>
              )}

              {/* Subject/Location */}
              {selectedInquiry.location && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Subject
                  </label>
                  <p className="text-gray-900 flex items-center gap-2">
                    <MapPin size={16} />
                    {selectedInquiry.location}
                  </p>
                </div>
              )}

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <div className="bg-gray-50 rounded-lg p-4 text-gray-900 whitespace-pre-wrap break-words max-h-48 overflow-y-auto">
                  {selectedInquiry.message}
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Received
                </label>
                <p className="text-gray-600">
                  {new Date(selectedInquiry.createdAt).toLocaleString()}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t space-y-2">
                <a
                  href={`mailto:${selectedInquiry.email}?subject=Re: ${selectedInquiry.location || 'Your Inquiry'}`}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors inline-block text-center"
                >
                  Reply via Email
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
