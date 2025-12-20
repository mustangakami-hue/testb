import { useState } from 'react';
import Layout from '../../components/components host/Layout';

export default function HostDashboard() {
  const [currentPage, setCurrentPage] = useState('overview');

  const renderPageContent = () => {
    switch (currentPage) {
      case 'overview':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
            <p className="text-gray-600 mb-8">Welcome to your host dashboard</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-gray-500 text-sm font-medium mb-2">Total Earnings</div>
                <div className="text-3xl font-bold text-gray-900">$12,450</div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-gray-500 text-sm font-medium mb-2">Active Listings</div>
                <div className="text-3xl font-bold text-gray-900">5</div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-gray-500 text-sm font-medium mb-2">Total Bookings</div>
                <div className="text-3xl font-bold text-gray-900">28</div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-gray-500 text-sm font-medium mb-2">Rating</div>
                <div className="text-3xl font-bold text-gray-900">4.8★</div>
              </div>
            </div>
          </div>
        );
      
      case 'properties':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Properties</h1>
            <p className="text-gray-600">Manage your listings and properties</p>
          </div>
        );
      
      case 'bookings':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Bookings</h1>
            <p className="text-gray-600">View and manage your bookings</p>
          </div>
        );
      
      case 'messages':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Messages</h1>
            <p className="text-gray-600">Communicate with your guests</p>
          </div>
        );
      
      case 'reviews':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Reviews</h1>
            <p className="text-gray-600">View guest reviews and ratings</p>
          </div>
        );
      
      case 'earnings':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Earnings</h1>
            <p className="text-gray-600">Track your earnings and payouts</p>
          </div>
        );
      
      case 'settings':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
            <p className="text-gray-600">Manage your account settings</p>
          </div>
        );
      
      default:
        return <div>Page not found</div>;
    }
  };

  return (
    <Layout currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPageContent()}
    </Layout>
  );
}
