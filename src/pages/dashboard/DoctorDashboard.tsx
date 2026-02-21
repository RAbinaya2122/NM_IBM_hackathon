import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Users, Calendar, Clock, Activity, ArrowRight, Video, AlertTriangle, Edit, Star, MapPin } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { cn } from '../../lib/utils';
import ProfileModal from '../../components/ProfileModal';

const DoctorDashboard = () => {
  const { user, appointments, emergencyAlerts } = useStore();
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  const myAppointments = appointments.filter(a => a.doctorId === user?.id);
  const todayAppointments = myAppointments.filter(a => a.status === 'upcoming');
  const activeEmergencies = emergencyAlerts.filter(a => a.status === 'active');

  // Cast user to any to access doctor specific fields safely
  const doctorData = user as any;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Emergency Banner */}
      {activeEmergencies.length > 0 && (
        <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-6 rounded-r-2xl flex flex-col md:flex-row items-center justify-between gap-4 animate-pulse shadow-lg shadow-red-100 dark:shadow-none">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-100 dark:bg-red-900/50 rounded-full">
               <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
            <div>
              <h3 className="text-red-800 dark:text-red-200 font-bold text-lg">Active Emergency Alert!</h3>
              <p className="text-red-600 dark:text-red-300">Patient {activeEmergencies[0].patientName} requires immediate attention at {activeEmergencies[0].location}.</p>
            </div>
          </div>
          <button 
            onClick={() => navigate('/emergency')}
            className="px-6 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-colors shadow-lg shadow-red-200 dark:shadow-none whitespace-nowrap"
          >
            Respond Now
          </button>
        </div>
      )}

      {/* Profile & Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl shadow-blue-200 dark:shadow-none relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <Activity className="w-64 h-64" />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="relative">
            <img 
              src={user?.avatar} 
              alt={user?.name} 
              className="w-24 h-24 rounded-2xl border-4 border-white/20 shadow-lg object-cover"
            />
            <button 
              onClick={() => setIsProfileOpen(true)}
              className="absolute -bottom-2 -right-2 p-2 bg-white text-blue-600 rounded-xl shadow-lg hover:bg-gray-50 transition-colors"
            >
              <Edit className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-3xl font-bold">Dr. {user?.name}</h1>
              <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-medium backdrop-blur-sm border border-white/10">
                {doctorData.specialty || 'General Physician'}
              </span>
            </div>
            <p className="text-blue-100 mb-4 max-w-2xl">{doctorData.bio || 'Welcome back to your dashboard. You have new appointments today.'}</p>
            
            <div className="flex flex-wrap gap-4 text-sm font-medium text-blue-100">
              <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                {doctorData.rating || '5.0'} Rating
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg">
                <Activity className="w-4 h-4" />
                {doctorData.experience || 0} Years Exp.
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg">
                <MapPin className="w-4 h-4" />
                {doctorData.location || 'Main Building'}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 min-w-[200px]">
            <Link to="/doctor/schedule" className="px-4 py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 text-center shadow-lg transition-colors">
              Manage Schedule
            </Link>
            <Link to="/doctor/patients" className="px-4 py-3 bg-blue-500/30 text-white border border-white/20 rounded-xl font-medium hover:bg-blue-500/40 text-center backdrop-blur-sm transition-colors">
              View Patients
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Patients', value: '1,240', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
          { label: 'Appointments', value: myAppointments.length, icon: Calendar, color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-900/20' },
          { label: 'Pending Reports', value: '12', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-900/20' },
          { label: 'Surgery Success', value: '98%', icon: Activity, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-900/20' }
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className={cn("p-3 rounded-xl", stat.bg, stat.color)}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Today's Schedule */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Today's Schedule</h2>
            <Link to="/doctor/schedule" className="text-blue-600 font-medium hover:bg-blue-50 px-4 py-2 rounded-lg transition-colors">See All</Link>
          </div>
          
          <div className="space-y-4">
            {todayAppointments.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 dark:bg-gray-700/30 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700">
                <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 dark:text-gray-400 font-medium">No appointments for today.</p>
                <p className="text-sm text-gray-400">Enjoy your free time!</p>
              </div>
            ) : (
              todayAppointments.map(apt => (
                <div key={apt.id} className="flex items-center gap-6 p-5 bg-gray-50 dark:bg-gray-700/30 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-800 transition-colors group">
                  <div className="flex flex-col items-center justify-center w-16 h-16 bg-white dark:bg-gray-800 rounded-xl shadow-sm text-blue-600 dark:text-blue-400 border border-gray-100 dark:border-gray-600">
                    <span className="text-xs font-bold uppercase">{apt.time.split(':')[1] === '00' ? apt.time.split(':')[0] : apt.time}</span>
                    <span className="text-xs text-gray-400">AM</span>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">{apt.patientName}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mt-1">
                      <span className="px-2 py-0.5 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-600 text-xs font-medium uppercase tracking-wide">{apt.type}</span>
                      <span>•</span>
                      <span>{apt.notes}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {apt.type === 'video' && (
                      <button className="p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 rounded-xl hover:bg-purple-200 dark:hover:bg-purple-900/50 transition-colors" title="Start Video Call">
                        <Video className="w-5 h-5" />
                      </button>
                    )}
                    <button className="p-3 bg-white dark:bg-gray-800 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl border border-gray-200 dark:border-gray-600 hover:border-blue-200 transition-colors">
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions / Notifications */}
        <div className="space-y-6">
          <div className="bg-gray-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />
            
            <h3 className="font-bold text-lg mb-2 relative z-10">Emergency Status</h3>
            <p className="text-gray-400 text-sm mb-6 relative z-10">You are currently marked as available for emergency calls.</p>
            
            <div className="flex items-center justify-between bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/5 relative z-10">
              <span className="font-medium">Availability</span>
              <div className="flex items-center gap-2 px-3 py-1 bg-green-500/20 rounded-full border border-green-500/30">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-green-400 font-bold text-xs tracking-wide">ONLINE</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
               <h3 className="font-bold text-gray-900 dark:text-white">Recent Lab Results</h3>
               <button className="text-blue-600 text-xs font-bold uppercase hover:underline">View All</button>
            </div>
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center gap-4 p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-xl transition-colors cursor-pointer">
                  <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 font-bold text-xs">
                    JD
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">John Doe</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Blood Work • 2h ago</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
    </div>
  );
};

export default DoctorDashboard;
