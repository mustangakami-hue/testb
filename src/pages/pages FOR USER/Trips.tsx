import { Calendar, Star, Camera } from 'lucide-react';

const Trips = () => {
  const trips = [
    {
      id: 1,
      destination: 'Bali, Indonesia',
      dates: 'Dec 20 - Dec 27, 2024',
      rating: 5,
      image: 'https://images.pexels.com/photos/1268871/pexels-photo-1268871.jpeg?auto=compress&cs=tinysrgb&w=400',
      memories: 24,
      highlights: ['Beach Villa', 'Surfing', 'Temple Tours']
    },
    {
      id: 2,
      destination: 'Santorini, Greece',
      dates: 'Nov 10 - Nov 17, 2024',
      rating: 5,
      image: 'https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg?auto=compress&cs=tinysrgb&w=400',
      memories: 45,
      highlights: ['Sunset Views', 'Wine Tasting', 'Island Hopping']
    },
    {
      id: 3,
      destination: 'Tokyo, Japan',
      dates: 'Oct 5 - Oct 12, 2024',
      rating: 4,
      image: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=400',
      memories: 67,
      highlights: ['Sushi Making', 'Temple Visit', 'Shopping']
    },
    {
      id: 4,
      destination: 'Paris, France',
      dates: 'Sep 15 - Sep 22, 2024',
      rating: 5,
      image: 'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=400',
      memories: 89,
      highlights: ['Eiffel Tower', 'Louvre Museum', 'Seine Cruise']
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Trips</h1>
        <p className="text-gray-600 mt-1">Your travel memories and experiences</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {trips.map((trip) => (
          <div key={trip.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all group">
            <div className="relative h-56 overflow-hidden">
              <img
                src={trip.image}
                alt={trip.destination}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-2xl font-bold text-white">{trip.destination}</h3>
                <p className="text-sm text-white/90 flex items-center gap-1 mt-1">
                  <Calendar className="w-4 h-4" />
                  {trip.dates}
                </p>
              </div>
              <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full flex items-center gap-1">
                <Camera className="w-4 h-4 text-[#1E3A8A]" />
                <span className="text-sm font-semibold text-gray-900">{trip.memories}</span>
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < trip.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="text-sm text-gray-600 ml-2">({trip.rating}.0)</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {trip.highlights.map((highlight, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-50 text-[#1E3A8A] text-xs font-medium rounded-full"
                  >
                    {highlight}
                  </span>
                ))}
              </div>

              <button className="w-full px-4 py-2 text-sm font-medium text-[#1E3A8A] bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                View Memories
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Trips;
