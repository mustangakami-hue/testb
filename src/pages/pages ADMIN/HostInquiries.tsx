import { useState, useEffect } from 'react';
import { MessageSquare, Send, Mail } from 'lucide-react';

interface Inquiry {
  id: string;
  name: string;
  email: string;
  phoneNumber?: string;
  message: string;
  reply?: string;
  replyThread?: string;
  replyCount: number;
  createdAt: string;
  replyedAt?: string;
  location?: string;
}

interface ReplyMessage {
  timestamp: string;
  sender: 'admin' | 'user';
  message: string;
}

export default function HostInquiries() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [replyMessages, setReplyMessages] = useState<ReplyMessage[]>([]);
  const [replyText, setReplyText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3000/api/contact');
      const data = await response.json();
      console.log('Inquiries:', data);
      if (data.data && Array.isArray(data.data)) {
        setInquiries(data.data);
      }
    } catch (err) {
      console.error('Error fetching inquiries:', err);
      setError('Failed to fetch inquiries');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectInquiry = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry);
    // Parse reply thread if it exists
    if (inquiry.replyThread) {
      try {
        const thread = JSON.parse(inquiry.replyThread);
        setReplyMessages(Array.isArray(thread) ? thread : []);
      } catch {
        setReplyMessages([]);
      }
    } else {
      setReplyMessages([]);
    }
    setReplyText('');
  };

  const handleSendReply = async () => {
    if (!selectedInquiry || !replyText.trim()) return;

    try {
      // Create new message in thread
      const newMessage: ReplyMessage = {
        timestamp: new Date().toISOString(),
        sender: 'admin',
        message: replyText,
      };

      const updatedThread = [...replyMessages, newMessage];

      // Send to backend
      const response = await fetch(`http://localhost:3000/api/contact/${selectedInquiry.id}/reply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reply: replyText }),
      });

      if (response.ok) {
        setReplyMessages(updatedThread);
        setReplyText('');
        
        // Update the inquiry in the list
        setSelectedInquiry({
          ...selectedInquiry,
          reply: replyText,
          replyedAt: new Date().toISOString(),
          replyThread: JSON.stringify(updatedThread),
          replyCount: selectedInquiry.replyCount + 1,
        });

        // Refresh inquiries
        fetchInquiries();
      }
    } catch (err) {
      console.error('Error sending reply:', err);
      setError('Failed to send reply');
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 flex items-center gap-3">
          <MessageSquare size={32} />
          Host Inquiries
        </h1>
        <p className="text-sm text-gray-600 mt-1">Manage inquiries from people wanting to become hosts</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inquiries List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 bg-gray-50 border-b">
              <h2 className="font-semibold text-gray-900">
                Inquiries {inquiries.length > 0 && `(${inquiries.length})`}
              </h2>
            </div>
            <div className="divide-y max-h-[600px] overflow-y-auto">
              {loading ? (
                <div className="p-4 text-center text-gray-500">Loading...</div>
              ) : inquiries.length === 0 ? (
                <div className="p-4 text-center text-gray-500">No inquiries yet</div>
              ) : (
                inquiries.map((inquiry) => (
                  <button
                    key={inquiry.id}
                    onClick={() => handleSelectInquiry(inquiry)}
                    className={`w-full text-left p-4 hover:bg-blue-50 transition-colors border-l-4 ${
                      selectedInquiry?.id === inquiry.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-transparent'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">{inquiry.name}</p>
                        <p className="text-sm text-gray-500 truncate">{inquiry.email}</p>
                        <p className="text-xs text-gray-400 mt-1">
                          {new Date(inquiry.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      {inquiry.replyCount > 0 && (
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                          {inquiry.replyCount}
                        </span>
                      )}
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Inquiry Details & Chat */}
        <div className="lg:col-span-2">
          {selectedInquiry ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-[600px]">
              {/* Header */}
              <div className="p-4 border-b bg-gray-50">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{selectedInquiry.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                      <Mail size={14} />
                      <a href={`mailto:${selectedInquiry.email}`} className="hover:underline">
                        {selectedInquiry.email}
                      </a>
                    </div>
                    {selectedInquiry.phoneNumber && (
                      <p className="text-sm text-gray-600">📱 {selectedInquiry.phoneNumber}</p>
                    )}
                    {selectedInquiry.location && (
                      <p className="text-sm text-gray-600">📍 {selectedInquiry.location}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {/* Initial Message */}
                <div className="flex justify-start">
                  <div className="max-w-xs bg-white border border-gray-200 rounded-lg p-3">
                    <p className="text-sm text-gray-700">{selectedInquiry.message}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(selectedInquiry.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Reply Thread */}
                {replyMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-xs rounded-lg p-3 ${
                        msg.sender === 'admin'
                          ? 'bg-blue-500 text-white'
                          : 'bg-white border border-gray-200 text-gray-700'
                      }`}
                    >
                      <p className="text-sm">{msg.message}</p>
                      <p className={`text-xs mt-1 ${msg.sender === 'admin' ? 'text-blue-100' : 'text-gray-500'}`}>
                        {new Date(msg.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Reply Input */}
              <div className="p-4 border-t bg-white">
                <div className="flex gap-2">
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Type your reply..."
                    className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    rows={3}
                  />
                  <button
                    onClick={handleSendReply}
                    disabled={!replyText.trim()}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                  >
                    <Send size={16} />
                    Send
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center h-[600px] flex items-center justify-center">
              <div>
                <MessageSquare size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500">Select an inquiry to view and reply</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
