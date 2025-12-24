import { useState } from 'react';
import { Calendar, Sparkles, Heart, MapIcon, Clock, DollarSign } from 'lucide-react';

interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  bestTime: string;
  avgTemp: string;
}

interface Itinerary {
  day: number;
  title: string;
  description: string;
  activities: string[];
  meals: string;
  accommodation: string;
}

interface Activity {
  id: string;
  name: string;
  type: string;
  duration: string;
  cost: string;
  rating: number;
  image: string;
  description: string;
}

const AI_DESTINATIONS: Destination[] = [
  {
    id: '1',
    name: 'Kigali',
    country: 'Rwanda',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'The vibrant capital city with cultural heritage and modern attractions',
    rating: 4.8,
    reviews: 2543,
    bestTime: 'September - December',
    avgTemp: '20°C - 28°C'
  },
  {
    id: '2',
    name: 'Volcanoes National Park',
    country: 'Rwanda',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Home to the endangered mountain gorillas - a once-in-a-lifetime experience',
    rating: 4.9,
    reviews: 1876,
    bestTime: 'June - September',
    avgTemp: '10°C - 18°C'
  },
  {
    id: '3',
    name: 'Lake Kivu',
    country: 'Rwanda',
    image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Stunning lakeside destination perfect for relaxation and water activities',
    rating: 4.6,
    reviews: 1234,
    bestTime: 'June - August',
    avgTemp: '22°C - 26°C'
  },
  {
    id: '4',
    name: 'Nyungwe Forest',
    country: 'Rwanda',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Dense rainforest teeming with wildlife and adventure activities',
    rating: 4.7,
    reviews: 956,
    bestTime: 'August - October',
    avgTemp: '18°C - 24°C'
  },
];

const SAMPLE_ITINERARY: Itinerary[] = [
  {
    day: 1,
    title: 'Arrival & City Exploration',
    description: 'Arrive in Kigali and explore the city center',
    activities: ['Visit Kigali Genocide Memorial', 'Explore Local Markets', 'Evening Dinner at Local Restaurant'],
    meals: 'Welcome dinner at local restaurant',
    accommodation: 'Luxury Hotel in City Center'
  },
  {
    day: 2,
    title: 'Cultural Immersion',
    description: 'Discover Rwanda\'s rich cultural heritage',
    activities: ['Rwanda Art Museum Visit', 'Traditional Craft Workshop', 'Local Community Visit'],
    meals: 'Authentic Rwandan cuisine at village homestay',
    accommodation: 'Eco-Lodge with Cultural Programs'
  },
  {
    day: 3,
    title: 'Nature Adventure',
    description: 'Head to the national park for wildlife encounter',
    activities: ['Mountain Gorilla Trekking (Early Morning)', 'Guided Nature Walk', 'Bird Watching'],
    meals: 'Packed lunch during trek, dinner with park views',
    accommodation: 'Luxury Safari Lodge'
  },
  {
    day: 4,
    title: 'Lake Activities',
    description: 'Relax by the beautiful Lake Kivu',
    activities: ['Lake Kayaking', 'Island Hopping Tour', 'Beach Relaxation & Sunset'],
    meals: 'Lakeside fresh fish lunch and dinner',
    accommodation: 'Waterfront Resort'
  }
];

const ACTIVITIES: Activity[] = [
  {
    id: '1',
    name: 'Mountain Gorilla Trekking',
    type: 'Wildlife Adventure',
    duration: '6-7 hours',
    cost: '$1,500',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1510784724466-f2aa9c52fff6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    description: 'Experience the magical encounter with mountain gorillas in their natural habitat'
  },
  {
    id: '2',
    name: 'Lake Kivu Sunset Cruise',
    type: 'Water Activities',
    duration: '2-3 hours',
    cost: '$150',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    description: 'Enjoy a romantic sunset cruise on the sparkling waters of Lake Kivu'
  },
  {
    id: '3',
    name: 'Volcanoes Hiking',
    type: 'Hiking & Trekking',
    duration: '4-5 hours',
    cost: '$200',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    description: 'Trek through volcanic terrain with breathtaking panoramic views'
  },
  {
    id: '4',
    name: 'Cultural Village Tour',
    type: 'Cultural Experience',
    duration: '3 hours',
    cost: '$80',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    description: 'Immerse yourself in local culture and traditions with community members'
  }
];

