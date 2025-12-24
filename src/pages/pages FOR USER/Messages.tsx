import { Search, Send, Paperclip, MoreVertical, Image, Calendar, Users, DollarSign, Loader } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getApiUrl } from '../../config/api';

interface BookingDetails {
  [key: string]: unknown;
}

interface ConversationData {
  [key: string]: unknown;
}

interface ChatMessage {
  [key: string]: unknown;
}

const Messages = () => {
  const location = useLocation();
  const { user, token } = useAuth();
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);
  const [conversations, setConversations] = useState<ConversationData[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);

  // Load booking details from navigation state if coming from property booking
  useEffect(() => {
    if (location.state) {
      setBookingDetails(location.state);
    }
  }, [location]);

  // Fetch conversations from API
  useEffect(() => {
    const fetchConversations = async () => {
      if (!token || !user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await fetch(getApiUrl('/messages/conversations'), {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (res.ok) {
          const data = await res.json();
          const convList = data.data || data || [];
          setConversations(Array.isArray(convList) ? convList : []);
          
          // Set first conversation as default, or find booking-related conversation
          if (convList.length > 0) {
            setSelectedChat(convList[0].otherUserId || convList[0].id || '1');
          }
        }
      } catch (error) {
        console.error('Failed to fetch conversations:', error);
        setConversations([]);
      } finally {
        setLoading(false);
      }
    };

    fetchConversations();
  }, [token, user]);

  // Fetch messages for selected conversation
  useEffect(() => {
    const fetchMessages = async () => {
      if (!selectedChat || !token) return;

      try {
        setLoadingMessages(true);
        const res = await fetch(getApiUrl(`/messages/conversation/${selectedChat}`), {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (res.ok) {
          const data = await res.json();
          const messages = data.data || data.data || [];
          
          // Transform messages to match UI format
          const formattedMessages = Array.isArray(messages) ? messages.map((msg: ChatMessage) => ({
            id: msg.id as string,
            sender: (msg.senderId as string) === user?.id ? 'user' : 'host',
            text: msg.content as string,
            time: new Date(msg.createdAt as string).toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: true 
            })
          })) : [];
          
          setChatMessages(formattedMessages);
        }
      } catch (error) {
        console.error('Failed to fetch messages:', error);
        setChatMessages([]);
      } finally {
        setLoadingMessages(false);
      }
    };

    fetchMessages();
  }, [selectedChat, token, user]);

  // Handle sending a message
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !selectedChat || !token) return;

    const messageText = message;
    setMessage('');

    try {
      const res = await fetch(getApiUrl('/messages'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          receiverId: selectedChat,
          content: messageText,
          relatedBookingId: bookingDetails?.bookingId
        })
      });

      if (res.ok) {
        // Refresh messages after sending
        const refreshRes = await fetch(getApiUrl(`/messages/conversation/${selectedChat}`), {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (refreshRes.ok) {
          const data = await refreshRes.json();
          const messages = data.data || [];
          const formattedMessages = Array.isArray(messages) ? messages.map((msg: ChatMessage) => ({
            id: msg.id as string,
            sender: (msg.senderId as string) === user?.id ? 'user' : 'host',
            text: msg.content as string,
            time: new Date(msg.createdAt as string).toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: true 
            })
          })) : [];
          setChatMessages(formattedMessages);
        }
      }
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  const selectedConversation = conversations.find(c => c.otherUserId === selectedChat);

  // Fallback for when API data is not available
  if (!loading && conversations.length === 0) {
    return (
      <div className="space-y-4 sm:space-y-6 px-4 sm:px-0">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Messages</h1>
          <p className="text-gray-600 mt-1">Chat with your hosts</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <p className="text-gray-600">No conversations yet. Start by booking a property!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 px-4 sm:px-0">
      <div>
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Messages</h1>
        <p className="text-gray-600 mt-1">Chat with your hosts</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex h-[600px]">
          <div className="w-80 border-r border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent text-sm"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {loading ? (
                <div className="p-4 text-center text-gray-500">
                  <Loader className="w-5 h-5 animate-spin mx-auto mb-2" />
                  <p>Loading conversations...</p>
                </div>
              ) : conversations.length === 0 ? (
                <div className="p-4 text-center text-gray-500 text-sm">
                  No conversations
                </div>
              ) : (
                conversations.map((conv) => (
                  <button
                    key={conv.otherUserId || conv.id}
                    onClick={() => setSelectedChat(conv.otherUserId || conv.id)}
                    className={`w-full p-4 flex gap-3 hover:bg-gray-50 transition-colors border-b border-gray-100 ${
                      selectedChat === (conv.otherUserId || conv.id) ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className="relative">
                      <img
                        src={conv.otherUserPhoto || conv.avatar || 'https://via.placeholder.com/48'}
                        alt={conv.otherUserName || conv.name || 'User'}
                        className="w-12 h-12 rounded-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://via.placeholder.com/48';
                        }}
                      />
                      {conv.online && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-gray-900 text-sm">{conv.otherUserName || conv.name || 'Unknown'}</h3>
                        <span className="text-xs text-gray-500">{conv.time || 'Now'}</span>
                      </div>
                      <p className="text-xs text-gray-600 truncate">{conv.lastMessage || 'No messages'}</p>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>

          <div className="flex-1 flex flex-col">
            {selectedChat && selectedConversation ? (
              <>
                <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img
                        src={selectedConversation.otherUserPhoto || selectedConversation.avatar || 'https://via.placeholder.com/40'}
                        alt={selectedConversation.otherUserName || selectedConversation.name || 'User'}
                        className="w-10 h-10 rounded-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://via.placeholder.com/40';
                        }}
                      />
                      {selectedConversation.online && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{selectedConversation.otherUserName || selectedConversation.name || 'Unknown'}</h3>
                      <p className="text-xs text-gray-500">
                        {selectedConversation.listingTitle || selectedConversation.property || 'Property'}
                      </p>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreVertical className="w-5 h-5 text-gray-600" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {/* Booking Details Card - Show when coming from booking */}
                  {bookingDetails && (
                    <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 mb-4">
                      <h4 className="font-semibold text-[#1E3A8A] mb-3">📋 Booking Details</h4>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">Property:</span>
                          <span>{bookingDetails.propertyTitle || 'Property'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-[#1E3A8A]" />
                          <span className="font-semibold">Dates:</span>
                          <span>{bookingDetails.checkIn} to {bookingDetails.checkOut}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-[#1E3A8A]" />
                          <span className="font-semibold">Guests:</span>
                          <span>{bookingDetails.guests || 1} {bookingDetails.guests === 1 ? 'person' : 'people'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-[#1E3A8A]" />
                          <span className="font-semibold">Est. Total:</span>
                          <span className="text-green-600 font-bold">${bookingDetails.total?.toLocaleString() || 'TBD'}</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 mt-3 font-medium">💬 Discuss pricing, availability, and payment terms with the host below</p>
                    </div>
                  )}

                  {loadingMessages ? (
                    <div className="flex items-center justify-center h-32">
                      <Loader className="w-5 h-5 animate-spin text-gray-400" />
                    </div>
                  ) : chatMessages.length === 0 ? (
                    <div className="text-center text-gray-500 py-8">
                      <p>No messages yet. Start the conversation!</p>
                    </div>
                  ) : (
                    chatMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-md px-4 py-2 rounded-lg ${
                            msg.sender === 'user'
                              ? 'bg-[#1E3A8A] text-white'
                              : 'bg-gray-100 text-gray-900'
                          }`}
                        >
                          <p className="text-sm">{msg.text}</p>
                          <p
                            className={`text-xs mt-1 ${
                              msg.sender === 'user' ? 'text-blue-200' : 'text-gray-500'
                            }`}
                          >
                            {msg.time}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="p-4 border-t border-gray-200">
                  <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                    <button type="button" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Paperclip className="w-5 h-5 text-gray-600" />
                    </button>
                    <button type="button" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Image className="w-5 h-5 text-gray-600" />
                    </button>
                    <input
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(e as React.FormEvent<HTMLInputElement>)}
                      placeholder="Type your message..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent"
                    />
                    <button
                      type="submit"
                      className="p-2 bg-[#1E3A8A] text-white rounded-lg hover:bg-[#1E40AF] transition-colors"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-500">
                <p>Select a conversation to start messaging</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;
