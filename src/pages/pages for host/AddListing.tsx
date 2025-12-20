import { ArrowLeft, Upload, Plus, X } from 'lucide-react';
import { useState } from 'react';

interface ListingForm {
  title: string;
  description: string;
  property_type: string;
  bedrooms: number;
  bathrooms: number;
  guests: number;
  location: string;
  price_per_night: number;
  min_stay: number;
  images: string[];
  amenities: string[];
  house_rules: string;
  cancellation_policy: string;
}

interface AddListingProps {
  onBack?: () => void;
}

function AddListing({ onBack }: AddListingProps) {
  const [form, setForm] = useState<ListingForm>({
    title: '',
    description: '',
    property_type: 'apartment',
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    location: '',
    price_per_night: 0,
    min_stay: 1,
    images: [],
    amenities: [],
    house_rules: '',
    cancellation_policy: 'flexible',
  });

  const [amenityInput, setAmenityInput] = useState('');
  const [activeTab, setActiveTab] = useState('basic');

  const amenitiesList = [
    'WiFi',
    'Kitchen',
    'Air Conditioning',
    'Heating',
    'Washing Machine',
    'Dryer',
    'Parking',
    'Pool',
    'Hot Tub',
    'Gym',
    'TV',
    'Workspace',
    'Hair Dryer',
    'Iron',
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: name === 'bedrooms' || name === 'bathrooms' || name === 'guests' || name === 'price_per_night' || name === 'min_stay'
        ? parseInt(value)
        : value,
    }));
  };

  const handleAmenityAdd = () => {
    if (amenityInput && !form.amenities.includes(amenityInput)) {
      setForm(prev => ({
        ...prev,
        amenities: [...prev.amenities, amenityInput],
      }));
      setAmenityInput('');
    }
  };

  const handleAmenityRemove = (amenity: string) => {
    setForm(prev => ({
      ...prev,
      amenities: prev.amenities.filter(a => a !== amenity),
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            setForm(prev => ({
              ...prev,
              images: [...prev.images, event.target?.result as string],
            }));
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Listing created:', form);
    alert('Listing created successfully!');
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        {onBack && (
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="font-medium">Back</span>
          </button>
        )}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Create New Listing</h1>
          <p className="text-gray-600 mt-1">Add a new property to your portfolio</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex gap-2 border-b border-gray-200">
          <button
            type="button"
            onClick={() => setActiveTab('basic')}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === 'basic'
                ? 'border-[#1e40af] text-[#1e40af]'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Basic Info
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('details')}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === 'details'
                ? 'border-[#1e40af] text-[#1e40af]'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Details
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('amenities')}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === 'amenities'
                ? 'border-[#1e40af] text-[#1e40af]'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Amenities
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('images')}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === 'images'
                ? 'border-[#1e40af] text-[#1e40af]'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Images
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('policies')}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === 'policies'
                ? 'border-[#1e40af] text-[#1e40af]'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Policies
          </button>
        </div>

        {activeTab === 'basic' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Property Title*</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleInputChange}
                placeholder="e.g., Modern Apartment with Ocean View"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e40af] focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Property Type*</label>
              <select
                name="property_type"
                value={form.property_type}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e40af] focus:border-transparent"
              >
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="villa">Villa</option>
                <option value="cottage">Cottage</option>
                <option value="studio">Studio</option>
                <option value="penthouse">Penthouse</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Location*</label>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleInputChange}
                placeholder="e.g., Bali, Indonesia"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e40af] focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Description*</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleInputChange}
                placeholder="Describe your property in detail..."
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e40af] focus:border-transparent"
                required
              />
            </div>
          </div>
        )}

        {activeTab === 'details' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Bedrooms*</label>
                <input
                  type="number"
                  name="bedrooms"
                  value={form.bedrooms}
                  onChange={handleInputChange}
                  min="1"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e40af] focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Bathrooms*</label>
                <input
                  type="number"
                  name="bathrooms"
                  value={form.bathrooms}
                  onChange={handleInputChange}
                  min="1"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e40af] focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Max Guests*</label>
                <input
                  type="number"
                  name="guests"
                  value={form.guests}
                  onChange={handleInputChange}
                  min="1"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e40af] focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Price Per Night ($)*</label>
                <input
                  type="number"
                  name="price_per_night"
                  value={form.price_per_night}
                  onChange={handleInputChange}
                  min="1"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e40af] focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Minimum Stay (nights)*</label>
              <input
                type="number"
                name="min_stay"
                value={form.min_stay}
                onChange={handleInputChange}
                min="1"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e40af] focus:border-transparent"
                required
              />
            </div>
          </div>
        )}

        {activeTab === 'amenities' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">Available Amenities</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                {amenitiesList.map(amenity => (
                  <button
                    key={amenity}
                    type="button"
                    onClick={() => {
                      if (form.amenities.includes(amenity)) {
                        handleAmenityRemove(amenity);
                      } else {
                        setForm(prev => ({
                          ...prev,
                          amenities: [...prev.amenities, amenity],
                        }));
                      }
                    }}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      form.amenities.includes(amenity)
                        ? 'bg-[#1e40af] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {amenity}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={amenityInput}
                  onChange={e => setAmenityInput(e.target.value)}
                  placeholder="Add custom amenity..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e40af] focus:border-transparent"
                  onKeyPress={e => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAmenityAdd();
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={handleAmenityAdd}
                  className="px-4 py-3 bg-[#1e40af] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors font-medium flex items-center gap-2"
                >
                  <Plus size={18} />
                  Add
                </button>
              </div>

              {form.amenities.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Selected Amenities</h3>
                  <div className="flex flex-wrap gap-2">
                    {form.amenities.map(amenity => (
                      <div
                        key={amenity}
                        className="flex items-center gap-2 px-3 py-2 bg-blue-50 text-[#1e40af] rounded-lg"
                      >
                        <span className="text-sm font-medium">{amenity}</span>
                        <button
                          type="button"
                          onClick={() => handleAmenityRemove(amenity)}
                          className="hover:text-[#1e3a8a]"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'images' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">Property Photos</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#1e40af] transition-colors cursor-pointer">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-sm text-gray-600">
                    <span className="font-medium text-[#1e40af]">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 10MB</p>
                </label>
              </div>

              {form.images.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Uploaded Images ({form.images.length})</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {form.images.map((image, idx) => (
                      <div key={idx} className="relative">
                        <img src={image} alt={`Property ${idx + 1}`} className="w-full h-32 object-cover rounded-lg" />
                        <button
                          type="button"
                          onClick={() => {
                            setForm(prev => ({
                              ...prev,
                              images: prev.images.filter((_, i) => i !== idx),
                            }));
                          }}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'policies' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Cancellation Policy*</label>
              <select
                name="cancellation_policy"
                value={form.cancellation_policy}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e40af] focus:border-transparent"
              >
                <option value="flexible">Flexible - Free cancellation up to 1 day before check-in</option>
                <option value="moderate">Moderate - Free cancellation up to 7 days before check-in</option>
                <option value="strict">Strict - Free cancellation up to 30 days before check-in</option>
                <option value="non-refundable">Non-Refundable - No refunds</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">House Rules</label>
              <textarea
                name="house_rules"
                value={form.house_rules}
                onChange={handleInputChange}
                placeholder="e.g., No smoking, No parties, Quiet hours after 10pm..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e40af] focus:border-transparent"
              />
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex gap-4">
          <button
            type="submit"
            className="px-8 py-3 bg-[#1e40af] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors font-semibold"
          >
            Create Listing
          </button>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="px-8 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-semibold"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddListing;
