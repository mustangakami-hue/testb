import { MapPin, DollarSign, Star, Edit2, Trash2, Eye, RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Listing {
  id: string;
  title: string;
  description: string;
  city: string;
  country: string;
  pricePerNight: number;
  images?: string[];
  _count?: {
    reviews?: number;
  };
  Rating?: {
    rating: number;
  }[];
}

interface AllListingsProps {
  onAddListing?: () => void;
}

function AllListings({ onAddListing }: AllListingsProps) {
  const navigate = useNavigate();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchListings = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      if (!token) {
        setError('No authentication token found');
        return;
      }

      const response = await fetch('http://localhost:3000/api/listings/host', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch listings: ${response.status}`);
      }

      const data = await response.json();
      setListings(Array.isArray(data) ? data : data.listings || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching listings:', err);
      setError(err instanceof Error ? err.message : 'Failed to load listings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">All Listings</h1>
          <p className="text-gray-600 mt-1">Manage your properties</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => fetchListings()}
            className="px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium flex items-center gap-2"
          >
            <RefreshCw size={18} />
            Refresh
          </button>
          <button
            onClick={onAddListing}
            className="px-6 py-3 bg-[#1e40af] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors font-medium"
          >
            Add New Listing
          </button>
        </div>
      </div>

      {loading && <div className="text-center text-gray-600">Loading listings...</div>}
      {error && <div className="text-center text-red-600">Error: {error}</div>}

      {!loading && listings.length === 0 && (
        <div className="text-center text-gray-600">
          No listings yet. Create your first one!
        </div>
      )}

      {!loading && listings.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {listings.map((listing) => (
            <div
              key={listing.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="relative h-48 bg-gray-300">
                {listing.images && listing.images.length > 0 ? (
                  <img
                    src={listing.images[0]}
                    alt={listing.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    No image
                  </div>
                )}
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-900">{listing.title}</h3>
                <p className="text-gray-600 text-sm mt-1 line-clamp-2">{listing.description}</p>
                <div className="flex items-center gap-1 text-gray-600 mt-2">
                  <MapPin size={16} />
                  <span className="text-sm">
                    {listing.city}, {listing.country}
                  </span>
                </div>

                <div className="flex items-center justify-between mt-4">
                  {listing.Rating && listing.Rating.length > 0 ? (
                    <div className="flex items-center gap-1">
                      <Star
                        size={16}
                        className="text-yellow-500 fill-yellow-500"
                      />
                      <span className="font-semibold text-gray-900">
                        {listing.Rating[0]?.rating?.toFixed(1) || 0}
                      </span>
                      <span className="text-sm text-gray-500">
                        ({listing._count?.reviews || 0})
                      </span>
                    </div>
                  ) : (
                    <span className="text-sm text-gray-500">No ratings yet</span>
                  )}
                  <div className="flex items-center gap-1">
                    <DollarSign size={16} className="text-[#1e40af]" />
                    <span className="text-lg font-bold text-gray-900">
                      {listing.pricePerNight}
                    </span>
                    <span className="text-sm text-gray-500">/night</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => navigate(`/property/${listing.id}`)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <Eye size={16} />
                    <span className="text-sm font-medium">View</span>
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-[#1e40af] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors">
                    <Edit2 size={16} />
                    <span className="text-sm font-medium">Edit</span>
                  </button>
                  <button className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AllListings;
