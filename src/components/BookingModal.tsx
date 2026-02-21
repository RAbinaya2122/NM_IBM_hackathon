import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Phone, CheckCircle, AlertCircle, ExternalLink, CreditCard, Wallet, Banknote, QrCode, Timer } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { cn } from '../lib/utils';
import { generateGoogleCalendarUrl } from '../lib/calendarUtils';
import { Appointment } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctor: any;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, doctor }) => {
  const { bookAppointment, user, appointments } = useStore();
  
  // Steps: 'details' -> 'payment' -> 'qr' -> 'success'
  const [step, setStep] = useState<'details' | 'payment' | 'qr' | 'success'>('details');
  
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState('');
  const [phone, setPhone] = useState(user?.phone || '');
  const [type, setType] = useState<'video' | 'in-person'>('video');
  
  // Payment State
  const [currency, setCurrency] = useState<'INR' | 'USD' | 'CRYPTO'>('INR');
  const [paymentMethod, setPaymentMethod] = useState<'now' | 'later'>('now');
  
  // Timer State
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes in seconds
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [bookedAppointment, setBookedAppointment] = useState<Appointment | null>(null);

  // Timer Effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === 'qr' && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setError('Payment session expired. Please try again.');
    }
    return () => clearInterval(interval);
  }, [step, timeLeft]);

  // Reset timer when entering QR step
  useEffect(() => {
    if (step === 'qr') {
      setTimeLeft(120);
      setError('');
    }
  }, [step]);

  if (!isOpen || !doctor) return null;

  const bookedSlots = appointments
    .filter(a => a.doctorId === doctor.id && a.date === selectedDate && a.status !== 'cancelled')
    .map(a => a.time);

  const availableSlots = (doctor.availability || []).filter((time: string) => !bookedSlots.includes(time));

  // Pricing Logic - UPDATED TO START FROM 1500
  const getPrice = () => {
    const baseRate = 1500; // Updated Base rate in INR
    if (currency === 'USD') return baseRate / 80; // Approx conversion
    if (currency === 'CRYPTO') return 0.00045; // Approx BTC
    return baseRate;
  };

  const formatPrice = (amount: number) => {
    if (currency === 'INR') return `₹${amount}`;
    if (currency === 'USD') return `$${amount.toFixed(2)}`;
    return `${amount} BTC`;
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleNext = () => {
    if (!selectedTime) {
      setError('Please select a time slot');
      return;
    }
    if (!phone) {
      setError('Please enter your phone number');
      return;
    }
    setError('');
    setStep('payment');
  };

  const handlePaymentProceed = () => {
    if (paymentMethod === 'now') {
      setStep('qr');
    } else {
      handleBook('pending');
    }
  };

  const handleBook = (status: 'paid' | 'pending') => {
    setLoading(true);
    setError('');

    setTimeout(() => {
      const tempId = Math.random().toString(36).substr(2, 9);
      
      const appointmentData = {
        doctorId: doctor.id,
        doctorName: doctor.name,
        date: selectedDate,
        time: selectedTime,
        type,
        phone,
        notes: 'Booked via Portal',
        amount: getPrice(),
        currency: currency,
        paymentStatus: status
      };

      const result = bookAppointment(appointmentData);

      setLoading(false);

      if (result.success) {
        setStep('success');
        setBookedAppointment({
          ...appointmentData,
          id: tempId,
          patientId: user?.id || '',
          patientName: user?.name || '',
          status: 'upcoming',
          tokenNumber: 'Pending',
        } as Appointment);
      } else {
        setError(result.message || 'Booking failed');
      }
    }, 1000);
  };

  const resetModal = () => {
    setStep('details');
    setSelectedTime('');
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        
        <div className="bg-blue-600 p-6 text-white flex justify-between items-start">
          <div>
            <h2 className="text-xl font-bold">
              {step === 'payment' ? 'Select Payment' : step === 'qr' ? 'Scan to Pay' : step === 'success' ? 'Booking Confirmed' : 'Book Appointment'}
            </h2>
            <p className="text-blue-100 text-sm mt-1">with {doctor.name}</p>
          </div>
          <button onClick={resetModal} className="p-1 hover:bg-blue-700 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'success' ? (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto animate-bounce-slow">
              <CheckCircle className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Booking Confirmed!</h3>
              <p className="text-gray-500 dark:text-gray-400 mt-2">
                {paymentMethod === 'now' ? 'Payment Successful.' : 'Payment Pending (Pay Later).'} 
                <br/> SMS sent to {phone}.
              </p>
            </div>
            
            {bookedAppointment && (
              <a 
                href={generateGoogleCalendarUrl(bookedAppointment)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 bg-white border border-gray-200 dark:border-gray-700 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
              >
                <Calendar className="w-4 h-4" />
                Add to Google Calendar
                <ExternalLink className="w-3 h-3 ml-1" />
              </a>
            )}

            <button 
              onClick={resetModal}
              className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors"
            >
              Done
            </button>
          </div>
        ) : step === 'qr' ? (
          <div className="p-6 space-y-6 text-center">
            <div className="bg-white p-4 rounded-xl border-2 border-dashed border-gray-300 inline-block">
               {/* QR Code Placeholder */}
               <img 
                 src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=MediCarePayment-${formatPrice(getPrice())}`} 
                 alt="Payment QR" 
                 className="w-40 h-40 mx-auto"
               />
            </div>
            
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">Total Amount</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{formatPrice(getPrice())}</p>
            </div>

            <div className={cn(
              "flex items-center justify-center gap-2 text-lg font-bold",
              timeLeft < 30 ? "text-red-500" : "text-blue-600"
            )}>
              <Timer className="w-5 h-5" />
              {formatTime(timeLeft)}
            </div>

            {error && (
              <p className="text-red-500 text-sm font-medium">{error}</p>
            )}

            <div className="flex gap-3">
              <button 
                onClick={() => setStep('payment')}
                className="flex-1 py-3 text-gray-600 font-medium hover:bg-gray-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={() => handleBook('paid')}
                disabled={timeLeft === 0 || loading}
                className="flex-[2] py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-200 disabled:opacity-50"
              >
                {loading ? "Verifying..." : "Confirm Payment"}
              </button>
            </div>
          </div>
        ) : step === 'payment' ? (
          <div className="p-6 space-y-6">
             {/* Payment Step */}
             <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Consultation Fee</span>
                  <span className="font-bold text-gray-900 dark:text-white">{formatPrice(getPrice())}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Date & Time</span>
                  <span className="font-medium text-gray-900 dark:text-white">{selectedDate} at {selectedTime}</span>
                </div>
             </div>

             <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Select Currency</label>
                <div className="grid grid-cols-3 gap-2">
                  {['INR', 'USD', 'CRYPTO'].map((c) => (
                    <button
                      key={c}
                      onClick={() => setCurrency(c as any)}
                      className={cn(
                        "py-2 px-3 rounded-lg text-sm font-bold transition-all border",
                        currency === c
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600"
                      )}
                    >
                      {c === 'INR' ? '₹ INR' : c === 'USD' ? '$ USD' : '₿ BTC'}
                    </button>
                  ))}
                </div>
             </div>

             <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Payment Option</label>
                <div className="space-y-3">
                  <button
                    onClick={() => setPaymentMethod('now')}
                    className={cn(
                      "w-full flex items-center justify-between p-4 rounded-xl border transition-all",
                      paymentMethod === 'now' 
                        ? "border-blue-600 bg-blue-50 dark:bg-blue-900/20 ring-1 ring-blue-600" 
                        : "border-gray-200 dark:border-gray-700 hover:border-blue-300"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <QrCode className="w-5 h-5 text-blue-600" />
                      <div className="text-left">
                        <p className="font-bold text-gray-900 dark:text-white">Pay Now (QR Code)</p>
                        <p className="text-xs text-gray-500">Scan & Pay securely</p>
                      </div>
                    </div>
                    <div className={cn("w-4 h-4 rounded-full border-2", paymentMethod === 'now' ? "border-blue-600 bg-blue-600" : "border-gray-300")} />
                  </button>

                  <button
                    onClick={() => setPaymentMethod('later')}
                    className={cn(
                      "w-full flex items-center justify-between p-4 rounded-xl border transition-all",
                      paymentMethod === 'later' 
                        ? "border-blue-600 bg-blue-50 dark:bg-blue-900/20 ring-1 ring-blue-600" 
                        : "border-gray-200 dark:border-gray-700 hover:border-blue-300"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Banknote className="w-5 h-5 text-green-600" />
                      <div className="text-left">
                        <p className="font-bold text-gray-900 dark:text-white">Pay Later</p>
                        <p className="text-xs text-gray-500">Pay at clinic or later online</p>
                      </div>
                    </div>
                    <div className={cn("w-4 h-4 rounded-full border-2", paymentMethod === 'later' ? "border-blue-600 bg-blue-600" : "border-gray-300")} />
                  </button>
                </div>
             </div>

             <div className="flex gap-3">
               <button 
                 onClick={() => setStep('details')}
                 className="flex-1 py-3 text-gray-600 font-medium hover:bg-gray-100 rounded-xl"
               >
                 Back
               </button>
               <button
                 onClick={handlePaymentProceed}
                 className="flex-[2] py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
               >
                 {paymentMethod === 'now' ? "Proceed to Scan" : "Confirm Booking"}
               </button>
             </div>
          </div>
        ) : (
          <div className="p-6 space-y-6">
            {/* Details Step */}
            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Select Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  type="date" 
                  value={selectedDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Available Slots</label>
              <div className="grid grid-cols-3 gap-2">
                {availableSlots.length > 0 ? (
                  availableSlots.map((slot: string) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedTime(slot)}
                      className={cn(
                        "py-2 px-3 rounded-lg text-sm font-medium transition-all border",
                        selectedTime === slot
                          ? "bg-blue-600 text-white border-blue-600 shadow-md"
                          : "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-blue-400"
                      )}
                    >
                      {slot}
                    </button>
                  ))
                ) : (
                  <p className="col-span-3 text-sm text-gray-400 italic text-center py-2">No slots available for this date.</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    type="tel" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1234567890"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Consultation Type</label>
                <select 
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="video">Video Call</option>
                  <option value="in-person">In-Person</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleNext}
              className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
            >
              Next: Payment
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
