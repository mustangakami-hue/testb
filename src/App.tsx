import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';
import UserLayout from './layouts/UserLayout';
import ErrorBoundary from './components/ErrorBoundary';
import Home from './pages/Home';
import Listings from './pages/Listings';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import EmailVerification from './pages/EmailVerification';
import PropertyDetail from './pages/PropertyDetail';
import Checkout from './pages/Checkout';
import BookingConfirmation from './pages/BookingConfirmation';
import VisitRwanda from './pages/Rwanda';
import Help from './pages/Help';
import Safety from './pages/Safety';
import About from './pages/About';
import Careers from './pages/Careers';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Hosting from './pages/Hosting';
import Pricing from './pages/Pricing';
import PlanPayment from './pages/PlanPayment';
import PlanConfirmation from './pages/PlanConfirmation';
import PlanPaymentWaiting from './pages/PlanPaymentWaiting';
import HostOnboarding from './pages/HostOnboarding';
import HostDashboard from './pages/host/HostDashboard';
import Experiences from './pages/Experiences';
import ExperienceDetail from './pages/ExperienceDetail';
import AdminDashboard from './pages/pages ADMIN/Dashboard';
import AdminUsers from './pages/pages ADMIN/Users';
import AdminProperties from './pages/pages ADMIN/Properties';
import AdminBookings from './pages/pages ADMIN/Bookings';
import AdminAnalytics from './pages/pages ADMIN/Analytics';
import UserDashboard from './pages/pages FOR USER/Dashboard';
import UserBookings from './pages/pages FOR USER/Bookings';
import UserTrips from './pages/pages FOR USER/Trips';
import UserFavorites from './pages/pages FOR USER/Favorites';
import UserMessages from './pages/pages FOR USER/Messages';
import UserProfile from './pages/pages FOR USER/Profile';
import UserSettings from './pages/pages FOR USER/Settings';
import './styles/global.css';
import './styles/dashboard.css';

function ProtectedRoute({ children, adminOnly = false, hostOnly = false, clientOnly = false }: { children: React.ReactNode; adminOnly?: boolean; hostOnly?: boolean; clientOnly?: boolean }) {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return <div className="loading-screen">Loading...</div>;
  }
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  if (adminOnly && user.role !== 'ADMIN') {
    return <Navigate to="/account" />;
  }

  if (hostOnly && user.role !== 'HOST' && user.role !== 'ADMIN') {
    return <Navigate to="/account" />;
  }

  if (clientOnly && user.role !== 'CLIENT' && user.role !== 'ADMIN') {
    return <Navigate to="/" />;
  }
  
  return <>{children}</>;
}

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/listings" element={<Listings />} />
              <Route path="/listing/:id" element={<Listings />} />
              <Route path="/property/:id" element={<PropertyDetail />} />
              <Route path="/experiences" element={<Experiences />} />
              <Route path="/experience/:id" element={<ExperienceDetail />} />
              <Route path="/host-onboarding" element={<HostOnboarding />} />
              <Route path="/visit-rwanda" element={<VisitRwanda />} />
              <Route path="/help" element={<Help />} />
              <Route path="/safety" element={<Safety />} />
              <Route path="/about" element={<About />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/hosting" element={<Hosting />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/plan-payment" element={<PlanPayment />} />
              <Route path="/plan-confirmation" element={<PlanConfirmation />} />
              <Route path="/plan-payment-waiting" element={<PlanPaymentWaiting />} />
            </Route>
            
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/verify-email" element={<EmailVerification />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
            </Route>
            
            <Route path="/checkout/:bookingId" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
            <Route path="/booking-confirmation/:bookingId" element={<ProtectedRoute><BookingConfirmation /></ProtectedRoute>} />
            
            <Route path="/host" element={<ProtectedRoute hostOnly><HostDashboard /></ProtectedRoute>} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/dashboard" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/users" element={<ProtectedRoute adminOnly><AdminUsers /></ProtectedRoute>} />
            <Route path="/admin/properties" element={<ProtectedRoute adminOnly><AdminProperties /></ProtectedRoute>} />
            <Route path="/admin/bookings" element={<ProtectedRoute adminOnly><AdminBookings /></ProtectedRoute>} />
            <Route path="/admin/analytics" element={<ProtectedRoute adminOnly><AdminAnalytics /></ProtectedRoute>} />
            
            {/* User/Client Routes */}
            <Route path="/account" element={<ProtectedRoute clientOnly><UserLayout page="dashboard"><UserDashboard /></UserLayout></ProtectedRoute>} />
            <Route path="/account/bookings" element={<ProtectedRoute clientOnly><UserLayout page="bookings"><UserBookings /></UserLayout></ProtectedRoute>} />
            <Route path="/account/trips" element={<ProtectedRoute clientOnly><UserLayout page="trips"><UserTrips /></UserLayout></ProtectedRoute>} />
            <Route path="/account/favorites" element={<ProtectedRoute clientOnly><UserLayout page="favorites"><UserFavorites /></UserLayout></ProtectedRoute>} />
            <Route path="/account/messages" element={<ProtectedRoute clientOnly><UserLayout page="messages"><UserMessages /></UserLayout></ProtectedRoute>} />
            <Route path="/account/profile" element={<ProtectedRoute clientOnly><UserLayout page="profile"><UserProfile /></UserLayout></ProtectedRoute>} />
            <Route path="/account/settings" element={<ProtectedRoute clientOnly><UserLayout page="settings"><UserSettings /></UserLayout></ProtectedRoute>} />
            
            <Route path="/logout" element={<Navigate to="/login" />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
