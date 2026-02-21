import React from 'react';
import { useStore } from '../../context/StoreContext';
import { Users, UserPlus, Activity, DollarSign, Settings, Check, X, TrendingUp, Shield, CheckCircle } from 'lucide-react';

const AdminDashboard = () => {
  const { users, doctors, appointments, approveDoctor, rejectDoctor, formatAmount } = useStore();
  
  // Filter pending doctors from the local users list
  const pendingDoctors = users.filter(u => u.role === 'doctor' && (u as any).status === 'pending');

  // Calculate total revenue from mock data for display
  const totalRevenue = 45000; // Mock base revenue

  const stats = [
    { 
      label: 'Total Patients', 
      value: users.filter(u => u.role === 'patient').length, 
      icon: Users, 
      gradient: 'from-blue-500 to-blue-600',
      shadow: 'shadow-blue-200 dark:shadow-none'
    },
    { 
      label: 'Active Doctors', 
      value: doctors.length, 
      icon: UserPlus, 
      gradient: 'from-emerald-500 to-emerald-600',
      shadow: 'shadow-emerald-200 dark:shadow-none'
    },
    { 
      label: 'Appointments', 
      value: appointments.length, 
      icon: Activity, 
      gradient: 'from-purple-500 to-purple-600',
      shadow: 'shadow-purple-200 dark:shadow-none'
    },
    { 
      label: 'Revenue', 
      value: formatAmount(totalRevenue), 
      icon: DollarSign, 
      gradient: 'from-orange-500 to-orange-600',
      shadow: 'shadow-orange-200 dark:shadow-none'
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Header Section */}
      <div className="bg-gray-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <Shield className="w-64 h-64" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Admin Control Center</h1>
            <p className="text-gray-400">Welcome back, Administrator. System is running optimally.</p>
          </div>
          <button className="flex items-center gap-2 px-5 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl hover:bg-white/20 transition-colors">
            <Settings className="w-5 h-5" />
            System Settings
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className={`bg-white dark:bg-gray-800 p-1 rounded-2xl shadow-lg ${stat.shadow} transition-transform hover:scale-[1.02]`}>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl h-full flex items-center gap-4 relative overflow-hidden">
                <div className={`absolute right-0 top-0 w-24 h-24 bg-gradient-to-br ${stat.gradient} opacity-10 rounded-bl-full`} />
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.gradient} text-white shadow-lg`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Pending Approvals Section */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              Doctor Approvals
              {pendingDoctors.length > 0 && (
                <span className="bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs font-bold px-2 py-1 rounded-full animate-pulse">
                  {pendingDoctors.length} Pending
                </span>
              )}
            </h2>
          </div>

          {pendingDoctors.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
              <p className="text-gray-900 dark:text-white font-medium">All Caught Up!</p>
              <p className="text-gray-500 dark:text-gray-400 text-sm">No pending doctor applications.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingDoctors.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/30 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-800 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-lg">
                      {doc.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white">{doc.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{doc.email}</p>
                      <p className="text-xs text-gray-400 mt-1">Applied: {new Date((doc as any).createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => approveDoctor(doc.id)}
                      className="px-4 py-2 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 shadow-lg shadow-green-200 dark:shadow-none transition-all flex items-center gap-2"
                    >
                      <Check className="w-4 h-4" /> Approve
                    </button>
                    <button 
                      onClick={() => rejectDoctor(doc.id)}
                      className="px-4 py-2 bg-white dark:bg-gray-800 text-red-500 border border-red-200 dark:border-red-900 rounded-xl font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-all flex items-center gap-2"
                    >
                      <X className="w-4 h-4" /> Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* System Health & Quick Stats */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-6 text-white shadow-xl">
            <h2 className="text-lg font-bold mb-6">System Status</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-white/10 p-3 rounded-xl backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="font-medium">Server Uptime</span>
                </div>
                <span className="font-bold">99.9%</span>
              </div>
              <div className="flex items-center justify-between bg-white/10 p-3 rounded-xl backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                  <span className="font-medium">Database</span>
                </div>
                <span className="font-bold">Connected</span>
              </div>
              <div className="flex items-center justify-between bg-white/10 p-3 rounded-xl backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                  <span className="font-medium">Backup</span>
                </div>
                <span className="font-bold">Synced</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Top Performing Doctors</h2>
            <div className="space-y-4">
              {doctors.slice(0, 3).map((doc, i) => (
                <div key={doc.id} className="flex items-center gap-3">
                  <span className="w-6 text-center font-bold text-gray-400">0{i + 1}</span>
                  <img src={doc.avatar} alt={doc.name} className="w-10 h-10 rounded-full object-cover" />
                  <div className="flex-1">
                    <p className="font-bold text-sm text-gray-900 dark:text-white">{doc.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{doc.specialty}</p>
                  </div>
                  <div className="text-xs font-bold text-green-600 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded">
                    98%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
