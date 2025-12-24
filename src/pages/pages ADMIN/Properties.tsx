import { useState, useEffect } from 'react';
import { Plus, DollarSign, Search } from 'lucide-react';
import { getApiUrl } from '../../config/api';
import { useNavigate } from 'react-router-dom';

interface Property {
  id: string;
  title: string;
  description?: string;
  shortDescription?: string;
  pricePerNight: number;
  currency: string;
  city?: string;
  address?: string;
  bedrooms?: number;
  beds?: number;
  bathrooms?: number;
  maxGuests?: number;
  images?: string[];
  rating?: number;
  reviewCount?: number;
  status: string;
  hostId?: string;
  createdAt: string;
}

export default function Properties() {
  const navigate = useNavigate();
  const [properties, setProperties] = useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProperties();
  }, []);

  useEffect(() => {
    let filtered = properties;
    if (searchTerm) {
      filtered = filtered.filter(
        (property) =>
          property.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          property.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          property.city?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredProperties(filtered);
  }, [properties, searchTerm]);

  const fetchProperties = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
      };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(getApiUrl('/listings?limit=100'), { headers });
      const responseText = await response.text();

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const data = JSON.parse(responseText);
      console.log('Properties API Response:', data);

      if (data.data && Array.isArray(data.data)) {
        setProperties(data.data);
      } else if (Array.isArray(data)) {
        setProperties(data);
      } else {
        console.warn('Unexpected response format:', data);
        setError('Unexpected response format from server');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch properties';
      console.error('Error fetching properties:', errorMessage);
      setError(errorMessage);
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 lg:mb-8 gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Properties</h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">Total: {properties.length} properties</p>
        </div>
        <button 
          onClick={() => navigate('/host/properties/new')}
          className="flex items-center gap-2 bg-[#1E40AF] text-white px-6 py-3 rounded-lg hover:bg-[#1E3A8A] transition-colors font-semibold"
        >
          <Plus size={20} />
          Add Property
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search by property name, city or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
          />
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <p className="text-sm font-medium text-red-800">Error loading properties</p>
          <p className="text-sm text-red-600 mt-1">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1E40AF]"></div>
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredProperties.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 font-medium mb-2">
            {properties.length === 0 ? '📭 No properties found' : '🔍 No properties match your search'}
          </p>
          <p className="text-sm text-gray-400">
            {properties.length === 0 ? 'Try refreshing or add a new property' : 'Try adjusting your search'}
          </p>
        </div>
      )}

      {/* Properties Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.map((property) => {
          // Get the first image from images array
          const imageUrl = property.images?.[0] || 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=400';
          
          return (
            <div key={property.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
              <img 
                src={imageUrl}
                alt={property.title} 
                className="w-full h-48 object-cover" 
              />
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-gray-900 line-clamp-2">{property.title}</h3>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full whitespace-nowrap ml-2 ${
                    property.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {property.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{property.description || property.shortDescription || 'No description'}</p>
                
                <div className="mb-3 pb-3 border-b border-gray-200">
                  <p className="text-sm text-gray-600">
                    📍 {property.city || property.address || 'Location not specified'}
                  </p>
                  {property.bedrooms && (
                    <p className="text-xs text-gray-500 mt-1">
                      🛏️ {property.bedrooms} bed{property.bedrooms > 1 ? 's' : ''} • 🚿 {property.bathrooms || 1} bath • 👥 {property.maxGuests || 0} guests
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <DollarSign size={18} className="text-[#1E40AF]" />
                    <span className="font-bold text-gray-900">
                      {property.pricePerNight ? `${property.currency} ${property.pricePerNight}/night` : 'Price N/A'}
                    </span>
                  </div>
                  <div className="text-sm">
                    {property.rating ? <span className="flex items-center gap-1">⭐ {property.rating.toFixed(1)}</span> : '⭐ New'}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
