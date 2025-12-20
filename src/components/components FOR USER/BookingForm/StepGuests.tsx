import { Users, Plus, Minus } from 'lucide-react';
import { BookingData } from './BookingForm';
import { useState } from 'react';

interface StepGuestsProps {
  data: BookingData;
  onNext: (data: Partial<BookingData>) => void;
}

const StepGuests = ({ data, onNext }: StepGuestsProps) => {
  const [guests, setGuests] = useState(data.guests);
  const [rooms, setRooms] = useState(data.rooms);

  const handleNext = () => {
    const totalPrice = Math.ceil(
      (new Date(data.checkOutDate).getTime() - new Date(data.checkInDate).getTime()) / (1000 * 60 * 60 * 24)
    ) * 250 * rooms;

    onNext({
      guests,
      rooms,
      totalPrice,
    });
  };

  const maxGuests = 16;
  const maxRooms = 5;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Who's traveling?</h3>
        <p className="text-gray-600">Let us know about your group</p>
      </div>

      <div className="space-y-6">
        <div className="border border-gray-300 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-[#1E3A8A]" />
              <div>
                <label className="block text-sm font-semibold text-gray-900">Guests</label>
                <p className="text-xs text-gray-600">How many guests?</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-gray-100 rounded-lg">
              <button
                onClick={() => setGuests(Math.max(1, guests - 1))}
                className="p-2 hover:bg-gray-200 transition-colors"
              >
                <Minus className="w-4 h-4 text-gray-600" />
              </button>
              <span className="w-8 text-center font-semibold text-gray-900">{guests}</span>
              <button
                onClick={() => setGuests(Math.min(maxGuests, guests + 1))}
                className="p-2 hover:bg-gray-200 transition-colors"
              >
                <Plus className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
          <p className="text-xs text-gray-500">{guests} guest{guests !== 1 ? 's' : ''}</p>
        </div>

        <div className="border border-gray-300 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div>
              <label className="block text-sm font-semibold text-gray-900">Bedrooms</label>
              <p className="text-xs text-gray-600">How many rooms?</p>
            </div>
            <div className="flex items-center gap-3 bg-gray-100 rounded-lg">
              <button
                onClick={() => setRooms(Math.max(1, rooms - 1))}
                className="p-2 hover:bg-gray-200 transition-colors"
              >
                <Minus className="w-4 h-4 text-gray-600" />
              </button>
              <span className="w-8 text-center font-semibold text-gray-900">{rooms}</span>
              <button
                onClick={() => setRooms(Math.min(maxRooms, rooms + 1))}
                className="p-2 hover:bg-gray-200 transition-colors"
              >
                <Plus className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
          <p className="text-xs text-gray-500">{rooms} bedroom{rooms !== 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <p className="text-sm text-green-800 font-medium">
          Great! {guests} guest{guests !== 1 ? 's' : ''} in {rooms} bedroom{rooms !== 1 ? 's' : ''}
        </p>
      </div>

      <button
        onClick={handleNext}
        className="w-full py-3 bg-[#1E3A8A] hover:bg-[#1E40AF] text-white rounded-lg font-semibold transition-colors"
      >
        Continue to Review
      </button>
    </div>
  );
};

export default StepGuests;
