import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CheckCircle, Download, Share2 } from 'lucide-react';
import '../styles/plan-confirmation.css';

interface PlanDetails {
  title: string;
  price: number;
  period: string;
  features: string[];
}

export default function PlanConfirmation() {
  const navigate = useNavigate();
  const location = useLocation();
  const [plan, setPlan] = useState<PlanDetails | null>(null);
  const [paymentId, setPaymentId] = useState<string>('');

  useEffect(() => {
    if (location.state?.plan) {
      setPlan(location.state.plan);
      setPaymentId(location.state.paymentId || '');
    } else {
      navigate('/pricing');
    }
  }, [location.state, navigate]);

  const handleDownloadReceipt = () => {
    const receiptContent = `
PAYMENT RECEIPT
===============
Plan: ${plan?.title}
Amount: RWF ${plan?.price?.toLocaleString()}
Period: ${plan?.period}
Payment ID: ${paymentId}
Date: ${new Date().toLocaleDateString()}
Status: COMPLETED

Thank you for your purchase!
    `;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(receiptContent));
    element.setAttribute('download', `receipt-${paymentId}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (!plan) {
    return <div>Loading...</div>;
  }

  return (
    <div className="plan-confirmation-page">
      <div className="confirmation-content">
        <div className="confirmation-icon">
          <CheckCircle size={80} />
        </div>

        <h1>Payment Successful!</h1>
        <p className="confirmation-subtitle">
          Your {plan.title} plan is now active
        </p>

        <div className="confirmation-card">
          <div className="confirmation-header">
            <h2>{plan.title}</h2>
            <div className="status-badge">ACTIVE</div>
          </div>

          <div className="confirmation-details">
            <div className="detail-item">
              <span className="label">Plan</span>
              <span className="value">{plan.title}</span>
            </div>
            <div className="detail-item">
              <span className="label">Amount Paid</span>
              <span className="value">RWF {plan.price?.toLocaleString()}</span>
            </div>
            <div className="detail-item">
              <span className="label">Billing Period</span>
              <span className="value">{plan.period}</span>
            </div>
            <div className="detail-item">
              <span className="label">Payment ID</span>
              <span className="value">{paymentId}</span>
            </div>
            <div className="detail-item">
              <span className="label">Date</span>
              <span className="value">{new Date().toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        <div className="confirmation-features">
          <h3>You now have access to:</h3>
          <ul>
            {plan.features && plan.features.map((feature: string, index: number) => (
              <li key={index}>✓ {feature}</li>
            ))}
          </ul>
        </div>

        <div className="confirmation-actions">
          <button onClick={handleDownloadReceipt} className="btn btn-secondary">
            <Download size={18} />
            Download Receipt
          </button>
          <button className="btn btn-secondary">
            <Share2 size={18} />
            Share
          </button>
        </div>

        <div className="confirmation-cta">
          <button onClick={() => navigate('/host')} className="btn btn-primary">
            Go to Dashboard
          </button>
          <button onClick={() => navigate('/pricing')} className="btn btn-tertiary">
            Browse More Plans
          </button>
        </div>

        <div className="confirmation-help">
          <p>
            Questions? <a href="mailto:support@iruvoyage.com">Contact our support team</a>
          </p>
        </div>
      </div>
    </div>
  );
}
