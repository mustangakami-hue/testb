import { Mail, Phone, MapPin, Calendar, Edit, Shield, Award, Globe, Loader } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getApiUrl } from '../../config/api';

interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  photo?: string;
  phoneNumber?: string;
  createdAt?: string;
}

interface BookingStats {
  status: string;
}

interface ReviewData {
  id: string;
  property?: string;
  location?: string;
  rating?: number;
  comment?: string;
  date?: string;
  image?: string;
  booking?: {
    listing?: {
      title: string;
      thumbnail?: string;
      location?: {
        address: string;
      };
    };
  };
  publicReview?: string;
  overallRating?: number;
  createdAt?: string;
}

const Profile = () => {
  const navigate = useNavigate();
  const { token, user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [reviews, setReviews] = useState<ReviewData[]>([]);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState([
    { label: 'Trips Completed', value: '0', icon: Award },
    { label: 'Countries Visited', value: '0', icon: Globe },
    { label: 'Reviews Written', value: '0', icon: Shield },
    { label: 'Member Since', value: new Date().getFullYear().toString(), icon: Calendar },
  ]);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!token || !user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setProfile(user);

        // Fetch guest bookings to calculate stats
        const bookingsRes = await fetch(getApiUrl('/bookings/my-bookings'), {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (bookingsRes.ok) {
          const data = await bookingsRes.json();
          const bookingsList: BookingStats[] = data.data || data || [];
          const completedCount = bookingsList.filter((b: BookingStats) => b.status === 'COMPLETED').length;
          const reviewsCount = bookingsList.length;

          setStats(prev => [
            { ...prev[0], value: completedCount.toString() },
            { ...prev[1], value: '0' }, // Would need more data to calculate countries
            { ...prev[2], value: reviewsCount.toString() },
            { ...prev[3], value: new Date(user.createdAt || new Date()).getFullYear().toString() }
          ]);
        }

        // Fetch reviews
        const reviewsRes = await fetch(getApiUrl('/listings/reviews'), {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (reviewsRes.ok) {
          const data = await reviewsRes.json();
          const reviewsList = data.data || data || [];
          setReviews(Array.isArray(reviewsList) ? reviewsList.slice(0, 2) : []);
        }
      } catch (err) {
        console.error('Error fetching profile:', err);
        setProfile(user);
        setError('Error loading some profile data');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token, user]);

  const mockReviews = [
    {
      id: 1,
      property: 'Luxury Beach Villa',
      location: 'Bali, Indonesia',
      rating: 5,
      comment: 'Amazing property with stunning ocean views! The host was incredibly welcoming.',
      date: 'Nov 2024',
      image: 'https://images.pexels.com/photos/1268871/pexels-photo-1268871.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      id: 2,
      property: 'Mountain Retreat',
      location: 'Swiss Alps',
      rating: 5,
      comment: 'Perfect location for a winter getaway. Cozy and well-equipped.',
      date: 'Oct 2024',
      image: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
  ];

  if (loading) {
    return (
      <div className="px-4 sm:px-0 flex items-center justify-center min-h-screen">
        <Loader className="animate-spin text-[#1E3A8A]" size={40} />
      </div>
    );
  }

  const displayReviews = reviews.length > 0 ? reviews : mockReviews;
  const displayProfile = profile || user;

  return (
    <div className="space-y-4 sm:space-y-6 px-4 sm:px-0">
      <div>
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">My Profile</h1>
        <p className="text-gray-600 mt-1">Manage your personal information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
            <div className="text-center">
              <div className="relative inline-block">
                {displayProfile?.photo ? (
                  <img
                    src={displayProfile.photo}
                    alt={displayProfile.firstName}
                    className="w-24 sm:w-32 h-24 sm:h-32 rounded-full object-cover mx-auto border-4 border-[#1E3A8A]"
                  />
                ) : (
                  <div className="w-24 sm:w-32 h-24 sm:h-32 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] flex items-center justify-center text-white text-2xl sm:text-4xl font-bold mx-auto">
                    {displayProfile?.firstName?.[0]}{displayProfile?.lastName?.[0]}
                  </div>
                )}
                <button className="absolute bottom-0 right-0 w-8 h-8 sm:w-10 sm:h-10 bg-[#1E3A8A] text-white rounded-full flex items-center justify-center hover:bg-[#1E40AF] transition-colors shadow-lg">
                  <Edit className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
              <h2 className="text-lg sm:text-2xl font-bold text-gray-900 mt-3 sm:mt-4 truncate">{displayProfile?.firstName} {displayProfile?.lastName}</h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">Premium Member</p>
              <div className="flex items-center justify-center gap-2 mt-2">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 flex-shrink-0" />
                <span className="text-xs sm:text-sm text-green-600 font-medium">Verified</span>
              </div>
            </div>

            <div className="mt-4 sm:mt-6 space-y-2 sm:space-y-3">
              <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600 min-w-0">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#1E3A8A] flex-shrink-0" />
                <span className="truncate">{displayProfile?.email || 'email@example.com'}</span>
              </div>
              {displayProfile?.phoneNumber && (
                <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600 min-w-0">
                  <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-[#1E3A8A] flex-shrink-0" />
                  <span className="truncate">{displayProfile.phoneNumber}</span>
                </div>
              )}
              <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600 min-w-0">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#1E3A8A] flex-shrink-0" />
                <span className="truncate">San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600 min-w-0">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#1E3A8A] flex-shrink-0" />
                <span className="truncate">Joined January 2023</span>
              </div>
            </div>

            <button 
              onClick={() => navigate('/user/edit-profile')}
              className="w-full mt-4 sm:mt-6 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#1E40AF] transition-colors">
              Edit Profile
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 mt-3 sm:mt-6">
            <h3 className="font-bold text-sm sm:text-base text-gray-900 mb-3 sm:mb-4">Achievements</h3>
            <div className="grid grid-cols-2 gap-2 sm:gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#1E3A8A]" />
                    </div>
                    <p className="text-lg sm:text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-xs text-gray-600 mt-1 truncate">{stat.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-3 sm:space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
            <h3 className="text-base sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">About Me</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Travel enthusiast with a passion for exploring new cultures and cuisines. I love discovering hidden gems and meeting locals wherever I go. When I'm not traveling, you can find me planning my next adventure or sharing travel stories with friends.
            </p>
            <button className="mt-3 sm:mt-4 text-[#1E3A8A] text-xs sm:text-sm font-medium hover:underline">
              Edit Bio
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-3 sm:mb-4 gap-2">
              <h3 className="text-base sm:text-xl font-bold text-gray-900">My Reviews</h3>
              <span className="text-xs sm:text-sm text-gray-600 flex-shrink-0">{displayReviews.length} {displayReviews.length === 1 ? 'review' : 'reviews'}</span>
            </div>
            {displayReviews.length === 0 ? (
              <p className="text-xs sm:text-sm text-gray-600">No reviews yet</p>
            ) : (
              <div className="space-y-3 sm:space-y-4">
                {displayReviews.map((review) => (
                  <div key={review.id} className="border border-gray-200 rounded-lg p-3 sm:p-4">
                    <div className="flex gap-2 sm:gap-4 flex-col sm:flex-row">
                      <img
                        src={review.image || review.booking?.listing?.thumbnail || 'https://via.placeholder.com/64'}
                        alt={review.property}
                        className="w-14 h-14 sm:w-16 sm:h-16 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 flex-col sm:flex-row">
                          <div className="min-w-0">
                            <h4 className="font-semibold text-xs sm:text-sm text-gray-900 truncate">{review.property || review.booking?.listing?.title}</h4>
                            <p className="text-xs text-gray-600 truncate">{review.location || review.booking?.listing?.location?.address}</p>
                          </div>
                          <div className="flex items-center gap-1 text-sm sm:text-base flex-shrink-0">
                            {[...Array(Math.round(review.rating || review.overallRating || 0))].map((_, i) => (
                              <span key={i} className="text-yellow-400">★</span>
                            ))}
                          </div>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-700 mt-1 sm:mt-2 line-clamp-2">{review.comment || review.publicReview}</p>
                        <p className="text-xs text-gray-500 mt-1 sm:mt-2">{review.date || new Date(review.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
