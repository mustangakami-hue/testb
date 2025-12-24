import { Sparkles, Send, MessageCircle, X } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

export default function AITravelChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: "Hello! 👋 I'm your AI Travel Chatbot. I can help you find the perfect destination, plan your trip, and answer any travel questions. What would you like to know?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('recommend') || lowerMessage.includes('suggest') || lowerMessage.includes('destination')) {
      return "I'd love to help you find the perfect destination! To give you the best recommendations, could you tell me:\n\n1. What's your budget? (e.g., under $1000, $1000-5000, etc.)\n2. How long is your trip? (e.g., 3 days, 1 week, 2 weeks)\n3. Who are you traveling with? (e.g., 2 people, family of 4)\n4. What are your interests? (e.g., adventure, beach, culture, food)\n\nOnce I know these details, I can suggest perfect destinations for you! 🌍✈️";
    }
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return "Hey there! 👋 Welcome to your AI Travel Chatbot! I'm here to help you:\n\n✈️ Find perfect destinations\n🏨 Get travel recommendations\n📅 Plan your itinerary\n💰 Budget tips and tricks\n🎒 Travel advice\n\nWhat would you like to explore today?";
    }
    
    if (lowerMessage.includes('budget') || lowerMessage.includes('price') || lowerMessage.includes('cost')) {
      return "Great question about budget! 💰 Travel costs vary widely depending on the destination:\n\n🟢 Budget Travel (<$1000): Southeast Asia, Central America\n🟡 Mid-range ($1000-5000): Europe, South America\n🔴 Luxury (>$5000): Swiss Alps, Bali resorts, Caribbean\n\nTell me your budget, duration, and interests, and I'll recommend destinations that fit your wallet! 😊";
    }
    
    if (lowerMessage.includes('best time') || lowerMessage.includes('when to go') || lowerMessage.includes('season')) {
      return "Perfect timing question! ⏰ The best time to travel depends on your destination:\n\n🌴 Tropical: Dry season (Nov-Mar)\n🏔️ Mountains: Summer (Jun-Sep)\n🏜️ Desert: Winter (Oct-Apr)\n🌸 Spring blooms: Mar-May\n\nTell me which region you're interested in, and I can give you specific months! 📍";
    }
    
    if (lowerMessage.includes('adventure') || lowerMessage.includes('hike') || lowerMessage.includes('trek')) {
      return "Adventure calls! 🏔️⛰️ Some amazing adventure destinations:\n\n🗻 New Zealand - stunning hiking trails\n🏕️ Patagonia - backpacking paradise\n🧗 Swiss Alps - rock climbing & trekking\n🚵 Costa Rica - zip-lining, rainforest adventures\n\nWhat kind of adventure are you looking for? Let me recommend the perfect spot!";
    }
    
    if (lowerMessage.includes('beach') || lowerMessage.includes('island') || lowerMessage.includes('sea')) {
      return "Beach vibes! 🏖️ Some incredible beach destinations:\n\n🌊 Bali - tropical paradise\n🏝️ Maldives - crystal clear waters\n🌴 Seychelles - untouched beaches\n⛱️ Santorini - stunning views\n🏄 Philippines - island hopping\n\nLooking for relaxation, snorkeling, or surfing? I can narrow it down! 🌅";
    }
    
    if (lowerMessage.includes('culture') || lowerMessage.includes('history') || lowerMessage.includes('museum')) {
      return "Culture enthusiast! 🏛️ Fascinating cultural destinations:\n\n🗿 Egypt - ancient wonders\n🏯 Japan - temples and traditions\n🕌 Turkey - historical crossroads\n🎨 Italy - art and architecture\n🌾 Peru - Machu Picchu and heritage\n\nWhat era or culture interests you most? 📚✨";
    }
    
    if (lowerMessage.includes('food') || lowerMessage.includes('cuisine') || lowerMessage.includes('restaurant')) {
      return "Foodie adventure! 🍜 Top culinary destinations:\n\n🍝 Italy - pasta, risotto, wine\n🍣 Japan - sushi, ramen, izakayas\n🌶️ Thailand - spicy curries, street food\n🥘 Spain - paella, tapas, jamón\n🍜 Vietnam - pho, banh mi, coffee\n\nAny cuisine preference? I'll find you the best food scene! 👨‍🍳";
    }
    
    if (lowerMessage.includes('itinerary') || lowerMessage.includes('plan') || lowerMessage.includes('schedule')) {
      return "Let's plan your perfect itinerary! 📅 To create a great travel plan, I need to know:\n\n📍 Where are you going?\n⏱️ How many days do you have?\n👥 Who's traveling with you?\n💰 What's your daily budget?\n🎯 What are your main interests?\n\nShare these details, and I'll create a day-by-day itinerary! ✈️";
    }
    
    return "That's a great question! 🤔 I can help with:\n\n✈️ Destination recommendations\n📅 Itinerary planning\n💰 Budget tips\n🎒 Packing advice\n🏨 Accommodation suggestions\n🍽️ Food recommendations\n🗺️ Visa & travel requirements\n\nAsk me anything about your next adventure! 🌍";
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate bot thinking time
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: generateBotResponse(inputValue),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsLoading(false);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 rounded-full shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105 flex items-center space-x-2 group animate-bounce"
        >
          <MessageCircle className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span className="font-semibold">Travel Assistant</span>
        </button>
      )}

      {isOpen && (
        <div className="bg-white rounded-3xl shadow-2xl w-96 h-[600px] flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-6 h-6 animate-spin" />
              <div>
                <h3 className="text-xl font-bold">AI Travel Assistant</h3>
                <p className="text-xs text-blue-100">Always here to help plan your trip</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-3 rounded-2xl ${
                    message.type === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : 'bg-white border border-gray-200 text-gray-900 rounded-bl-none shadow-sm'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  <span className={`text-xs mt-1 block ${
                    message.type === 'user' ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 text-gray-900 px-4 py-3 rounded-2xl rounded-bl-none shadow-sm">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          {messages.length <= 2 && (
            <div className="px-4 py-2 border-t border-gray-200 bg-white">
              <p className="text-xs text-gray-500 mb-2">Quick suggestions:</p>
              <div className="flex flex-wrap gap-2">
                {['Recommend destinations', 'Budget tips', 'Adventure trips'].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => {
                      setInputValue(suggestion);
                      setTimeout(() => handleSendMessage(), 100);
                    }}
                    className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full hover:bg-blue-100 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="border-t border-gray-200 p-4 bg-white">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about destinations, budget, or trip planning..."
                className="flex-1 px-4 py-3 rounded-full border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
