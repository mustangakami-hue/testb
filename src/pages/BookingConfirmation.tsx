import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Send, ChevronLeft, Clock, AlertCircle } from 'lucide-react';
import '../styles/booking-confirmation.css';

interface Message {
  id: string;
  sender: string;
  senderType: 'guest' | 'host';
  message: string;
  timestamp: string;
}

export default function BookingConfirmation() {
  const navigate = useNavigate();
  const location = useLocation();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messageText, setMessageText] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const bookingId = location.state?.bookingId;
  const propertyName = location.state?.propertyName;
  const checkInDate = location.state?.checkInDate;
  const checkOutDate = location.state?.checkOutDate;
  const numberOfGuests = location.state?.numberOfGuests;

  // Mock initial message from host (in real app, fetch from backend)
  useEffect(() => {
    const initialMessages: Message[] = [
      {
        id: '1',
        sender: 'System',
        senderType: 'host',
        message: `Thanks for your booking request! I'll review it and get back to you shortly to discuss pricing and availability.`,
        timestamp: new Date().toISOString()
      }
    ];
    setMessages(initialMessages);
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    setLoading(true);

    try {
      // Add guest message to UI immediately
      const newMessage: Message = {
        id: Date.now().toString(),
        sender: 'You',
        senderType: 'guest',
        message: messageText,
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, newMessage]);
      setMessageText('');

      // Send to backend
      await fetch(`/api/bookings/${bookingId}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ message: messageText })
      });

      // Simulate host response (in real app, use WebSocket or polling)
      setTimeout(() => {
        const hostResponse: Message = {
          id: Date.now().toString(),
          sender: 'Host',
          senderType: 'host',
          message: `Thanks for your message! Let me check availability and pricing for your dates. I'll confirm the details shortly.`,
          timestamp: new Date().toISOString()
        };
        setMessages(prev => [...prev, hostResponse]);
      }, 2000);
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="booking-confirmation-page">
      <div className="booking-confirmation-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          <ChevronLeft size={20} />
          Back
        </button>
        <div className="header-content">
          <h1>Booking Request Sent</h1>
          <p>{propertyName}</p>
        </div>
      </div>

      <div className="booking-confirmation-container">
        {/* Booking Details Card */}
        <div className="booking-details-card">
          <div className="details-header">
            <div className="status-badge">
              <Clock size={16} />
              <span>Pending Confirmation</span>
            </div>
          </div>

          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-label">Check-in</span>
              <span className="detail-value">{formatDate(checkInDate)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Check-out</span>
              <span className="detail-value">{formatDate(checkOutDate)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Guests</span>
              <span className="detail-value">{numberOfGuests} {numberOfGuests === 1 ? 'Person' : 'People'}</span>
            </div>
          </div>

          <div className="details-info">
            <AlertCircle size={16} />
            <p>The host will contact you via messages to discuss pricing and confirm your booking.</p>
          </div>
        </div>

        {/* Messages Section */}
        <div className="messages-section">
          <div className="messages-header">
            <h3>Conversation with Host</h3>
            <p>Discuss details and negotiate pricing</p>
          </div>

          <div className="messages-container">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`message ${msg.senderType === 'guest' ? 'guest-message' : 'host-message'}`}
              >
                <div className="message-content">
                  <div className="message-sender">{msg.sender}</div>
                  <p className="message-text">{msg.message}</p>
                  <span className="message-time">
                    {new Date(msg.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <form onSubmit={handleSendMessage} className="message-input-form">
            <textarea
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Type your message... Ask about pricing, amenities, availability, etc."
              rows={3}
              className="message-textarea"
              disabled={loading}
            />
            <button
              type="submit"
              className="send-btn"
              disabled={loading || !messageText.trim()}
            >
              <Send size={18} />
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>

        {/* Tips Card */}
        <div className="tips-card">
          <h4>💡 Tips for a Successful Booking</h4>
          <ul>
            <li>Be polite and respectful in your messages</li>
            <li>Ask about exact pricing for your dates</li>
            <li>Clarify amenities and house rules</li>
            <li>Confirm check-in/check-out times</li>
            <li>Discuss any special requests you have</li>
            <li>Once you agree on terms, finalize outside this platform</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
