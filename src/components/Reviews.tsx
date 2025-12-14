import { Star, ThumbsUp, ThumbsDown, Flag, CheckCircle, Clock } from 'lucide-react';
import { reviews } from '../data/mockData';
import { useState } from 'react';

export default function Reviews() {
  const [filter, setFilter] = useState<'all' | 'approved' | 'pending' | 'flagged'>('all');

  const filteredReviews = filter === 'all' ? reviews : reviews.filter((r) => r.status === filter);

  const approvedCount = reviews.filter((r) => r.status === 'approved').length;
  const pendingCount = reviews.filter((r) => r.status === 'pending').length;
  const flaggedCount = reviews.filter((r) => r.status === 'flagged').length;
  const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Reviews Management</h2>
          <p className="text-gray-600 mt-1">Monitor and moderate guest reviews</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-8 h-8 opacity-80" />
          </div>
          <p className="text-sm opacity-90 mb-1">Approved</p>
          <p className="text-3xl font-bold">{approvedCount}</p>
        </div>

        <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8 opacity-80" />
          </div>
          <p className="text-sm opacity-90 mb-1">Pending Review</p>
          <p className="text-3xl font-bold">{pendingCount}</p>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Flag className="w-8 h-8 opacity-80" />
          </div>
          <p className="text-sm opacity-90 mb-1">Flagged</p>
          <p className="text-3xl font-bold">{flaggedCount}</p>
        </div>

        <div className="bg-gradient-to-br from-amber-400 to-orange-500 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Star className="w-8 h-8 opacity-80 fill-white" />
          </div>
          <p className="text-sm opacity-90 mb-1">Avg Rating</p>
          <p className="text-3xl font-bold">{avgRating}</p>
        </div>
      </div>

      <div className="flex gap-3">
        {['all', 'approved', 'pending', 'flagged'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status as 'all' | 'approved' | 'pending' | 'flagged')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
              filter === status
                ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/20'
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <div key={review.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <img
                  src={`https://images.pexels.com/photos/${Math.floor(Math.random() * 1000000)}/pexels-photo.jpeg?auto=compress&cs=tinysrgb&w=100`}
                  alt={review.guest}
                  className="w-12 h-12 rounded-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100';
                  }}
                />
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="font-semibold text-gray-900">{review.guest}</h4>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{review.property}</p>
                  <p className="text-xs text-gray-500 mt-1">{review.date}</p>
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  review.status === 'approved'
                    ? 'bg-emerald-100 text-emerald-700'
                    : review.status === 'pending'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {review.status}
              </span>
            </div>

            <p className="text-gray-700 leading-relaxed mb-4">{review.comment}</p>

            <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
              {review.status === 'pending' && (
                <>
                  <button className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors text-sm font-medium">
                    <ThumbsUp className="w-4 h-4" />
                    Approve
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium">
                    <ThumbsDown className="w-4 h-4" />
                    Reject
                  </button>
                </>
              )}
              {review.status === 'flagged' && (
                <>
                  <button className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors text-sm font-medium">
                    <CheckCircle className="w-4 h-4" />
                    Approve Anyway
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium">
                    <Flag className="w-4 h-4" />
                    Remove Review
                  </button>
                </>
              )}
              {review.status === 'approved' && (
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium">
                  <Flag className="w-4 h-4" />
                  Flag Review
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredReviews.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <Star className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No reviews found</h3>
          <p className="text-gray-600">There are no reviews matching your filter criteria.</p>
        </div>
      )}
    </div>
  );
}
