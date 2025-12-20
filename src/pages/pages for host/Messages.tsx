import { Search, Send, Paperclip, MoreVertical, User } from 'lucide-react';
import { useState } from 'react';

function Messages() {
  const [selectedChat, setSelectedChat] = useState(0);

  const conversations = [
    {
      id: 0,
      guest: 'John Smith',
      lastMessage: 'Thank you for the quick response!',
      time: '10:30 AM',
      unread: 0,
      property: 'Sunset Villa',
    },
    {
      id: 1,
      guest: 'Sarah Johnson',
      lastMessage: 'Is early check-in available?',
      time: '9:15 AM',
      unread: 2,
      property: 'Beach House',
    },
    {
      id: 2,
      guest: 'Mike Brown',
      lastMessage: 'Looking forward to our stay!',
      time: 'Yesterday',
      unread: 0,
      property: 'Mountain Cabin',
    },
    {
      id: 3,
      guest: 'Emily Davis',
      lastMessage: 'Can we bring a pet?',
      time: 'Yesterday',
      unread: 1,
      property: 'City Loft',
    },
  ];

  const messages = [
    {
      sender: 'guest',
      text: 'Hi! I have a question about the property.',
      time: '10:15 AM',
    },
    {
      sender: 'host',
      text: 'Hello! I would be happy to help. What would you like to know?',
      time: '10:20 AM',
    },
    {
      sender: 'guest',
      text: 'Is there parking available at the property?',
      time: '10:25 AM',
    },
    {
      sender: 'host',
      text: 'Yes, we have free parking for up to 2 vehicles on the premises.',
      time: '10:28 AM',
    },
    {
      sender: 'guest',
      text: 'Thank you for the quick response!',
      time: '10:30 AM',
    },
  ];

  return (
    <div className="p-6 h-[calc(100vh-5rem)]">
      <div className="h-full bg-white rounded-xl shadow-sm border border-gray-200 flex overflow-hidden">
        <div className="w-80 border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1e40af] focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedChat(conv.id)}
                className={`w-full p-4 flex items-start gap-3 hover:bg-gray-50 transition-colors border-b border-gray-100 ${
                  selectedChat === conv.id ? 'bg-blue-50' : ''
                }`}
              >
                <div className="w-12 h-12 bg-[#1e40af] rounded-full flex items-center justify-center flex-shrink-0">
                  <User size={24} className="text-white" />
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-gray-900">{conv.guest}</span>
                    <span className="text-xs text-gray-500">{conv.time}</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-1">{conv.property}</p>
                  <p className="text-sm text-gray-600 truncate">{conv.lastMessage}</p>
                </div>
                {conv.unread > 0 && (
                  <div className="w-5 h-5 bg-[#1e40af] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xs text-white font-medium">{conv.unread}</span>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#1e40af] rounded-full flex items-center justify-center">
                <User size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{conversations[selectedChat].guest}</h3>
                <p className="text-sm text-gray-500">{conversations[selectedChat].property}</p>
              </div>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <MoreVertical size={20} className="text-gray-600" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message, idx) => (
              <div
                key={idx}
                className={`flex ${message.sender === 'host' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-md rounded-2xl px-4 py-3 ${
                    message.sender === 'host'
                      ? 'bg-[#1e40af] text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p
                    className={`text-xs mt-1 ${
                      message.sender === 'host' ? 'text-blue-200' : 'text-gray-500'
                    }`}
                  >
                    {message.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Paperclip size={20} className="text-gray-600" />
              </button>
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e40af] focus:border-transparent"
              />
              <button className="px-6 py-2 bg-[#1e40af] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors font-medium flex items-center gap-2">
                <Send size={18} />
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Messages;
