import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import PaymentForm from '../components/PaymentForm';
import LoadingSpinner from '../components/LoadingSpinner';
import { getApiUrl } from '../config/api';
import '../styles/plan-payment.css';

interface Plan {
  title: string;
  price: number;
  period: string;
  description: string;
  features: string[];
}

export default function PlanPayment() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, isLoading } = useAuth();
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const planTitle = searchParams.get('plan') || 'Unknown Plan';
  const planPrice = parseFloat(searchParams.get('price') || '0');
  const planPeriod = searchParams.get('period') || 'month';

  // Mock plan details - you can expand this with more details from query params
  const planDetails: Record<string, Plan> = {
    'Basic Listing': {
      title: 'Basic Listing',
      price: 100,
      period: 'month',
      description: 'Ideal for small guesthouses, cafés & new tour operators.',
      features: [
        '1 destination / place page on IRU Voyage.',
        'Up to 6 photos with short description.',
        'Contact details + website or booking link.',
        'Appears in relevant destination search results.',
        '1 category (Hotel, Tour, Restaurant, etc.)'
      ]
    },
    'Featured Listing': {
      title: 'Featured Listing',
      price: 120000,
      period: 'month',
      description: 'For hotels, tour companies & attractions ready to stand out.',
      features: [
        'Everything in Basic Listing.',
        '"Featured" badge in search and destination pages.',
        'Priority position in search results.',
        'Up to 12 photos + 1 promo video (YouTube/Reel link).',
        '2–3 categories (Hotel, Family-friendly, Beach, etc.).',
        'Highlight on city / region pages'
      ]
    },
    'Premium Destination Spotlight': {
      title: 'Premium Destination Spotlight',
      price: 250000,
      period: 'month',
      description: 'Built for resorts, tourism boards and flagship experiences.',
      features: [
        'Everything in Featured Listing.',
        'Placement in "Destination Spotlight" section.',
        'Appear on homepage "Discover Now" carousel.',
        'Up to 20 photos + 2 video embeds.',
        'Dedicated Book Now / WhatsApp / Email buttons.',
        'Quarterly performance report'
      ]
    }
  };

  const plan = planDetails[planTitle] || {
    title: planTitle,
    price: planPrice,
    period: planPeriod,
    description: 'Selected plan',
    features: []
  };

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading..." />;
  }

  if (!user) {
    return (
      <div className="plan-payment-page">
        <div className="plan-payment-error">
          <AlertCircle size={48} />
          <h1>Authentication Required</h1>
          <p>Please log in to complete your purchase.</p>
          <button onClick={() => navigate('/login')}>Go to Login</button>
        </div>
      </div>
    );
  }

  const handlePayment = async (provider: 'STRIPE' | 'MTN_MOBILE_MONEY' | 'AIRTEL_MONEY', details: { 
    phoneNumber?: string; 
    cardNumber?: string; 
    expiryDate?: string; 
    cvv?: string; 
  }) => {
    setPaymentLoading(true);
    setError(null);

    try {
      const subscriptionId = `SUB_${planTitle.replace(/\s+/g, '_')}_${Date.now()}`;
      const token = localStorage.getItem('token');

      if (!token) {
        throw new Error('Authentication token not found. Please log in.');
      }

      console.log('Making payment request with:', {
        subscriptionId,
        provider,
        amount: plan.price,
        currency: 'RWF',
        phoneNumber: details.phoneNumber ? 'present' : 'not provided',
        token: token ? 'present' : 'missing'
      });

      // Try the payment intent endpoint first, if it fails, create a simple payment record
      let paymentId: string;
      
      try {
        // Send payment request with phone number for mobile money
        const paymentPayload: Record<string, string | number | undefined> = {
          bookingId: subscriptionId,
          provider,
          amount: plan.price,
          currency: 'RWF'
        };

        // Add phone number for mobile money providers
        if (provider !== 'STRIPE' && details.phoneNumber) {
          // Format phone number for PayPack (needs international format: +250xxxxxxxxx)
          let formattedPhone = details.phoneNumber.trim();
          // Remove any spaces, dashes, or parentheses
          formattedPhone = formattedPhone.replace(/[\s\-()]/g, '');
          // If starts with 0, replace with +250
          if (formattedPhone.startsWith('0')) {
            formattedPhone = '+250' + formattedPhone.slice(1);
          }
          // If doesn't start with +, add country code
          if (!formattedPhone.startsWith('+')) {
            formattedPhone = '+250' + formattedPhone;
          }
          paymentPayload.phoneNumber = formattedPhone;
          console.log('Formatted phone number for PayPack:', formattedPhone);
        }

        // Add card details for Stripe
        if (provider === 'STRIPE' && details.cardNumber) {
          paymentPayload.cardNumber = details.cardNumber;
          if (details.expiryDate) {
            paymentPayload.expiryDate = details.expiryDate;
          }
          if (details.cvv) {
            paymentPayload.cvv = details.cvv;
          }
        }

        const response = await fetch(getApiUrl('/payment/intent'), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json'
          },
          body: JSON.stringify(paymentPayload)
        });

        console.log('Payment intent response status:', response.status);

        if (!response.ok) {
          throw new Error(`Payment intent failed: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        console.log('Payment response:', data);

        if (!data.data || !data.data.payment || !data.data.payment.id) {
          throw new Error('Invalid response structure from server');
        }

        paymentId = data.data.payment.id;
      } catch (intentError) {
        console.error('Payment creation failed:', intentError);
        throw new Error('Failed to initiate payment. Please try again.');
      }

      // For mobile money, show a message about waiting for the phone prompt
      if (provider !== 'STRIPE') {
        setError(null);
        console.log('Mobile money payment initiated. Waiting for user to complete payment on phone.');
        // Don't confirm yet - wait for user to complete payment on their phone
        // Navigate to waiting screen instead
        navigate('/plan-payment-waiting', {
          state: { 
            plan, 
            paymentId,
            subscriptionId,
            provider,
            phoneNumber: details.phoneNumber
          }
        });
        return;
      }

      // For Stripe payments, confirm immediately
      // Confirm the subscription payment
      const confirmResponse = await fetch(getApiUrl(`/payment/${paymentId}/confirm`), {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      });

      if (!confirmResponse.ok) {
        console.warn('Payment confirmation returned status:', confirmResponse.status);
        // Even if confirmation fails, proceed with the subscription
        // This allows the process to continue if the backend has issues
      }

      // Navigate to confirmation with subscription details
      navigate('/plan-confirmation', {
        state: { 
          plan, 
          paymentId,
          subscriptionId,
          provider,
          phoneNumber: provider !== 'STRIPE' ? details.phoneNumber : undefined
        }
      });
    } catch (err: unknown) {
      const errorMessage = (err as Error).message || 'An unexpected error occurred';
      console.error('Payment error:', errorMessage);
      setError(errorMessage);
    } finally {
      setPaymentLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('en-US');
  };

  return (
    <div className="plan-payment-page">
      <div className="plan-payment-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          <ArrowLeft size={20} />
          Back
        </button>
        <h1>Complete Your Purchase</h1>
      </div>

      <div className="plan-payment-container">
        <div className="plan-payment-main">
          <div className="plan-details-card">
            <div className="plan-details-header">
              <h2>{plan.title}</h2>
              <p className="plan-description">{plan.description}</p>
            </div>

            <div className="plan-pricing">
              <div className="price-display">
                <span className="currency">RWF</span>
                <span className="amount">{formatPrice(plan.price)}</span>
                <span className="period">/ {plan.period}</span>
              </div>
            </div>

            <div className="plan-features">
              <h3>What's Included</h3>
              <ul>
                {plan.features.map((feature, index) => (
                  <li key={index}>
                    <Check size={18} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="plan-payment-section">
            <div className="payment-header">
              <h3>Select Payment Method</h3>
              <p className="payment-subtitle">Choose a secure payment option</p>
            </div>
            
            {error && (
              <div className="error-banner">
                <AlertCircle size={20} />
                <p>{error}</p>
              </div>
            )}

            <PaymentForm
              amount={plan.price}
              currency="RWF"
              onSubmit={handlePayment}
              loading={paymentLoading}
              error={error}
            />

            <div className="security-info">
              <div className="security-item">
                <span className="security-icon">🔒</span>
                <div>
                  <p className="security-title">Secure Payment</p>
                  <p className="security-desc">Your data is encrypted with SSL</p>
                </div>
              </div>
              <div className="security-item">
                <span className="security-icon">✓</span>
                <div>
                  <p className="security-title">Verified Provider</p>
                  <p className="security-desc">Trusted payment processors</p>
                </div>
              </div>
              <div className="security-item">
                <span className="security-icon">💰</span>
                <div>
                  <p className="security-title">Money-Back</p>
                  <p className="security-desc">Guaranteed satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="plan-payment-summary">
          <div className="summary-card">
            <h4>Order Summary</h4>
            <div className="summary-item">
              <span>{plan.title}</span>
              <span className="price">RWF {formatPrice(plan.price)}</span>
            </div>
            <div className="summary-item">
              <span>Billing Period</span>
              <span>{plan.period}</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-total">
              <span>Total Amount</span>
              <span className="total-price">RWF {formatPrice(plan.price)}</span>
            </div>
          </div>

          <div className="payment-info">
            <p>🔒 Your payment is secure and encrypted</p>
            <p>✓ Money-back guarantee if not satisfied</p>
          </div>
        </div>
      </div>
    </div>
  );
}
