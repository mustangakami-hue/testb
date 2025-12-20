import { Calendar } from 'lucide-react';
import { BookingData } from './BookingForm';
import { useState } from 'react';

interface StepDatesProps {
  data: BookingData;
  onNext: (data: Partial<BookingData>) => void;
}

const StepDates = ({ data, onNext }: StepDatesProps) => {
  const [checkInDate, setCheckInDate] = useState(data.checkInDate);
  const [checkOutDate, setCheckOutDate] = useState(data.checkOutDate);

  const handleNext = () => {
    if (checkInDate && checkOutDate && new Date(checkInDate) < new Date(checkOutDate)) {
      const nights = Math.ceil(
        (new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) / (1000 * 60 * 60 * 24)
      );
      const pricePerNight = 250;
      const totalPrice = nights * pricePerNight * data.rooms;
      onNext({
        checkInDate,
        checkOutDate,
        totalPrice,
      });
    }
  };

  const isValid = checkInDate && checkOutDate && new Date(checkInDate) < new Date(checkOutDate);

  const today = new Date().toISOString().split('T')[0];

  const nights = checkInDate && checkOutDate
    ? Math.ceil(
        (new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) / (1000 * 60 * 60 * 24)
      )
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">When are you traveling?</h3>
        <p className="text-gray-600">Select your check-in and check-out dates</p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <p className="text-sm text-[#1E3A8A] font-medium">
          {nights > 0 ? `${nights} night${nights !== 1 ? 's' : ''} • $${250 * nights * data.rooms} total` : 'Select dates to calculate price'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Check-in Date
          </label>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="date"
              value={checkInDate}
              onChange={(e) => setCheckInDate(e.target.value)}
              min={today}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Check-out Date
          </label>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="date"
              value={checkOutDate}
              onChange={(e) => setCheckOutDate(e.target.value)}
              min={checkInDate || today}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent"
            />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="font-semibold text-gray-900">Quick Select</h4>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'This weekend', days: 2 },
            { label: 'Next week', days: 7 },
            { label: 'Next month', days: 30 },
            { label: 'Next season', days: 90 },
          ].map((option) => (
            <button
              key={option.label}
              onClick={() => {
                const checkIn = new Date();
                checkIn.setDate(checkIn.getDate() + 1);
                const checkOut = new Date(checkIn);
                checkOut.setDate(checkOut.getDate() + option.days);

                setCheckInDate(checkIn.toISOString().split('T')[0]);
                setCheckOutDate(checkOut.toISOString().split('T')[0]);
              }}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              {option.label}
            </button>
          ))}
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
        Continue to Guests
      </button>
    </div>
  );
};

export default StepDates;
