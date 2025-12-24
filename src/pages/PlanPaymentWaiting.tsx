import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, AlertCircle, Loader, XCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getApiUrl } from '../config/api';
import '../styles/plan-payment-waiting.css';

interface Plan {
  title: string;
  price: number;
  period: string;
}

interface LocationState {
  plan: Plan;
  paymentId: string;
  subscriptionId: string;
  provider: string;
  phoneNumber: string;
}

export default function PlanPaymentWaiting() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'success' | 'failed' | 'cancelled'>('pending');
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [manualConfirmAttempted, setManualConfirmAttempted] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const state = location.state as LocationState | undefined;

  // Poll for payment status - called at top level to follow React Hooks rules
  useEffect(() => {
    // Early returns inside useEffect are allowed
    if (!user || !state || !state.plan) return;

    const token = localStorage.getItem('token');
    if (!token) return;

    const { paymentId } = state;
    let attempts = 0;
    const maxAttempts = 120; // 2 minutes of polling (1 second interval)

    const checkPaymentStatus = async () => {
      setCheckingStatus(true);
      try {
        const response = await fetch(
          getApiUrl(`/payment/${paymentId}/status`),
          {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Accept': 'application/json'
            }
          }
        );

        if (response.ok) {
          const data = await response.json();
          console.log('Payment status response:', data);

          const status = data.data?.status?.toUpperCase();
          const message = data.data?.statusMessage || '';

          if (status === 'SUCCESS' || status === 'SUCCEEDED') {
            setPaymentStatus('success');
            setStatusMessage('Payment successful! Confirming...');
            clearInterval(pollInterval);

            // Confirm the payment after it's been marked as successful
            try {
              const confirmResponse = await fetch(
                getApiUrl(`/payment/${paymentId}/confirm`),
                {
                  method: 'POST',
                  headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json'
                  }
                }
              );

              if (confirmResponse.ok) {
                console.log('Payment confirmed successfully');
                // Navigate to confirmation page after a brief delay
                setTimeout(() => {
                  navigate('/plan-confirmation', {
                    state: {
                      plan: state.plan,
                      paymentId,
                      subscriptionId: state.subscriptionId,
                      provider: state.provider,
                      phoneNumber: state.phoneNumber
                    }
                  });
                }, 2000);
              }
            } catch (confirmError) {
              console.error('Error confirming payment:', confirmError);
            }
          } else if (status === 'CANCELLED') {
            setPaymentStatus('cancelled');
            setStatusMessage(message || 'You cancelled the payment on your phone. Please try again.');
            clearInterval(pollInterval);
          } else if (status === 'FAILED') {
            setPaymentStatus('failed');
            setStatusMessage(message || 'Payment failed. Please check your account and try again.');
            clearInterval(pollInterval);
          }
        }
      } catch (error) {
        console.error('Error checking payment status:', error);
      } finally {
        setCheckingStatus(false);
        attempts++;

        // Stop polling after max attempts
        if (attempts >= maxAttempts) {
          clearInterval(pollInterval);
        }
      }
    };

    // Check status immediately and then every second
    checkPaymentStatus();
    const pollInterval = setInterval(checkPaymentStatus, 1000);

    return () => clearInterval(pollInterval);
  }, [user, state, navigate]);

  // Check if we have valid state - if not, show error
  if (!state || !state.plan) {
    return (
      <div className="payment-waiting-page">
        <div className="payment-error">
          <AlertCircle size={48} />
          <h1>Invalid Session</h1>
          <p>Please start the payment process again.</p>
          <button onClick={() => navigate('/plans')}>Back to Plans</button>
        </div>
      </div>
    );
  }

  const { plan, paymentId, subscriptionId, provider, phoneNumber } = state;

  const handleManualConfirm = async () => {
    setManualConfirmAttempted(true);
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const confirmResponse = await fetch(
        getApiUrl(`/payment/${paymentId}/confirm`),
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json'
          }
        }
      );

      if (confirmResponse.ok) {
        navigate('/plan-confirmation', {
          state: {
            plan,
            paymentId,
            subscriptionId,
            provider,
            phoneNumber
          }
        });
      } else {
        alert('Payment confirmation failed. Please try again.');
      }
    } catch (error) {
      console.error('Error confirming payment:', error);
      alert('An error occurred. Please try again.');
    }
  };

  return (
    <div className="payment-waiting-page">
      <div className="payment-waiting-container">
        {paymentStatus === 'pending' && (
          <>
            <div className="payment-waiting-icon">
              <Loader size={64} className="spinner" />
            </div>
            <h1>Waiting for Payment Confirmation</h1>
            <p className="phone-number">
              A payment prompt has been sent to: <strong>{phoneNumber}</strong>
            </p>
            <p className="instructions">
              Please check your phone and enter your PIN to complete the payment.
            </p>

            {checkingStatus && (
              <div className="checking-status">
                <span>Checking payment status...</span>
              </div>
            )}

            <div className="payment-details">
              <div className="detail-row">
                <span>Plan:</span>
                <strong>{plan.title}</strong>
              </div>
              <div className="detail-row">
                <span>Amount:</span>
                <strong>{plan.price.toLocaleString()} RWF</strong>
              </div>
              <div className="detail-row">
                <span>Provider:</span>
                <strong>{provider}</strong>
              </div>
            </div>

            <div className="manual-confirm">
              <p>Already completed the payment on your phone?</p>
              <button
                onClick={handleManualConfirm}
                disabled={manualConfirmAttempted}
                className="btn-confirm"
              >
                {manualConfirmAttempted ? 'Confirming...' : 'Confirm Payment'}
              </button>
            </div>

            <p className="timeout-notice">
              This page will automatically update when payment is confirmed (up to 2 minutes).
            </p>
          </>
        )}

        {paymentStatus === 'success' && (
          <>
            <div className="payment-success-icon">
              <CheckCircle size={64} />
            </div>
            <h1>Payment Successful!</h1>
            <p>Your subscription has been activated. Redirecting...</p>
          </>
        )}

        {paymentStatus === 'failed' && (
          <>
            <div className="payment-error-icon">
              <AlertCircle size={64} />
            </div>
            <h1>Payment Failed</h1>
            <p>{statusMessage || 'Your payment could not be processed. Please try again.'}</p>
            <button onClick={() => navigate('/plans')} className="btn-retry">
              Back to Plans
            </button>
          </>
        )}

        {paymentStatus === 'cancelled' && (
          <>
            <div className="payment-cancelled-icon">
              <XCircle size={64} />
            </div>
            <h1>Payment Cancelled</h1>
            <p>{statusMessage || 'You cancelled the payment on your phone. Please try again if you wish to proceed.'}</p>
            <div className="payment-cancelled-actions">
              <button onClick={() => navigate('/plans')} className="btn-retry">
                Try Another Plan
              </button>
              <button onClick={() => navigate('/plan-payment', { state })} className="btn-retry-same">
                Retry This Payment
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
