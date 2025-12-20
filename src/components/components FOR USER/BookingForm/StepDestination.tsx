import { MapPin } from 'lucide-react';
import { BookingData } from './BookingForm';
import { useState } from 'react';

interface StepDestinationProps {
  data: BookingData;
  onNext: (data: Partial<BookingData>) => void;
}

const StepDestination = ({ data, onNext }: StepDestinationProps) => {
  const [destination, setDestination] = useState(data.destination);
  const [propertyType, setPropertyType] = useState(data.propertyType || '');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const destinations = [
    { name: 'Bali, Indonesia', type: 'Beach', image: '🏝️' },
    { name: 'Swiss Alps, Switzerland', type: 'Mountain', image: '⛰️' },
    { name: 'New York, USA', type: 'City', image: '🗽' },
    { name: 'Paris, France', type: 'City', image: '🗼' },
    { name: 'Santorini, Greece', type: 'Beach', image: '⛱️' },
    { name: 'Tokyo, Japan', type: 'City', image: '🗾' },
    { name: 'Dubai, UAE', type: 'Luxury', image: '🏜️' },
    { name: 'Barcelona, Spain', type: 'Beach', image: '🏖️' },
  ];

  const propertyTypes = ['Entire Home', 'Apartment', 'Villa', 'Cottage', 'Resort', 'Boutique Hotel'];

  const filteredDestinations = destination
    ? destinations.filter(d =>
        d.name.toLowerCase().includes(destination.toLowerCase())
      )
    : destinations;

  const handleSelectDestination = (name: string) => {
    setDestination(name);
    setShowSuggestions(false);
  };

  const handleNext = () => {
    if (destination && propertyType) {
      onNext({ destination, propertyType });
    }
  };

  const isValid = destination && propertyType;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Where are you going?</h3>
        <p className="text-gray-600">Search for your dream destination</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Destination
          </label>
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={destination}
              onChange={(e) => {
                setDestination(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search destinations..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent"
            />
            {showSuggestions && filteredDestinations.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-10 max-h-64 overflow-y-auto">
                {filteredDestinations.map((dest, index) => (
                  <button
                    key={index}
                    onClick={() => handleSelectDestination(dest.name)}
                    className="w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors border-b border-gray-100 last:border-b-0 flex items-center gap-3"
                  >
                    <span className="text-2xl">{dest.image}</span>
                    <div>
                      <p className="font-medium text-gray-900">{dest.name}</p>
                      <p className="text-xs text-gray-500">{dest.type}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Property Type
          </label>
          <div className="grid grid-cols-2 gap-3">
            {propertyTypes.map((type) => (
              <button
                key={type}
                onClick={() => setPropertyType(type)}
                className={`px-4 py-3 rounded-lg font-medium transition-all border-2 ${
                  propertyType === type
                    ? 'border-[#1E3A8A] bg-blue-50 text-[#1E3A8A]'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={handleNext}
        disabled={!isValid}
        className={`w-full py-3 rounded-lg font-semibold text-white transition-colors ${
          isValid
            ? 'bg-[#1E3A8A] hover:bg-[#1E40AF]'
            : 'bg-gray-300 cursor-not-allowed'
        }`}
      >
        Continue to Dates
      </button>
    </div>
  );
};

export default StepDestination;
