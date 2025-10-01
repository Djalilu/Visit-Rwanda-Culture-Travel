import React, { useState, useMemo } from 'react';
import { Experience } from '../types';
// FIX: The LoadingSpinner component is in its own file and was incorrectly imported from Icons.
import { LoadingSpinner } from './LoadingSpinner';
import { 
    CloseIcon, 
    CheckCircleIcon, 
    UserGroupIcon, 
    CreditCardIcon, 
    PhoneModernIcon, 
    QrCodeIcon, 
    CalendarPlusIcon,
    ShareIcon
} from './Icons';
import { SafeImage } from './SafeImage';

interface BookingModalProps {
  experience: Experience;
  onClose: () => void;
}

type Step = 'details' | 'payment' | 'confirmation';

export const BookingModal: React.FC<BookingModalProps> = ({ experience, onClose }) => {
  const [step, setStep] = useState<Step>('details');
  const [travelers, setTravelers] = useState(1);
  const [userDetails, setUserDetails] = useState({ name: '', email: '', phone: '' });
  const [specialRequests, setSpecialRequests] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('momo');
  const [isLoading, setIsLoading] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<any>(null);

  const totalPrice = useMemo(() => experience.price * travelers, [experience.price, travelers]);

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call for payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const finalDetails = {
      id: `RW-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      experienceTitle: experience.title,
      date: new Date(new Date().setDate(new Date().getDate() + 14)).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }), // Mock data for 2 weeks from now
      travelers,
      totalPrice,
      userName: userDetails.name,
    };
    setBookingDetails(finalDetails);
    setIsLoading(false);
    setStep('confirmation');
  };

  const steps = [
    { id: 'details', name: 'Details' },
    { id: 'payment', name: 'Payment' },
    { id: 'confirmation', name: 'Confirmation' },
  ];

  const currentStepIndex = steps.findIndex(s => s.id === step);
  
  const renderDetailsStep = () => (
    <form onSubmit={handleDetailsSubmit} className="space-y-6">
      <div>
          <h3 className="text-lg font-medium text-gray-900">Your trip to {experience.location}</h3>
          <p className="mt-1 text-sm text-gray-500">{experience.title}</p>
      </div>

      <div className="flex items-center space-x-4">
        <label htmlFor="travelers" className="block text-sm font-medium text-gray-700">
          Travelers
        </label>
        <div className="flex items-center">
            <button type="button" onClick={() => setTravelers(t => Math.max(1, t - 1))} className="px-2 py-1 border rounded-md">-</button>
            <input
                type="number"
                id="travelers"
                value={travelers}
                readOnly
                className="w-12 text-center border-t border-b"
            />
            <button type="button" onClick={() => setTravelers(t => t + 1)} className="px-2 py-1 border rounded-md">+</button>
        </div>
      </div>
      
      <div className="space-y-4">
        <h4 className="font-medium text-gray-800">Traveler Information</h4>
        <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
            <input type="text" id="name" value={userDetails.name} onChange={e => setUserDetails({...userDetails, name: e.target.value})} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"/>
        </div>
        <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" id="email" value={userDetails.email} onChange={e => setUserDetails({...userDetails, email: e.target.value})} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"/>
        </div>
        <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
            <input type="tel" id="phone" value={userDetails.phone} onChange={e => setUserDetails({...userDetails, phone: e.target.value})} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"/>
        </div>
        <div>
            <label htmlFor="requests" className="block text-sm font-medium text-gray-700">Special Requests</label>
            <textarea id="requests" value={specialRequests} onChange={e => setSpecialRequests(e.target.value)} rows={3} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500" placeholder="e.g., dietary restrictions, accessibility needs..."></textarea>
        </div>
      </div>

      <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-800">Price Details</h4>
          <div className="flex justify-between mt-2 text-sm text-gray-600">
              <span>${experience.price} x {travelers} travelers</span>
              <span>${totalPrice}</span>
          </div>
          <div className="flex justify-between mt-1 text-sm text-gray-600">
              <span>Service fee</span>
              <span>$0</span>
          </div>
          <div className="flex justify-between mt-2 pt-2 border-t font-bold text-gray-900">
              <span>Total (USD)</span>
              <span>${totalPrice}</span>
          </div>
      </div>

      <button type="submit" className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition-colors">
        Proceed to Payment
      </button>
    </form>
  );

  const renderPaymentStep = () => (
    <form onSubmit={handlePaymentSubmit} className="space-y-6">
        <div>
          <h3 className="text-lg font-medium text-gray-900">Confirm and Pay</h3>
           <button type="button" onClick={() => setStep('details')} className="text-sm text-green-600 hover:underline">&larr; Back to details</button>
        </div>
        
        <div className="border rounded-lg p-4 space-y-3">
            <div className="flex items-start space-x-4">
                <SafeImage src={experience.image} alt={experience.title} className="w-24 h-24 object-cover rounded-md"/>
                <div>
                    <p className="text-sm text-gray-500">{experience.category}</p>
                    <p className="font-bold">{experience.title}</p>
                    <p className="text-sm text-gray-600">{travelers} traveler(s)</p>
                </div>
            </div>
             <div className="flex justify-between pt-2 border-t font-bold text-gray-900">
                <span>Total (USD)</span>
                <span>${totalPrice}</span>
            </div>
        </div>

        <div>
            <h4 className="font-medium text-gray-800 mb-2">Payment Method</h4>
            <div className="grid grid-cols-2 gap-4">
                <button type="button" onClick={() => setPaymentMethod('momo')} className={`p-4 border rounded-lg flex flex-col items-center justify-center space-y-2 ${paymentMethod === 'momo' ? 'ring-2 ring-green-500' : ''}`}>
                    <PhoneModernIcon className="w-8 h-8 text-green-600"/>
                    <span className="font-semibold">Mobile Money</span>
                </button>
                <button type="button" onClick={() => setPaymentMethod('card')} className={`p-4 border rounded-lg flex flex-col items-center justify-center space-y-2 ${paymentMethod === 'card' ? 'ring-2 ring-green-500' : ''}`}>
                    <CreditCardIcon className="w-8 h-8 text-green-600"/>
                    <span className="font-semibold">Credit Card</span>
                </button>
            </div>
        </div>
        
        {paymentMethod === 'momo' && (
             <div>
                <label htmlFor="momo_phone" className="block text-sm font-medium text-gray-700">Mobile Money Phone Number</label>
                <input type="tel" id="momo_phone" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500" placeholder="e.g. 07..."/>
            </div>
        )}

        {paymentMethod === 'card' && (
             <div className="space-y-2">
                <div>
                    <label htmlFor="card_number" className="block text-sm font-medium text-gray-700">Card Number</label>
                    <input type="text" id="card_number" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500" placeholder="•••• •••• •••• ••••"/>
                </div>
                 <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label htmlFor="expiry" className="block text-sm font-medium text-gray-700">Expiry</label>
                        <input type="text" id="expiry" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500" placeholder="MM/YY"/>
                    </div>
                     <div>
                        <label htmlFor="cvc" className="block text-sm font-medium text-gray-700">CVC</label>
                        <input type="text" id="cvc" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500" placeholder="•••"/>
                    </div>
                 </div>
            </div>
        )}

        <button type="submit" className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center" disabled={isLoading}>
            {isLoading ? <LoadingSpinner /> : `Confirm & Pay $${totalPrice}`}
        </button>
    </form>
  );

  const renderConfirmationStep = () => (
    <div className="text-center p-6">
        <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto"/>
        <h3 className="mt-4 text-2xl font-bold text-gray-900">Booking Confirmed!</h3>
        <p className="mt-2 text-gray-600">Your adventure awaits, {bookingDetails.userName}. A confirmation has been sent to your email.</p>
        
        <div className="mt-6 text-left bg-gray-50 p-4 rounded-lg border">
            <h4 className="font-bold text-gray-800">Booking Summary</h4>
            <div className="mt-2 space-y-2 text-sm">
                <p><strong>ID:</strong> {bookingDetails.id}</p>
                <p><strong>Experience:</strong> {bookingDetails.experienceTitle}</p>
                <p><strong>Date:</strong> {bookingDetails.date}</p>
                <p><strong>Travelers:</strong> {bookingDetails.travelers}</p>
                <p className="font-bold"><strong>Total Paid:</strong> ${bookingDetails.totalPrice}</p>
            </div>
        </div>
        
        <div className="mt-6 bg-white p-4 rounded-lg flex items-center justify-center">
            <QrCodeIcon className="w-32 h-32 text-gray-800" />
        </div>
        <p className="text-xs text-gray-500 mt-2">Scan this QR code at check-in</p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                <CalendarPlusIcon className="w-5 h-5 mr-2"/> Add to Calendar
            </button>
            <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                <ShareIcon className="w-5 h-5 mr-2"/> Share Booking
            </button>
        </div>

        <button onClick={onClose} className="mt-8 w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition-colors">
            Done
        </button>
    </div>
  );

  const renderContent = () => {
    if (isLoading && step !== 'confirmation') {
        return <div className="h-96 flex items-center justify-center"><LoadingSpinner text="Processing your booking..."/></div>;
    }
    switch(step) {
        case 'details': return renderDetailsStep();
        case 'payment': return renderPaymentStep();
        case 'confirmation': return renderConfirmationStep();
        default: return null;
    }
  }

  return (
    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50 transition-opacity">
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-bold text-gray-900">Complete Your Booking</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>

        <nav aria-label="Progress" className="p-4 border-b">
          <ol role="list" className="flex items-center">
            {steps.map((s, sIndex) => (
              <li key={s.name} className={`relative ${sIndex !== steps.length - 1 ? 'pr-8 sm:pr-20' : ''}`}>
                {sIndex < currentStepIndex ? (
                  <>
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                      <div className="h-0.5 w-full bg-green-600" />
                    </div>
                    <div className="relative w-8 h-8 flex items-center justify-center bg-green-600 rounded-full">
                      <CheckCircleIcon className="w-5 h-5 text-white" aria-hidden="true" />
                    </div>
                  </>
                ) : sIndex === currentStepIndex ? (
                  <>
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                      <div className="h-0.5 w-full bg-gray-200" />
                    </div>
                    <div className="relative w-8 h-8 flex items-center justify-center bg-white border-2 border-green-600 rounded-full">
                      <span className="h-2.5 w-2.5 bg-green-600 rounded-full" aria-hidden="true" />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                      <div className="h-0.5 w-full bg-gray-200" />
                    </div>
                    <div className="relative w-8 h-8 flex items-center justify-center bg-white border-2 border-gray-300 rounded-full" />
                  </>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="p-6 overflow-y-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};