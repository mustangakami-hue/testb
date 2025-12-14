import { Star, MapPin, DollarSign, TrendingUp, Eye, Edit, Trash2 } from 'lucide-react';
import { properties } from '../data/mockData';
import { useState } from 'react';

export default function Properties() {
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive' | 'pending'>('all');

  const filteredProperties = filter === 'all' ? properties : properties.filter((p) => p.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Properties Management</h2>
          <p className="text-gray-600 mt-1">Manage all property listings across the platform</p>
        </div>
        <button className="px-6 py-3 bg-cyan-500 text-white rounded-lg font-semibold hover:bg-cyan-600 transition-colors shadow-lg shadow-cyan-500/30">
          Add New Property
        </button>
      </div>

      <div className="flex gap-3">
        {['all', 'active', 'inactive', 'pending'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status as 'all' | 'active' | 'inactive' | 'pending')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
              filter === status
                ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/20'
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.map((property) => (
          <div key={property.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48 overflow-hidden">
              <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
              <div className="absolute top-3 right-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    property.status === 'active'
                      ? 'bg-emerald-500 text-white'
                      : property.status === 'pending'
                      ? 'bg-amber-500 text-white'
                      : 'bg-gray-500 text-white'
                  }`}
                >
                  {property.status}
                </span>
              </div>
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur px-2 py-1 rounded-lg flex items-center gap-1">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="text-sm font-bold text-gray-900">{property.rating}</span>
              </div>
            </div>

            <div className="p-5">
              <h3 className="text-lg font-bold text-gray-900 mb-2">{property.title}</h3>
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{property.location}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Host</p>
                  <p className="text-sm font-semibold text-gray-900">{property.host}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Bookings</p>
                  <p className="text-sm font-semibold text-gray-900">{property.bookings}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div>
                  <p className="text-xs text-gray-500">Price per night</p>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4 text-emerald-600" />
                    <span className="text-xl font-bold text-gray-900">{property.price}</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Total Revenue</p>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4 text-cyan-600" />
                    <span className="text-lg font-bold text-gray-900">${(property.revenue / 1000).toFixed(1)}K</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
                <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium">
                  <Eye className="w-4 h-4" />
                  View
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-cyan-50 text-cyan-600 rounded-lg hover:bg-cyan-100 transition-colors text-sm font-medium">
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
