import { Search, ChevronRight, MessageCircle, Users, Shield, CreditCard, Send } from 'lucide-react';
import { useState } from 'react';
import '../styles/shared-pages.css';

export default function Help() {
  const [showHostInquiry, setShowHostInquiry] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    location: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const categories = [
    {
      icon: MessageCircle,
      title: 'Getting Started',
      description: 'Learn how to use IRU Voyage',
      topics: ['Creating an account', 'How to book', 'Finding listings', 'Account settings']
    },
    {
      icon: Users,
      title: 'Guests',
      description: 'Help for travelers',
      topics: ['How to search and filter', 'Understanding prices', 'Messaging hosts', 'Reviews and ratings']
    },
    {
      icon: Shield,
      title: 'Safety & Trust',
      description: 'Your safety is important',
      topics: ['Safety tips', 'Verified hosts', 'Identity verification', 'Cancellation policies']
    },
    {
      icon: CreditCard,
      title: 'Payments & Refunds',
      description: 'Questions about payments',
      topics: ['Payment methods', 'Refund process', 'Billing issues', 'Currency conversion']
    }
  ];

  const handleInquiryChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setInquiryForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await fetch('http://localhost:3000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiryForm),
      });

      if (response.ok) {
        setSubmitted(true);
        setInquiryForm({ name: '', email: '', phoneNumber: '', location: '', message: '' });
        setTimeout(() => {
          setShowHostInquiry(false);
          setSubmitted(false);
        }, 3000);
      }
    } catch (error) {
      console.error('Error submitting inquiry:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="shared-page-container">
      <div className="shared-page-hero">
        <h1>How can we help?</h1>
        <p>Find answers to your questions</p>
        
        <div className="search-box">
          <Search size={20} />
          <input type="text" placeholder="Search for help..." />
        </div>
      </div>

      <div className="shared-page-content">
        <div className="categories-grid">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div key={category.title} className="category-card">
                <div className="category-header">
                  <Icon size={32} />
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>
                <ul className="category-topics">
                  {category.topics.map((topic) => (
                    <li key={topic}>
                      <a href="#" className="topic-link">
                        {topic}
                        <ChevronRight size={16} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Host Inquiry Section */}
        <div className="mt-12 border-t pt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">🏠 Want to Become a Host?</h2>
          <p className="text-gray-600 mb-6">Interested in hosting on IRU Voyage? Send us a message and our team will get back to you with information about hosting requirements and next steps.</p>
          
          {!showHostInquiry ? (
            <button
              onClick={() => setShowHostInquiry(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              <MessageCircle size={20} />
              Start Host Inquiry
            </button>
          ) : (
            <div className="bg-white border border-gray-200 rounded-lg p-6 max-w-2xl">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="text-4xl mb-3">✅</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Thank you for your interest!</h3>
                  <p className="text-gray-600">Our team will review your inquiry and contact you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmitInquiry} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-1">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={inquiryForm.name}
                      onChange={handleInquiryChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-1">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={inquiryForm.email}
                      onChange={handleInquiryChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-1">Phone Number</label>
                      <input
                        type="tel"
                        name="phoneNumber"
                        value={inquiryForm.phoneNumber}
                        onChange={handleInquiryChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="+250 XXX XXX XXX"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-1">Location</label>
                      <input
                        type="text"
                        name="location"
                        value={inquiryForm.location}
                        onChange={handleInquiryChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="City/Region"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-1">Tell us about yourself and why you want to host *</label>
                    <textarea
                      name="message"
                      value={inquiryForm.message}
                      onChange={handleInquiryChange}
                      required
                      rows={5}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      placeholder="Tell us about your property, hosting experience, and what you hope to achieve..."
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <Send size={16} />
                      {submitting ? 'Sending...' : 'Send Inquiry'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowHostInquiry(false)}
                      className="px-6 py-2 border border-gray-300 text-gray-900 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>

        <div className="help-contact">
          <h2>Still need help?</h2>
          <p>Our support team is available 24/7</p>
          <div className="contact-buttons">
            <button className="btn-primary">Contact Support</button>
            <button className="btn-secondary">Live Chat</button>
          </div>
        </div>
      </div>
    </div>
  );
}
