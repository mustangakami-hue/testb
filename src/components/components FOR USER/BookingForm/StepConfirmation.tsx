import { Check, Download, Calendar, MapPin } from 'lucide-react';
import { BookingData } from './BookingForm';

interface StepConfirmationProps {
  data: BookingData;
  onComplete: (data?: Partial<BookingData>) => void;
}

const StepConfirmation = ({ data, onComplete }: StepConfirmationProps) => {
  const bookingRef = `IRU-${new Date().getFullYear()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;

  const handleDownloadConfirmation = () => {
    const confirmationText = `
IRU VOYAGE - BOOKING CONFIRMATION
================================

Booking Reference: ${bookingRef}
Date: ${new Date().toLocaleDateString()}

BOOKING DETAILS:
Destination: ${data.destination}
Property Type: ${data.propertyType}
Check-in: ${new Date(data.checkInDate).toLocaleDateString()}
Check-out: ${new Date(data.checkOutDate).toLocaleDateString()}
Guests: ${data.guests}
Bedrooms: ${data.rooms}

PRICE BREAKDOWN:
Total Price: $${data.totalPrice + 95}

Thank you for booking with IRU Voyage!
    `;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(confirmationText));
    element.setAttribute('download', `booking_${bookingRef}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-center">
        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center animate-bounce">
          <Check className="w-10 h-10 text-white" />
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-bold text-gray-900">Booking Confirmed!</h3>
        <p className="text-gray-600 mt-2">Your adventure awaits. We've sent a confirmation email.</p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-left">
        <p className="text-sm text-gray-600 mb-2">Booking Reference</p>
        <p className="text-2xl font-bold text-[#1E3A8A] font-mono mb-4">{bookingRef}</p>
        <p className="text-xs text-gray-600">Save this reference for your records and email confirmation.</p>
      </div>

      <div className="space-y-3 bg-gray-50 rounded-lg p-5 text-left">
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-[#1E3A8A] mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs text-gray-600 font-medium uppercase">Destination</p>
            <p className="font-semibold text-gray-900">{data.destination}</p>
            <p className="text-sm text-gray-600">{data.propertyType}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Calendar className="w-5 h-5 text-[#1E3A8A] mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs text-gray-600 font-medium uppercase">Dates</p>
            <p className="font-semibold text-gray-900">
              {new Date(data.checkInDate).toLocaleDateString()} - {new Date(data.checkOutDate).toLocaleDateString()}
            </p>
            <p className="text-sm text-gray-600">{data.guests} guest{data.guests !== 1 ? 's' : ''} • {data.rooms} bedroom{data.rooms !== 1 ? 's' : ''}</p>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <p className="text-sm text-green-800 font-medium">
          Your confirmation email has been sent to sarah.johnson@email.com
        </p>
      </div>

      <div className="space-y-3">
        <button
          onClick={handleDownloadConfirmation}
          className="w-full px-4 py-3 text-white bg-[#1E3A8A] rounded-lg hover:bg-[#1E40AF] transition-colors font-semibold flex items-center justify-center gap-2"
        >
          <Download className="w-5 h-5" />
          Download Confirmation
        </button>
      </div>

      <div className="pt-4 border-t border-gray-200">
        <h4 className="font-semibold text-gray-900 mb-3">What's next?</h4>
        <ul className="space-y-2 text-sm text-gray-700 text-left">
          <li className="flex items-start gap-2">
            <span className="text-[#1E3A8A] font-bold">1.</span>
            <span>Check your email for the confirmation and host contact information</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#1E3A8A] font-bold">2.</span>
            <span>Reach out to your host to introduce yourself</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#1E3A8A] font-bold">3.</span>
            <span>Review house rules and parking information</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#1E3A8A] font-bold">4.</span>
            <span>Pack your bags and prepare for an amazing trip!</span>
          </li>
        </ul>
      </div>

      <button
        onClick={() => onComplete()}
        className="w-full px-4 py-3 text-[#1E3A8A] bg-white border-2 border-[#1E3A8A] rounded-lg hover:bg-blue-50 transition-colors font-semibold"
      >
        Back to Dashboard
      </button>
    </div>
  );
};

export default StepConfirmation;
