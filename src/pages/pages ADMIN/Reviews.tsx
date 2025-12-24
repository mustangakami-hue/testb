export default function Reviews() {
  const reviews = [
    {
      id: 1,
      property: 'Luxury Villa Bali',
      guest: 'John Smith',
      rating: 5,
      comment: 'Amazing property! The villa exceeded all expectations. Beautiful location and great amenities.',
      date: '2024-01-10',
    },
    {
      id: 2,
      property: 'Beach House Miami',
      guest: 'Sarah Johnson',
      rating: 4,
      comment: 'Great location and clean. Only minor issue was the WiFi connection.',
      date: '2024-01-09',
    },
    {
      id: 3,
      property: 'Coastal Villa Greece',
      guest: 'Sophie Martin',
      rating: 5,
      comment: 'Absolutely stunning! The sunset views were incredible. Highly recommend!',
      date: '2024-01-08',
    },
    {
      id: 4,
      property: 'City Loft NYC',
      guest: 'Emma Wilson',
      rating: 4,
      comment: 'Perfect location in the heart of the city. Very comfortable stay.',
      date: '2024-01-07',
    },
    {
      id: 5,
      property: 'Mountain Cabin Aspen',
      guest: 'Mike Davis',
      rating: 3,
      comment: 'Nice cabin but could use some updates. Heating system needs attention.',
      date: '2024-01-06',
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-4 sm:mb-6 lg:mb-8">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Reviews</h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">Guest feedback and ratings</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-6 lg:mb-8">
        <div className="bg-white rounded-xl p-3 sm:p-4 lg:p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 text-xs sm:text-sm mb-2">Average Rating</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-lg sm:text-2xl lg:text-3xl font-bold text-gray-900">4.6</h3>
            <span className="text-yellow-500 text-lg sm:text-xl lg:text-2xl">⭐</span>
          </div>
        </div>
        <div className="bg-white rounded-xl p-3 sm:p-4 lg:p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm mb-2">Total Reviews</p>
          <h3 className="text-3xl font-bold text-gray-900">2,847</h3>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm mb-2">5-Star Reviews</p>
          <h3 className="text-3xl font-bold text-green-600">1,892</h3>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-gray-600 text-sm mb-2">Pending Review</p>
          <h3 className="text-3xl font-bold text-yellow-600">45</h3>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-bold mb-4">Rating Distribution</h3>
        <div className="space-y-3">
          {[5, 4, 3, 2, 1].map((stars) => (
            <div key={stars} className="flex items-center gap-4">
              <span className="text-sm font-medium w-12">{stars} ⭐</span>
              <div className="flex-1 bg-gray-200 rounded-full h-3">
                <div
                  className="bg-[#1E40AF] h-3 rounded-full"
                  style={{ width: `${stars === 5 ? 66 : stars === 4 ? 22 : stars === 3 ? 8 : stars === 2 ? 3 : 1}%` }}
                ></div>
              </div>
              <span className="text-sm text-gray-600 w-16 text-right">
                {stars === 5 ? '66%' : stars === 4 ? '22%' : stars === 3 ? '8%' : stars === 2 ? '3%' : '1%'}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
              <div>
                <h3 className="font-bold text-gray-900">{review.property}</h3>
                <p className="text-sm text-gray-600">by {review.guest}</p>
              </div>
              <div className="flex flex-col items-start sm:items-end gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < review.rating ? 'text-yellow-500' : 'text-gray-300'}>
                      ⭐
                    </span>
                  ))}
                </div>
                <span className="text-sm text-gray-500">{review.date}</span>
              </div>
            </div>
            <p className="text-gray-700">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
