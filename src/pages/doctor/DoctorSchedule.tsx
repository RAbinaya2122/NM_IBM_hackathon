import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Calendar as CalendarIcon, Clock, Video, MapPin, Plus, X, Save, AlertCircle, CheckCircle } from 'lucide-react';
import { cn } from '../../lib/utils';
import RescheduleModal from '../../components/RescheduleModal';
import PatientDetailsModal from '../../components/PatientDetailsModal';

const DoctorSchedule = () => {
  const { user, appointments, updateDoctorAvailability, doctors } = useStore();
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed'>('upcoming');
  
  const myAppointments = appointments.filter(a => a.doctorId === user?.id);
  const filteredAppointments = myAppointments.filter(a => activeTab === 'upcoming' ? a.status === 'upcoming' : a.status === 'completed');
  
  // Get current doctor object to access availability
  const currentDoctor = doctors.find(d => d.id === user?.id);
  const [availableSlots, setAvailableSlots] = useState<string[]>(currentDoctor?.availability || []);
  const [newSlot, setNewSlot] = useState('');

  // Modal States
  const [rescheduleApt, setRescheduleApt] = useState<any>(null);
  const [viewPatientId, setViewPatientId] = useState<string | null>(null);

  const handleAddSlot = () => {
    if (newSlot && !availableSlots.includes(newSlot)) {
      const updated = [...availableSlots, newSlot].sort();
      setAvailableSlots(updated);
      setNewSlot('');
    }
  };

  const handleRemoveSlot = (slot: string) => {
    setAvailableSlots(prev => prev.filter(s => s !== slot));
  };

  const handleSaveAvailability = () => {
    if (user?.id) {
      updateDoctorAvailability(user.id, availableSlots);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Schedule Management</h1>
        <p className="text-gray-500 dark:text-gray-400">Manage your availability and upcoming appointments</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Availability Settings */}
        <div className="lg:col-span-1 bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm h-fit">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-gray-900 dark:text-white">Set Availability</h2>
            <button 
              onClick={handleSaveAvailability}
              className="flex items-center gap-2 text-sm bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Save className="w-4 h-4" /> Save
            </button>
          </div>

          <div className="flex gap-2 mb-4">
            <input 
              type="time" 
              value={newSlot}
              onChange={(e) => setNewSlot(e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
            />
            <button 
              onClick={handleAddSlot}
              className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {availableSlots.map(slot => (
              <div key={slot} className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg text-sm font-medium">
                {slot}
                <button onClick={() => handleRemoveSlot(slot)} className="hover:text-red-500">
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            {availableSlots.length === 0 && (
              <p className="text-sm text-gray-400 italic">No slots added. You will appear unavailable.</p>
            )}
          </div>
        </div>

        {/* Appointments List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-bold text-gray-900 dark:text-white">Appointments</h2>
            <div className="flex bg-gray-100 dark:bg-gray-700 p-1 rounded-lg">
              <button 
                onClick={() => setActiveTab('upcoming')}
                className={cn(
                  "px-4 py-1.5 text-sm font-medium rounded-md transition-all",
                  activeTab === 'upcoming' ? "bg-white dark:bg-gray-600 text-blue-600 dark:text-white shadow-sm" : "text-gray-500 dark:text-gray-400"
                )}
              >
                Upcoming
              </button>
              <button 
                onClick={() => setActiveTab('completed')}
                className={cn(
                  "px-4 py-1.5 text-sm font-medium rounded-md transition-all",
                  activeTab === 'completed' ? "bg-white dark:bg-gray-600 text-blue-600 dark:text-white shadow-sm" : "text-gray-500 dark:text-gray-400"
                )}
              >
                Completed
              </button>
            </div>
          </div>

          {filteredAppointments.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <CalendarIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">No {activeTab} appointments.</p>
            </div>
          ) : (
            filteredAppointments.map(apt => (
              <div key={apt.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                
                {/* UPDATED BADGE */}
                {apt.isRescheduled && activeTab === 'upcoming' && (
                    <div className="absolute top-0 right-0 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 text-[10px] font-bold px-3 py-1 rounded-bl-xl border-l border-b border-yellow-200 dark:border-yellow-800 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> UPDATED
                    </div>
                )}

                {/* COMPLETED BADGE */}
                {activeTab === 'completed' && (
                    <div className="absolute top-0 right-0 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-[10px] font-bold px-3 py-1 rounded-bl-xl border-l border-b border-green-200 dark:border-green-800 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> DONE
                    </div>
                )}

                <div className="flex items-center gap-6">
                  <div className={cn(
                    "flex flex-col items-center justify-center w-16 h-16 rounded-xl",
                    activeTab === 'completed' ? "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400" : "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                  )}>
                    <span className="text-xs font-bold uppercase">{new Date(apt.date).toLocaleString('default', { month: 'short' })}</span>
                    <span className="text-xl font-bold">{new Date(apt.date).getDate()}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">{apt.patientName}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mt-1">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" /> {apt.time}
                      </span>
                      <span className="flex items-center gap-1 capitalize">
                        {apt.type === 'video' ? <Video className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
                        {apt.type}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  {activeTab === 'upcoming' && (
                    <button 
                      onClick={() => setRescheduleApt(apt)}
                      className="px-4 py-2 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      Reschedule
                    </button>
                  )}
                  <button 
                    onClick={() => setViewPatientId(apt.patientId)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Modals */}
      <RescheduleModal 
        isOpen={!!rescheduleApt} 
        onClose={() => setRescheduleApt(null)} 
        appointment={rescheduleApt} 
      />
      
      {viewPatientId && (
        <PatientDetailsModal 
          isOpen={!!viewPatientId} 
          onClose={() => setViewPatientId(null)} 
          patientId={viewPatientId} 
        />
      )}
    </div>
  );
};

export default DoctorSchedule;
