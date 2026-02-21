import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Calendar, Clock, Video, MapPin, X, Check, Edit2, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../lib/utils';
import VideoCallModal from '../components/VideoCallModal';
import RescheduleModal from '../components/RescheduleModal';

const Appointments = () => {
  const { user, appointments, cancelAppointment } = useStore();
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');
  const [videoCallOpen, setVideoCallOpen] = useState(false);
  const [selectedDoctorForCall, setSelectedDoctorForCall] = useState('');
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>(null);
  const [rescheduleApt, setRescheduleApt] = useState<any>(null);

  if (!user) return null;

  const filteredAppointments = appointments.filter(apt => {
    const isMyApt = user.role === 'patient' ? apt.patientId === user.id : apt.doctorId === user.id;
    return isMyApt && apt.status === activeTab;
  });

  const handleStartCall = (aptId: string, doctorName: string) => {
    setSelectedDoctorForCall(doctorName);
    setSelectedAppointmentId(aptId);
    setVideoCallOpen(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Appointments</h1>
          <p className="text-gray-500 dark:text-gray-400">Manage your schedule and history</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <div className="flex gap-8">
          {['upcoming', 'completed', 'cancelled'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={cn(
                "pb-4 text-sm font-medium capitalize transition-colors relative",
                activeTab === tab 
                  ? "text-blue-600 dark:text-blue-400" 
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
              )}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:text-blue-400 rounded-t-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="space-y-4">
        {filteredAppointments.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-700">
            <Calendar className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">No appointments found</h3>
            <p className="text-gray-500 dark:text-gray-400">You don't have any {activeTab} appointments.</p>
          </div>
        ) : (
          filteredAppointments.map(apt => (
            <div key={apt.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
              
              {/* UPDATED BADGE */}
              {apt.isRescheduled && activeTab === 'upcoming' && (
                <div className="absolute top-0 right-0 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 text-[10px] font-bold px-3 py-1 rounded-bl-xl border-l border-b border-yellow-200 dark:border-yellow-800 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> UPDATED
                </div>
              )}

              <div className="flex items-start gap-4">
                <div className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0",
                  apt.type === 'video' ? "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400" : "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                )}>
                  {apt.type === 'video' ? <Video className="w-6 h-6" /> : <MapPin className="w-6 h-6" />}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                    {user.role === 'patient' ? apt.doctorName : apt.patientName}
                  </h3>
                  <div className="flex flex-wrap gap-4 mt-1 text-sm text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {format(new Date(apt.date), 'MMMM dd, yyyy')}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {apt.time}
                    </span>
                    <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-gray-600 dark:text-gray-300 capitalize text-xs font-medium">
                      {apt.type}
                    </span>
                  </div>
                </div>
              </div>

              {activeTab === 'upcoming' && (
                <div className="flex items-center gap-3 mt-4 md:mt-0">
                  {apt.type === 'video' && (
                    <button 
                      onClick={() => handleStartCall(apt.id, apt.doctorName)}
                      className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
                    >
                      <Video className="w-4 h-4" />
                      Join Call
                    </button>
                  )}
                  <button 
                    onClick={() => setRescheduleApt(apt)}
                    className="px-4 py-2 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 rounded-lg text-sm font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors flex items-center gap-2"
                  >
                    <Edit2 className="w-4 h-4" />
                    Reschedule
                  </button>
                  <button 
                    onClick={() => { if(confirm('Are you sure you want to cancel?')) cancelAppointment(apt.id) }}
                    className="px-4 py-2 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-lg text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <VideoCallModal 
        isOpen={videoCallOpen} 
        onClose={() => setVideoCallOpen(false)}
        doctorName={selectedDoctorForCall}
        appointmentId={selectedAppointmentId}
      />

      <RescheduleModal 
        isOpen={!!rescheduleApt} 
        onClose={() => setRescheduleApt(null)} 
        appointment={rescheduleApt} 
      />
    </div>
  );
};

export default Appointments;
