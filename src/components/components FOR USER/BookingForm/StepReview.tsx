import { Calendar, Users, Home } from 'lucide-react';
import { BookingData } from './BookingForm';

interface StepReviewProps {
  data: BookingData;
  onNext: (data: Partial<BookingData>) => void;
}

const StepReview = ({ data, onNext }: StepReviewProps) => {
  const nights = Math.ceil(
    (new Date(data.checkOutDate).getTime() - new Date(data.checkInDate).getTime()) / (1000 * 60 * 60 * 24)
  );
  const pricePerNight = 250;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Review Your Booking</h3>
        <p className="text-gray-600">Make sure everything is correct</p>
      </div>

      <div className="space-y-4">
        <div className="border border-gray-200 rounded-lg p-4 flex items-start gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-white text-2xl">
            🌍
          </div>
          <div className="flex-1">
            <p className="text-xs text-gray-600 font-medium uppercase">Destination</p>
            <h4 className="text-lg font-bold text-gray-900 mt-1">{data.destination}</h4>
            <p className="text-sm text-gray-600 mt-1">{data.propertyType}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-[#1E3A8A]" />
              <p className="text-xs text-gray-600 font-medium uppercase">Check-in</p>
            </div>
            <p className="font-semibold text-gray-900">{formatDate(data.checkInDate)}</p>
            <p className="text-xs text-gray-600 mt-1">After 3:00 PM</p>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-[#1E3A8A]" />
              <p className="text-xs text-gray-600 font-medium uppercase">Check-out</p>
            </div>
            <p className="font-semibold text-gray-900">{formatDate(data.checkOutDate)}</p>
            <p className="text-xs text-gray-600 mt-1">Before 11:00 AM</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4 text-[#1E3A8A]" />
              <p className="text-xs text-gray-600 font-medium uppercase">Guests</p>
            </div>
            <p className="font-semibold text-gray-900">{data.guests}</p>
            <p className="text-xs text-gray-600 mt-1">guest{data.guests !== 1 ? 's' : ''}</p>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Home className="w-4 h-4 text-[#1E3A8A]" />
              <p className="text-xs text-gray-600 font-medium uppercase">Bedrooms</p>
            </div>
            <p className="font-semibold text-gray-900">{data.rooms}</p>
            <p className="text-xs text-gray-600 mt-1">bedroom{data.rooms !== 1 ? 's' : ''}</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-4">
        <h4 className="font-semibold text-gray-900 mb-3">Price Breakdown</h4>
        <div className="space-y-2 text-sm mb-3">
          <div className="flex justify-between text-gray-700">
            <span>${pricePerNight} × {nights} nights × {data.rooms} room{data.rooms !== 1 ? 's' : ''}</span>
            <span className="font-medium">${pricePerNight * nights * data.rooms}</span>
          </div>
          <div className="flex justify-between text-gray-700">
            <span>Cleaning fee</span>
            <span className="font-medium">$50</span>
          </div>
          <div className="flex justify-between text-gray-700">
            <span>Service fee</span>
            <span className="font-medium">$45</span>
          </div>
        </div>
        <div className="border-t border-blue-300 pt-2 flex justify-between font-bold text-lg text-[#1E3A8A]">
          <span>Total</span>
          <span>${data.totalPrice + 95}</span>
        </div>
      </div>

      <button
        onClick={() => onNext()}
        className="w-full py-3 bg-[#1E3A8A] hover:bg-[#1E40AF] text-white rounded-lg font-semibold transition-colors"
      >
        Continue to Confirmation
      </button>
    </div>
  );
};

export default StepReview;