export default function TripPlanner() {
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [tripDays, setTripDays] = useState(4);
  const [travelers, setTravelers] = useState(2);
  const [budget, setBudget] = useState('medium');
  const [showItinerary, setShowItinerary] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (destId: string) => {
    setFavorites(prev => 
      prev.includes(destId) ? prev.filter(id => id !== destId) : [...prev, destId]
    );
  };

  const generatePlan = (destination: Destination) => {
    setSelectedDestination(destination);
    setShowItinerary(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-8 h-8" />
            <h1 className="text-4xl md:text-5xl font-bold">AI Trip Planner</h1>
          </div>
          <p className="text-xl text-blue-100 mb-8">Let AI find your perfect destination</p>
          
          {/* Search Form */}
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-6 border border-white border-opacity-20">
            <div className="grid md:grid-cols-4 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-2">Trip Duration</label>
                <select 
                  value={tripDays}
                  onChange={(e) => setTripDays(Number(e.target.value))}
                  className="w-full px-4 py-2 rounded bg-white bg-opacity-20 text-white border border-white border-opacity-30 focus:outline-none focus:border-opacity-50"
                >
                  {[2, 3, 4, 5, 7, 10, 14].map(days => (
                    <option key={days} value={days} className="text-gray-900">{days} Days</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Travelers</label>
                <select 
                  value={travelers}
                  onChange={(e) => setTravelers(Number(e.target.value))}
                  className="w-full px-4 py-2 rounded bg-white bg-opacity-20 text-white border border-white border-opacity-30 focus:outline-none focus:border-opacity-50"
                >
                  {[1, 2, 3, 4, 5, 6].map(num => (
                    <option key={num} value={num} className="text-gray-900">{num} {num === 1 ? 'Person' : 'People'}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Budget</label>
                <select 
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-4 py-2 rounded bg-white bg-opacity-20 text-white border border-white border-opacity-30 focus:outline-none focus:border-opacity-50"
                >
                  <option value="budget" className="text-gray-900">Budget</option>
                  <option value="medium" className="text-gray-900">Medium</option>
                  <option value="luxury" className="text-gray-900">Luxury</option>
                </select>
              </div>
              <div className="flex items-end">
                <button className="w-full px-6 py-2 bg-white text-blue-600 font-semibold rounded hover:bg-blue-50 transition flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Plan Trip
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {showItinerary && selectedDestination ? (
          <div className="space-y-8">
            {/* Selected Destination Header */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="h-96 overflow-hidden">
                <img src={selectedDestination.image} alt={selectedDestination.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-8">
                <h2 className="text-4xl font-bold mb-2">{selectedDestination.name}</h2>
                <p className="text-gray-600 text-lg mb-4">{selectedDestination.description}</p>
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Best Time to Visit</div>
                    <div className="font-semibold text-lg">{selectedDestination.bestTime}</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Temperature</div>
                    <div className="font-semibold text-lg">{selectedDestination.avgTemp}</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Rating</div>
                    <div className="font-semibold text-lg">⭐ {selectedDestination.rating}</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Reviews</div>
                    <div className="font-semibold text-lg">{selectedDestination.reviews.toLocaleString()}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI-Generated Itinerary */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-blue-600" />
                Your AI-Generated {tripDays}-Day Itinerary
              </h3>
              <div className="space-y-6">
                {SAMPLE_ITINERARY.slice(0, tripDays).map(day => (
                  <div key={day.day} className="border-l-4 border-blue-600 pl-6 py-4">
                    <h4 className="text-xl font-bold mb-2">Day {day.day}: {day.title}</h4>
                    <p className="text-gray-600 mb-4">{day.description}</p>
                    
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-blue-50 p-4 rounded">
                        <div className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                          <MapIcon className="w-4 h-4" />
                          Activities
                        </div>
                        <ul className="space-y-1 text-sm">
                          {day.activities.map((activity, idx) => (
                            <li key={idx} className="text-gray-600">• {activity}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="bg-green-50 p-4 rounded">
                        <div className="text-sm font-semibold text-gray-700 mb-2">🍽️ Meals</div>
                        <p className="text-sm text-gray-600">{day.meals}</p>
                      </div>
                      
                      <div className="bg-purple-50 p-4 rounded">
                        <div className="text-sm font-semibold text-gray-700 mb-2">🏨 Accommodation</div>
                        <p className="text-sm text-gray-600">{day.accommodation}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Activities */}
            <div>
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-blue-600" />
                Recommended Activities & Experiences
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {ACTIVITIES.map(activity => (
                  <div key={activity.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                    <div className="h-48 overflow-hidden">
                      <img src={activity.image} alt={activity.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4">
                      <h4 className="text-lg font-bold mb-2">{activity.name}</h4>
                      <div className="flex items-center gap-2 mb-2 text-sm text-gray-600">
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">{activity.type}</span>
                        <span className="flex items-center gap-1">⭐ {activity.rating}</span>
                      </div>
                      <p className="text-gray-600 text-sm mb-4">{activity.description}</p>
                      <div className="grid grid-cols-3 gap-2 text-sm mb-4">
                        <div className="flex items-center gap-1 text-gray-600">
                          <Clock className="w-4 h-4" />
                          {activity.duration}
                        </div>
                        <div className="flex items-center gap-1 text-gray-600">
                          <DollarSign className="w-4 h-4" />
                          {activity.cost}
                        </div>
                      </div>
                      <button className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                        Book Activity
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button 
              onClick={() => setShowItinerary(false)}
              className="w-full px-6 py-3 bg-gray-200 text-gray-800 font-semibold rounded hover:bg-gray-300 transition"
            >
              Browse Other Destinations
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Destination Cards */}
            <h2 className="text-3xl font-bold mb-6">Discover Popular Destinations</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {AI_DESTINATIONS.map(destination => (
                <div key={destination.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition transform hover:scale-105">
                  <div className="relative h-64 overflow-hidden">
                    <img src={destination.image} alt={destination.name} className="w-full h-full object-cover" />
                    <button 
                      onClick={() => toggleFavorite(destination.id)}
                      className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-red-50 transition"
                    >
                      <Heart 
                        className={`w-6 h-6 ${favorites.includes(destination.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
                      />
                    </button>
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-2">{destination.name}</h3>
                    <p className="text-gray-600 text-sm mb-1">{destination.country}</p>
                    <p className="text-gray-600 mb-4">{destination.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                      <div className="bg-blue-50 p-3 rounded">
                        <div className="text-gray-600">Best Time</div>
                        <div className="font-semibold">{destination.bestTime}</div>
                      </div>
                      <div className="bg-blue-50 p-3 rounded">
                        <div className="text-gray-600">Avg Temp</div>
                        <div className="font-semibold">{destination.avgTemp}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <span className="flex items-center gap-1">
                        ⭐ {destination.rating} ({destination.reviews.toLocaleString()} reviews)
                      </span>
                    </div>
                    
                    <button 
                      onClick={() => generatePlan(destination)}
                      className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition flex items-center justify-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      Create My Trip
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
