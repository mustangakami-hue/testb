import { Star, ThumbsUp, MessageSquare } from 'lucide-react';

function Reviews() {
  const reviews = [
    {
      id: 1,
      guest: 'John Smith',
      property: 'Sunset Villa',
      rating: 5,
      date: 'Jan 10, 2024',
      comment: 'Amazing property with stunning views! The host was very responsive and accommodating. Would definitely stay again.',
      helpful: 12,
    },
    {
      id: 2,
      guest: 'Sarah Johnson',
      property: 'Beach House',
      rating: 5,
      date: 'Jan 8, 2024',
      comment: 'Perfect beachfront location. The house was clean, spacious, and had everything we needed. Highly recommend!',
      helpful: 8,
    },
    {
      id: 3,
      guest: 'Mike Brown',
      property: 'Mountain Cabin',
      rating: 4,
      date: 'Jan 5, 2024',
      comment: 'Great cabin with beautiful mountain views. Only minor issue was the WiFi was a bit slow, but overall a wonderful stay.',
      helpful: 5,
    },
    {
      id: 4,
      guest: 'Emily Davis',
      property: 'City Loft',
      rating: 5,
      date: 'Jan 3, 2024',
      comment: 'Excellent location in the heart of the city. Modern, clean, and comfortable. The host provided great local recommendations.',
      helpful: 15,
    },
    {
      id: 5,
      guest: 'David Wilson',
      property: 'Sunset Villa',
      rating: 4,
      date: 'Dec 28, 2023',
      comment: 'Lovely property with a great pool area. The sunsets were incredible. Would have given 5 stars but check-in process was a bit confusing.',
      helpful: 6,
    },
  ];

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}
          />
        ))}
      </div>
    );
  };

  const averageRating = 4.8;
  const totalReviews = 289;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Guest Reviews</h1>
        <p className="text-gray-600 mt-1">See what guests are saying about your properties</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">Average Rating</p>
            <p className="text-4xl font-bold text-gray-900 mb-2">{averageRating}</p>
            {renderStars(Math.round(averageRating))}
            <p className="text-sm text-gray-500 mt-2">{totalReviews} reviews</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Star size={24} className="text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">5-Star Reviews</p>
              <p className="text-2xl font-bold text-gray-900">234</p>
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
              <p className="text-2xl font-bold text-gray-900">98%</p>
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
              <p className="text-2xl font-bold text-gray-900">3</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Recent Reviews</h2>
            <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1e40af]">
              <option>All Properties</option>
              <option>Sunset Villa</option>
              <option>Beach House</option>
              <option>Mountain Cabin</option>
              <option>City Loft</option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {reviews.map((review) => (
            <div key={review.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#1e40af] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-semibold">
                    {review.guest.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{review.guest}</h3>
                      <p className="text-sm text-gray-500">{review.property}</p>
                    </div>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                  <div className="mb-3">
                    {renderStars(review.rating)}
                  </div>
                  <p className="text-gray-700 mb-4">{review.comment}</p>
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#1e40af] transition-colors">
                      <ThumbsUp size={16} />
                      <span>Helpful ({review.helpful})</span>
                    </button>
                    <button className="px-4 py-2 bg-[#1e40af] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors text-sm font-medium">
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Reviews;
