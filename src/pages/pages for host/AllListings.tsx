import { MapPin, DollarSign, Star, Edit2, Trash2, Eye } from 'lucide-react';

interface AllListingsProps {
  onAddListing?: () => void;
}

function AllListings({ onAddListing }: AllListingsProps) {
  const listings = [
    {
      id: 1,
      name: 'Sunset Villa',
      location: 'Bali, Indonesia',
      price: 250,
      rating: 4.9,
      reviews: 127,
      status: 'Active',
      image: 'https://images.pexels.com/photos/1268871/pexels-photo-1268871.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 2,
      name: 'Beach House',
      location: 'Maldives',
      price: 450,
      rating: 5.0,
      reviews: 89,
      status: 'Active',
      image: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 3,
      name: 'Mountain Cabin',
      location: 'Swiss Alps',
      price: 320,
      rating: 4.8,
      reviews: 64,
      status: 'Inactive',
      image: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 4,
      name: 'City Loft',
      location: 'New York, USA',
      price: 180,
      rating: 4.7,
      reviews: 203,
      status: 'Active',
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">All Listings</h1>
          <p className="text-gray-600 mt-1">Manage your properties</p>
        </div>
        <button
          onClick={onAddListing}
          className="px-6 py-3 bg-[#1e40af] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors font-medium"
        >
          Add New Listing
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {listings.map((listing) => (
          <div key={listing.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48">
              <img src={listing.image} alt={listing.name} className="w-full h-full object-cover" />
              <div className="absolute top-3 right-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    listing.status === 'Active'
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-500 text-white'
                  }`}
                >
                  {listing.status}
                </span>
              </div>
            </div>

            <div className="p-5">
              <h3 className="text-xl font-bold text-gray-900">{listing.name}</h3>
              <div className="flex items-center gap-1 text-gray-600 mt-2">
                <MapPin size={16} />
                <span className="text-sm">{listing.location}</span>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-1">
                  <Star size={16} className="text-yellow-500 fill-yellow-500" />
                  <span className="font-semibold text-gray-900">{listing.rating}</span>
                  <span className="text-sm text-gray-500">({listing.reviews})</span>
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign size={16} className="text-[#1e40af]" />
                  <span className="text-lg font-bold text-gray-900">{listing.price}</span>
                  <span className="text-sm text-gray-500">/night</span>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-200">
                <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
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
    </div>
  );
}

export default AllListings;
