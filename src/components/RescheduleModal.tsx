import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Save, AlertCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { cn } from '../lib/utils';

interface RescheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: any;
}

const RescheduleModal: React.FC<RescheduleModalProps> = ({ isOpen, onClose, appointment }) => {
  const { rescheduleAppointment, doctors, appointments } = useStore();
  const [date, setDate] = useState(appointment?.date || '');
  const [time, setTime] = useState(appointment?.time || '');
  const [error, setError] = useState('');

  useEffect(() => {
    if (appointment) {
      setDate(appointment.date);
      setTime(appointment.time);
    }
  }, [appointment, isOpen]);

  if (!isOpen || !appointment) return null;

  // Find the doctor to get their availability
  const doctor = doctors.find(d => d.id === appointment.doctorId);
  
  // Get booked slots for the selected date to disable them
  const bookedSlots = appointments
    .filter(a => a.doctorId === appointment.doctorId && a.date === date && a.status !== 'cancelled' && a.id !== appointment.id)
    .map(a => a.time);

  // Available slots for the doctor
  const availableSlots = (doctor?.availability || []).filter((slot: string) => !bookedSlots.includes(slot));

  const handleSave = () => {
    if (!time) {
      setError('Please select a time slot');
      return;
    }
    rescheduleAppointment(appointment.id, date, time);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="bg-blue-600 p-4 text-white flex justify-between items-center">
          <div>
            <h2 className="font-bold">Reschedule Appointment</h2>
            <p className="text-blue-100 text-xs mt-0.5">with {doctor?.name}</p>
          </div>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        
        <div className="p-6 space-y-6">
          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">New Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="date" 
                value={date}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => { setDate(e.target.value); setTime(''); }}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Available Time Slots</label>
            {availableSlots.length > 0 ? (
              <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto p-1">
                {availableSlots.map((slot: string) => (
                  <button
                    key={slot}
                    onClick={() => setTime(slot)}
                    className={cn(
                      "py-2 px-3 rounded-lg text-sm font-medium transition-all border",
                      time === slot
                        ? "bg-blue-600 text-white border-blue-600 shadow-md"
                        : "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-blue-400"
                    )}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-dashed border-gray-200 dark:border-gray-700">
                <Clock className="w-6 h-6 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-500">No slots available for this date.</p>
              </div>
            )}
          </div>

          <button 
            onClick={handleSave}
            disabled={!time}
            className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-200 dark:shadow-none"
          >
            <Save className="w-4 h-4" />
            Confirm Reschedule
          </button>
        </div>
      </div>
    </div>
  );
};

export default RescheduleModal;
