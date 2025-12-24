import { Heart, MapPin, Star, DollarSign, Trash2, Loader } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getApiUrl } from '../../config/api';

interface FavoritesProps {
  onBookNow?: () => void;
}

interface FavoriteData {
  id: string;
  title?: string;
  location?: string;
  rating?: number;
  thumbnail?: string;
}

const Favorites = ({ onBookNow }: FavoritesProps) => {
  const { token, user } = useAuth();
  const [favorites, setFavorites] = useState<FavoriteData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFavorites = async () => {
      if (!token || !user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await fetch(getApiUrl('/wishlists'), {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (res.ok) {
          const data = await res.json();
          const favoritesList = data.data || data || [];
          setFavorites(Array.isArray(favoritesList) ? favoritesList : []);
        } else {
          setError('Failed to load favorites');
        }
      } catch (err) {
        console.error('Error fetching favorites:', err);
        setError('Error loading favorites');
        setFavorites([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [token, user]);

  const mockFavorites = [
    {
      id: 1,
      property: 'Luxury Beach Villa',
      location: 'Bali, Indonesia',
      rating: 4.9,
      reviews: 234,
      pricePerNight: 350,
      image: 'https://images.pexels.com/photos/1268871/pexels-photo-1268871.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['Ocean View', 'Private Pool', 'WiFi']
    },
    {
      id: 2,
      property: 'Mountain Retreat',
      location: 'Swiss Alps, Switzerland',
      rating: 4.8,
      reviews: 189,
      pricePerNight: 450,
      image: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['Ski Access', 'Fireplace', 'Mountain View']
    },
    {
      id: 3,
      property: 'Urban Loft',
      location: 'New York, USA',
      rating: 4.7,
      reviews: 312,
      pricePerNight: 280,
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['City View', 'Modern Design', 'Rooftop Access']
    },
    {
      id: 4,
      property: 'Tropical Paradise',
      location: 'Maldives',
      rating: 5.0,
      reviews: 456,
      pricePerNight: 680,
      image: 'https://images.pexels.com/photos/1450363/pexels-photo-1450363.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['Overwater Villa', 'Private Beach', 'All Inclusive']
    },
    {
      id: 5,
      property: 'Desert Oasis',
      location: 'Dubai, UAE',
      rating: 4.9,
      reviews: 267,
      pricePerNight: 520,
      image: 'https://images.pexels.com/photos/1268855/pexels-photo-1268855.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['Luxury Resort', 'Spa', 'Desert Safari']
    },
    {
      id: 6,
      property: 'Historic Villa',
      location: 'Tuscany, Italy',
      rating: 4.8,
      reviews: 198,
      pricePerNight: 390,
      image: 'https://images.pexels.com/photos/2351649/pexels-photo-2351649.jpeg?auto=compress&cs=tinysrgb&w=400',
      features: ['Wine Cellar', 'Garden', 'Historic']
    },
  ];

  if (loading) {
    return (
      <div className="px-4 sm:px-0 flex items-center justify-center min-h-screen">
        <Loader className="animate-spin text-[#1E3A8A]" size={40} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-4 sm:px-0">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  const displayFavorites = favorites.length > 0 ? favorites : mockFavorites;

  return (
    <div className="space-y-4 sm:space-y-6 px-4 sm:px-0">
      <div>
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">My Favorites</h1>
        <p className="text-gray-600 mt-1">{displayFavorites.length} {displayFavorites.length === 1 ? 'property' : 'properties'} saved for later</p>
      </div>

      {displayFavorites.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
          <p className="text-gray-600">No favorites yet</p>
        </div>
      ) : (

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayFavorites.map((property) => (
          <div key={property.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all group">
            <div className="relative h-48 overflow-hidden">
              <img
                src={property.image}
                alt={property.property}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <button className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform">
                <Heart className="w-5 h-5 fill-red-500 text-red-500" />
              </button>
            </div>

            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-lg">{property.property}</h3>
                  <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                    <MapPin className="w-4 h-4" />
                    {property.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-semibold text-gray-900">{property.rating}</span>
                </div>
                <span className="text-sm text-gray-600">({property.reviews} reviews)</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {property.features.map((feature, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex items-center gap-1">
                  <DollarSign className="w-5 h-5 text-[#1E3A8A]" />
                  <span className="text-xl font-bold text-gray-900">{property.pricePerNight}</span>
                  <span className="text-sm text-gray-600">/night</span>
                </div>
                <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <button
                onClick={onBookNow}
                className="w-full mt-3 px-4 py-2 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#1E40AF] transition-colors"
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
};

export default Favorites;
