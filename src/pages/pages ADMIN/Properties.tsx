import { Plus, MapPin, DollarSign } from 'lucide-react';

export default function Properties() {
  const properties = [
    {
      id: 1,
      name: 'Luxury Villa Bali',
      location: 'Bali, Indonesia',
      price: '$450/night',
      rating: 4.9,
      bookings: 145,
      status: 'Active',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      name: 'Beach House Miami',
      location: 'Miami, Florida',
      price: '$380/night',
      rating: 4.8,
      bookings: 132,
      status: 'Active',
      image: 'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 3,
      name: 'Mountain Cabin Aspen',
      location: 'Aspen, Colorado',
      price: '$520/night',
      rating: 4.7,
      bookings: 98,
      status: 'Active',
      image: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 4,
      name: 'City Loft NYC',
      location: 'New York, NY',
      price: '$290/night',
      rating: 4.6,
      bookings: 187,
      status: 'Active',
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 5,
      name: 'Desert Oasis Dubai',
      location: 'Dubai, UAE',
      price: '$680/night',
      rating: 4.9,
      bookings: 76,
      status: 'Inactive',
      image: 'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 6,
      name: 'Coastal Villa Greece',
      location: 'Santorini, Greece',
      price: '$550/night',
      rating: 5.0,
      bookings: 203,
      status: 'Active',
      image: 'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Properties</h1>
          <p className="text-gray-600 mt-1">Manage all your properties</p>
        </div>
        <button className="flex items-center gap-2 bg-[#1E40AF] text-white px-6 py-3 rounded-lg hover:bg-[#1E3A8A] transition-colors font-semibold">
          <Plus size={20} />
          Add Property
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <div key={property.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
            <img src={property.image} alt={property.name} className="w-full h-48 object-cover" />
            <div className="p-5">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-bold text-gray-900">{property.name}</h3>
                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                  property.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {property.status}
                </span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 text-sm mb-3">
                <MapPin size={16} />
                {property.location}
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <DollarSign size={18} className="text-[#1E40AF]" />
                  <span className="font-bold text-gray-900">{property.price}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="flex items-center gap-1">
                    ⭐ {property.rating}
                  </span>
                  <span className="text-gray-600">{property.bookings} bookings</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
