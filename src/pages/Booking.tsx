import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Users, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/booking.css';

interface BookingFormData {
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: number;
  specialRequest: string;
}

export default function Booking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, isLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const propertyId = searchParams.get('propertyId');
  const listingId = searchParams.get('listingId') || propertyId; // Support both names
  const propertyName = searchParams.get('propertyName') || 'Property';
  const hostId = searchParams.get('hostId');

  const [formData, setFormData] = useState<BookingFormData>({
    checkInDate: '',
    checkOutDate: '',
    numberOfGuests: 1,
    specialRequest: ''
  });

  if (isLoading) {
    return <div className="booking-page"><p>Loading...</p></div>;
  }

  if (!user) {
    return (
      <div className="booking-page">
        <div className="booking-error">
          <AlertCircle size={48} />
          <h1>Login Required</h1>
          <p>Please log in to book a property.</p>
          <button onClick={() => navigate('/login')}>Go to Login</button>
        </div>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'numberOfGuests' ? parseInt(value) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Validate dates
      if (!formData.checkInDate || !formData.checkOutDate) {
        throw new Error('Please select check-in and check-out dates');
      }

      if (new Date(formData.checkInDate) >= new Date(formData.checkOutDate)) {
        throw new Error('Check-out date must be after check-in date');
      }

      if (formData.numberOfGuests < 1) {
        throw new Error('Please select at least 1 guest');
      }

      // Create booking record
      const bookingData = {
        listingId: listingId || propertyId,
        hostId,
        guestId: user.id,
        guestName: `${user.firstName} ${user.lastName}`,
        guestEmail: user.email,
        guestPhone: user.phone || '',
        checkInDate: formData.checkInDate,
        checkOutDate: formData.checkOutDate,
        numberOfGuests: formData.numberOfGuests,
        specialRequest: formData.specialRequest,
        status: 'PENDING'
      };

      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(bookingData)
      });

      if (!response.ok) {
        throw new Error('Failed to create booking');
      }

      const data = await response.json();

      // Redirect to message page to negotiate with host
      navigate('/booking-confirmation', {
        state: {
          bookingId: data.data.id,
          propertyName,
          hostId,
          checkInDate: formData.checkInDate,
          checkOutDate: formData.checkOutDate,
          numberOfGuests: formData.numberOfGuests
        }
      });
    } catch (err: unknown) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-page">
      <div className="booking-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          <ArrowLeft size={20} />
          Back
        </button>
        <h1>Book {propertyName}</h1>
      </div>

      <div className="booking-container">
        <div className="booking-form-card">
          <div className="form-header">
            <h2>Your Booking Details</h2>
            <p className="form-subtitle">Fill in your details to request a booking</p>
          </div>

          {error && (
            <div className="error-banner">
              <AlertCircle size={20} />
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Guest Info Section */}
            <div className="form-section">
              <h3>Guest Information</h3>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={`${user.firstName} ${user.lastName}`}
                  disabled
                  className="form-input disabled"
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={user.email}
                  disabled
                  className="form-input disabled"
                />
              </div>
              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  defaultValue={user.phone || ''}
                  required
                  className="form-input"
                />
              </div>
            </div>

            {/* Dates Section */}
            <div className="form-section">
              <h3>Stay Dates</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Check-in Date *</label>
                  <div className="input-with-icon">
                    <Calendar size={18} />
                    <input
                      type="date"
                      name="checkInDate"
                      value={formData.checkInDate}
                      onChange={handleInputChange}
                      required
                      className="form-input"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Check-out Date *</label>
                  <div className="input-with-icon">
                    <Calendar size={18} />
                    <input
                      type="date"
                      name="checkOutDate"
                      value={formData.checkOutDate}
                      onChange={handleInputChange}
                      required
                      className="form-input"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Guests Section */}
            <div className="form-section">
              <h3>Guests</h3>
              <div className="form-group">
                <label>Number of Guests *</label>
                <div className="input-with-icon">
                  <Users size={18} />
                  <select
                    name="numberOfGuests"
                    value={formData.numberOfGuests}
                    onChange={handleInputChange}
                    className="form-input"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Special Request Section */}
            <div className="form-section">
              <h3>Special Requests</h3>
              <div className="form-group">
                <label>Message to Host (Optional)</label>
                <textarea
                  name="specialRequest"
                  value={formData.specialRequest}
                  onChange={handleInputChange}
                  placeholder="Add any special requests or questions for the host..."
                  rows={4}
                  className="form-textarea"
                />
                <p className="form-hint">Share any special requests, questions about amenities, or introduce yourself to the host.</p>
              </div>
            </div>

            <button 
              type="submit" 
              className="submit-btn"
              disabled={loading}
            >
              {loading ? 'Creating Booking...' : 'Request Booking'}
            </button>
          </form>

          <div className="booking-info">
            <p>✓ No payment required - negotiate directly with the host</p>
            <p>✓ Host will respond to your request via messages</p>
          </div>
        </div>

        {/* Summary Card */}
        <div className="booking-summary">
          <div className="summary-card">
            <h4>Booking Summary</h4>
            <div className="summary-item">
              <span>Property</span>
              <span className="value">{propertyName}</span>
            </div>
            <div className="summary-item">
              <span>Check-in</span>
              <span className="value">{formData.checkInDate || '-'}</span>
            </div>
            <div className="summary-item">
              <span>Check-out</span>
              <span className="value">{formData.checkOutDate || '-'}</span>
            </div>
            <div className="summary-item">
              <span>Guests</span>
              <span className="value">{formData.numberOfGuests}</span>
            </div>
            <div className="summary-divider"></div>
            <p className="summary-note">
              💬 After booking, you'll be able to message the host directly to discuss pricing and details.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
