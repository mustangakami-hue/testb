import { useState } from 'react';
import { ChevronRight, ChevronLeft, MapPin, Calendar, Users, DollarSign, Check } from 'lucide-react';
import StepDestination from './StepDestination';
import StepDates from './StepDates';
import StepGuests from './StepGuests';
import StepReview from './StepReview';
import StepConfirmation from './StepConfirmation';

export interface BookingData {
  destination: string;
  checkInDate: string;
  checkOutDate: string;
  guests: number;
  rooms: number;
  totalPrice: number;
  propertyType?: string;
}

interface BookingFormProps {
  onClose: () => void;
  onBookingComplete?: (booking: BookingData) => void;
}

const BookingForm = ({ onClose, onBookingComplete }: BookingFormProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>({
    destination: '',
    checkInDate: '',
    checkOutDate: '',
    guests: 1,
    rooms: 1,
    totalPrice: 0,
  });

  const steps = [
    { number: 1, title: 'Destination', icon: MapPin },
    { number: 2, title: 'Dates', icon: Calendar },
    { number: 3, title: 'Guests', icon: Users },
    { number: 4, title: 'Review', icon: DollarSign },
    { number: 5, title: 'Confirmation', icon: Check },
  ];

  const handleNext = (data?: Partial<BookingData>) => {
    if (data) {
      setBookingData(prev => ({ ...prev, ...data }));
    }
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = (finalData?: Partial<BookingData>) => {
    if (finalData) {
      const completeBooking = { ...bookingData, ...finalData };
      setBookingData(completeBooking);
      onBookingComplete?.(completeBooking);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#1E3A8A] to-[#3B82F6] text-white p-6">
          <h2 className="text-2xl font-bold">Complete Your Booking</h2>
          <p className="text-blue-100 mt-1">Step {currentStep} of 5</p>
        </div>

        {/* Progress Steps */}
        <div className="px-6 pt-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const isCompleted = step.number < currentStep;
              const isActive = step.number === currentStep;

              return (
                <div key={step.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                        isCompleted
                          ? 'bg-green-500 text-white'
                          : isActive
                          ? 'bg-[#1E3A8A] text-white ring-4 ring-[#1E3A8A] ring-opacity-30'
                          : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      {isCompleted ? <Check className="w-5 h-5" /> : step.number}
                    </div>
                    <p
                      className={`text-xs font-medium mt-2 text-center ${
                        isActive ? 'text-[#1E3A8A] font-bold' : 'text-gray-600'
                      }`}
                    >
                      {step.title}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`h-1 flex-1 mx-2 rounded-full ${
                        isCompleted ? 'bg-green-500' : 'bg-gray-200'
                      }`}
                    ></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-8">
          {currentStep === 1 && (
            <StepDestination data={bookingData} onNext={handleNext} />
          )}
          {currentStep === 2 && (
            <StepDates data={bookingData} onNext={handleNext} />
          )}
          {currentStep === 3 && (
            <StepGuests data={bookingData} onNext={handleNext} />
          )}
          {currentStep === 4 && (
            <StepReview data={bookingData} onNext={handleNext} />
          )}
          {currentStep === 5 && (
            <StepConfirmation data={bookingData} onComplete={handleComplete} />
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-6 flex gap-3 justify-between bg-gray-50">
          <button
            onClick={currentStep === 1 ? onClose : handlePrev}
            className="px-6 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            {currentStep === 1 ? 'Cancel' : 'Back'}
          </button>

          {currentStep < 5 ? (
            <button
              onClick={() => handleNext()}
              className="px-6 py-2 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#1E40AF] transition-colors flex items-center gap-2 ml-auto"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default BookingForm;
