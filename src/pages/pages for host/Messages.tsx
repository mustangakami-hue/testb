import { Send, Loader } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getApiUrl } from '../../config/api';

interface Conversation {
  id: string;
  otherUserName: string;
  otherUserPhoto?: string;
  lastMessage?: string;
  lastMessageAt?: string;
  bookingId?: string;
}

interface Message {
  id: string;
  senderId: string;
  message: string;
  createdAt: string;
}

function Messages() {
  const { token, user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState('');

  // Fetch conversations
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
          if (convList.length > 0 && !selectedChat) {
            setSelectedChat(convList[0].id);
          }
        } else {
          setError('Failed to load conversations');
        }
      } catch (err) {
        console.error('Error fetching conversations:', err);
        setError('Error loading conversations');
      } finally {
        setLoading(false);
      }
    };

    fetchConversations();
  }, [token, user, selectedChat]);

  // Fetch messages for selected conversation
  useEffect(() => {
    const fetchMessages = async () => {
      if (!token || !selectedChat) return;

      try {
        const res = await fetch(getApiUrl(`/messages/conversation/${selectedChat}`), {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (res.ok) {
          const data = await res.json();
          const msgList = data.data || data || [];
          setMessages(Array.isArray(msgList) ? msgList : []);
        }
      } catch (err) {
        console.error('Error fetching messages:', err);
      }
    };

    fetchMessages();
  }, [token, selectedChat]);

  const handleSendMessage = async () => {
    if (!messageInput.trim() || !selectedChat) return;

    try {
      const res = await fetch(getApiUrl('/messages'), {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          conversationId: selectedChat,
          message: messageInput
        })
      });

      if (res.ok) {
        setMessageInput('');
        // Refetch messages
        const res = await fetch(getApiUrl(`/messages/conversation/${selectedChat}`), {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        if (res.ok) {
          const data = await res.json();
          const msgList = data.data || data || [];
          setMessages(Array.isArray(msgList) ? msgList : []);
        }
      }
    } catch (err) {
      console.error('Error sending message:', err);
    }
  };

  const selectedConversation = conversations.find(c => c.id === selectedChat);

  if (loading) {
    return (
      <div className="p-4 sm:p-6 flex items-center justify-center min-h-screen">
        <Loader className="animate-spin text-[#1e40af]" size={40} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 sm:p-6">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      </div>
    );
  }
  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Messages</h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">Communicate with your guests</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
        {/* Conversations List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Conversations</h2>
          </div>
          <div className="overflow-y-auto h-full">
            {conversations.length === 0 ? (
              <div className="p-4 text-center text-gray-500 text-sm">No conversations yet</div>
            ) : (
              conversations.map((conversation) => (
                <div 
                  key={conversation.id} 
                  onClick={() => setSelectedChat(conversation.id)}
                  className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${selectedChat === conversation.id ? 'bg-blue-50' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <img 
                      src={conversation.otherUserPhoto || 'https://via.placeholder.com/40'} 
                      alt={conversation.otherUserName} 
                      className="w-10 h-10 rounded-full object-cover" 
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-gray-900 truncate">{conversation.otherUserName}</h3>
                        <span className="text-xs text-gray-500">
                          {conversation.lastMessageAt ? new Date(conversation.lastMessageAt).toLocaleDateString() : 'N/A'}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 truncate">{conversation.bookingId ? 'Booking negotiation' : 'Message'}</p>
                      <p className="text-sm text-gray-700 truncate mt-1">{conversation.lastMessage || 'No messages'}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Message Thread */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
          {selectedConversation ? (
            <>
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <img 
                    src={selectedConversation.otherUserPhoto || 'https://via.placeholder.com/40'} 
                    alt={selectedConversation.otherUserName} 
                    className="w-10 h-10 rounded-full object-cover" 
                  />
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{selectedConversation.otherUserName}</h3>
                    <p className="text-xs text-gray-600">Booking negotiation</p>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 ? (
                  <div className="text-center text-gray-500 text-sm py-8">No messages yet</div>
                ) : (
                  messages.map((message) => (
                    <div key={message.id} className={`flex ${message.senderId === user?.id ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.senderId === user?.id
                          ? 'bg-[#1e40af] text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}>
                        <p className="text-sm">{message.message}</p>
                        <p className={`text-xs mt-1 ${message.senderId === user?.id ? 'text-blue-100' : 'text-gray-500'}`}>
                          {new Date(message.createdAt).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="p-4 border-t border-gray-200">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type your message..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleSendMessage();
                      }
                    }}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e40af] focus:border-transparent"
                  />
                  <button 
                    onClick={handleSendMessage}
                    className="px-4 py-2 bg-[#1e40af] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors"
                  >
                    <Send size={16} />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
              <p>Select a conversation to start messaging</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Messages;
