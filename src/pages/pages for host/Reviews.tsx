import { Star, ThumbsUp, MessageSquare, Loader } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getApiUrl } from '../../config/api';

interface ReviewStat {
  averageRating: number;
  totalReviews: number;
  fiveStarReviews: number;
  responseRate: number;
  pendingReplies: number;
}

interface Review {
  id: string;
  overallRating: number;
  publicReview: string;
  createdAt: string;
  hostResponse?: string;
  guest?: {
    firstName: string;
    lastName: string;
  };
  booking?: {
    listing?: {
      title: string;
    };
  };
}

function Reviews() {
  const { token, user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<ReviewStat>({
    averageRating: 0,
    totalReviews: 0,
    fiveStarReviews: 0,
    responseRate: 0,
    pendingReplies: 0,
  });

  useEffect(() => {
    const fetchReviews = async () => {
      if (!token || !user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await fetch(getApiUrl('/reviews/host-reviews'), {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (res.ok) {
          const data = await res.json();
          const reviewList = data.data || data || [];
          const reviews = Array.isArray(reviewList) ? reviewList : [];
          setReviews(reviews);

          // Calculate stats
          if (reviews.length > 0) {
            const avgRating = reviews.reduce((sum: number, r: Review) => sum + (r.overallRating || 0), 0) / reviews.length;
            const fiveStarCount = reviews.filter((r: Review) => r.overallRating === 5).length;
            const respondedCount = reviews.filter((r: Review) => r.hostResponse).length;
            const responseRate = reviews.length > 0 ? (respondedCount / reviews.length) * 100 : 0;
            const pendingCount = reviews.filter((r: Review) => !r.hostResponse).length;

            setStats({
              averageRating: Math.round(avgRating * 10) / 10,
              totalReviews: reviews.length,
              fiveStarReviews: fiveStarCount,
              responseRate: Math.round(responseRate),
              pendingReplies: pendingCount,
            });
          }
        } else {
          setError('Failed to load reviews');
        }
      } catch (err) {
        console.error('Error fetching reviews:', err);
        setError('Error loading reviews');
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [token, user]);

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < Math.round(rating) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}
          />
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="p-4 sm:p-6 flex items-center justify-center min-h-screen">
        <Loader className="animate-spin text-[#1e40af]" size={40} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 sm:p-6">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Guest Reviews</h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">See what guests are saying about your properties</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">Average Rating</p>
            <p className="text-4xl font-bold text-gray-900 mb-2">{stats.averageRating}</p>
            {renderStars(stats.averageRating)}
            <p className="text-sm text-gray-500 mt-2">{stats.totalReviews} {stats.totalReviews === 1 ? 'review' : 'reviews'}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Star size={24} className="text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">5-Star Reviews</p>
              <p className="text-2xl font-bold text-gray-900">{stats.fiveStarReviews}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <ThumbsUp size={24} className="text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Response Rate</p>
              <p className="text-2xl font-bold text-gray-900">{stats.responseRate}%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <MessageSquare size={24} className="text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Pending Replies</p>
              <p className="text-2xl font-bold text-gray-900">{stats.pendingReplies}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Recent Reviews</h2>
        </div>

        <div className="divide-y divide-gray-200">
          {reviews.length === 0 ? (
            <div className="p-6 text-center text-gray-500">No reviews yet</div>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#1e40af] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold text-sm">
                      {review.guest?.firstName?.[0]}{review.guest?.lastName?.[0]}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {review.guest?.firstName} {review.guest?.lastName}
                        </h3>
                        <p className="text-sm text-gray-500">{review.booking?.listing?.title || 'Property'}</p>
                      </div>
                      <span className="text-sm text-gray-500">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="mb-3">
                      {renderStars(review.overallRating)}
                    </div>
                    <p className="text-gray-700 mb-4">{review.publicReview}</p>
                    <div className="flex items-center gap-4">
                      <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#1e40af] transition-colors">
                        <ThumbsUp size={16} />
                        <span>Helpful</span>
                      </button>
                      {!review.hostResponse && (
                        <button className="px-4 py-2 bg-[#1e40af] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors text-sm font-medium">
                          Reply
                        </button>
                      )}
                      {review.hostResponse && (
                        <div className="text-sm text-green-600 flex items-center gap-2">
                          <MessageSquare size={16} />
                          <span>Replied</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Reviews;
