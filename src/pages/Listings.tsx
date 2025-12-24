import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Map } from 'lucide-react';
import { getApiUrl } from '../config/api';
import PropertyCard from '../components/PropertyCard';
import './Listings.css';

interface ListingType {
  id: string;
  title: string;
  description?: string;
  location?: string;
  category?: string;
  thumbnail?: string;
  images?: string[];
  price?: number;
  pricePerNight?: number;
  rating?: number;
  reviewCount?: number;
  bedrooms?: number;
  bathrooms?: number;
  maxGuests?: number;
}

const Listings = () => {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('location') || '');
  const [showMap, setShowMap] = useState(false);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [showPriceDropdown, setShowPriceDropdown] = useState(false);
  const [displayProperties, setDisplayProperties] = useState<ListingType[]>([]);
  const [error, setError] = useState<string | null>(null);

  const categories = [
    { value: 'Amazing views', label: 'Amazing views' },
    { value: 'Mountains', label: 'Mountains' },
    { value: 'Cities', label: 'Cities' },
    { value: 'Beach', label: 'Beach' },
    { value: 'Countryside', label: 'Countryside' },
    { value: 'Trending', label: 'Trending' },
    { value: 'Castles', label: 'Castles' },
    { value: 'Camping', label: 'Camping' },
    { value: 'Cabins', label: 'Cabins' },
  ];

  const fetchProperties = useCallback(async () => {
    try {
      let url = getApiUrl('/listings?page=1&limit=100');
      
      // Add search parameters
      const location = searchParams.get('location');
      const checkIn = searchParams.get('checkIn');
      const checkOut = searchParams.get('checkOut');
      const guests = searchParams.get('guests');
      
      if (location) url += `&location=${encodeURIComponent(location)}`;
      if (checkIn) url += `&checkIn=${checkIn}`;
      if (checkOut) url += `&checkOut=${checkOut}`;
      if (guests) url += `&guests=${guests}`;
      
      console.log('📍 Fetching listings from:', url);
      
      const res = await fetch(url);
      console.log('📍 Response status:', res.status);
      
      if (res.ok) {
        const data = await res.json();
        console.log('📍 API Response:', data);
        
        const listings = data.data || data || [];
        console.log('📍 Parsed listings:', listings);
        
        const validListings = Array.isArray(listings) ? listings : [];
        console.log('📍 Valid listings count:', validListings.length);
        
        if (validListings.length > 0) {
          console.log('📍 First listing:', validListings[0]);
        }
        
        setDisplayProperties(validListings);
      } else {
        const errorText = await res.text();
        console.error('📍 API Error:', res.status, errorText);
        setError('Failed to load listings');
        setDisplayProperties([]);
      }
    } catch (err) {
      console.error('❌ Error fetching listings:', err);
      setError('Error loading listings');
      setDisplayProperties([]);
    }
  }, [searchParams]);

  useEffect(() => {
    console.log('📍 Listings component mounted, calling fetchProperties');
    fetchProperties();
  }, [fetchProperties]);

  // Filter properties based on category filter
  const filteredProperties = categoryFilter 
    ? displayProperties.filter(prop => prop.description === categoryFilter || prop.category === categoryFilter)
    : displayProperties;

  const handleSearch = () => {
    fetchProperties();
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Search and Filter Bar */}
      <div className="sticky top-16 bg-white border-b border-gray-200 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col gap-4">
            {/* Search Bar */}
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>
              <button
                onClick={handleSearch}
                className="px-6 py-2 bg-[#1E3A8A] text-white rounded-lg hover:bg-[#1E40AF] transition-colors"
              >
                Search
              </button>
              <button
                onClick={() => setShowMoreFilters(!showMoreFilters)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
              <button
                onClick={() => setShowMap(!showMap)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <Map className="w-4 h-4" />
                Map
              </button>
            </div>

            {/* Filters */}
            {showMoreFilters && (
              <div className="flex gap-4 p-4 bg-gray-50 rounded-lg flex-wrap">
                {/* Category Filter */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Category
                  </label>
                  <select
                    value={categoryFilter}
                    onChange={(e) => {
                      setCategoryFilter(e.target.value);
                      handleSearch();
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-white"
                  >
                    <option value="">All Categories</option>
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="relative">
                  <button
                    onClick={() => setShowPriceDropdown(!showPriceDropdown)}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    Price
                  </button>
                  {showPriceDropdown && (
                    <div className="absolute top-full mt-2 left-0 bg-white border border-gray-300 rounded-lg shadow-lg p-4 w-48 z-50">
                      <div className="space-y-3">
                        <input
                          type="number"
                          placeholder="Min price"
                          value={minPrice}
                          onChange={(e) => setMinPrice(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                        />
                        <input
                          type="number"
                          placeholder="Max price"
                          value={maxPrice}
                          onChange={(e) => setMaxPrice(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                        />
                        <button
                          onClick={() => {
                            handleSearch();
                            setShowPriceDropdown(false);
                          }}
                          className="w-full px-4 py-2 bg-[#1E3A8A] text-white rounded-lg hover:bg-[#1E40AF] transition-colors"
                        >
                          Apply
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                >
                  <option value="">All Types</option>
                  <option value="house">House</option>
                  <option value="apartment">Apartment</option>
                  <option value="villa">Villa</option>
                  <option value="cabin">Cabin</option>
                </select>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
            {error}
          </div>
        )}

        {/* Listings Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProperties.length > 0 ? (
            filteredProperties.map((property) => {
              // Get image from thumbnail or first image in images array
              const imageUrl =
                property.thumbnail ||
                (property.images && property.images.length > 0
                  ? property.images[0]
                  : "https://via.placeholder.com/400x300");

              return (
                <PropertyCard
                  key={property.id}
                  id={property.id}
                  image={imageUrl}
                  title={property.title}
                  description={property.description}
                  companyName={property.title}
                  distance=""
                  dates=""
                  price={property.pricePerNight || property.price || 0}
                  bedrooms={property.bedrooms}
                  bathrooms={property.bathrooms}
                  maxGuests={property.maxGuests}
                />
              );
            })
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-600 text-lg">
                No listings found. Try adjusting your search.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Listings;
