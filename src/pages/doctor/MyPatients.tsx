import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Search, MoreVertical, FileText, Eye } from 'lucide-react';
import PatientDetailsModal from '../../components/PatientDetailsModal';

const MyPatients = () => {
  const { appointments, users } = useStore();
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  
  // Extract unique patients from appointments
  const uniquePatients = Array.from(new Set(appointments.map(a => a.patientId)))
    .map(id => {
      const apt = appointments.find(a => a.patientId === id);
      const userDetails = users.find(u => u.id === id);
      return {
        id,
        name: apt?.patientName || 'Unknown',
        email: userDetails?.email || 'N/A',
        avatar: userDetails?.avatar,
        lastVisit: apt?.date || 'N/A',
        condition: 'Regular Checkup' // Mock data
      };
    });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Patients</h1>
          <p className="text-gray-500 dark:text-gray-400">Click on a patient to view full medical history</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search patients..." 
            className="pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/50">
              <th className="px-6 py-4 font-medium">Patient Name</th>
              <th className="px-6 py-4 font-medium">Email</th>
              <th className="px-6 py-4 font-medium">Last Visit</th>
              <th className="px-6 py-4 font-medium">Condition</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {uniquePatients.map((patient) => (
              <tr 
                key={patient.id} 
                onClick={() => setSelectedPatientId(patient.id)}
                className="group hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={patient.avatar} alt={patient.name} className="w-10 h-10 rounded-full object-cover" />
                    <span className="font-medium text-gray-900 dark:text-white">{patient.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">{patient.email}</td>
                <td className="px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">{patient.lastVisit}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                    {patient.condition}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {uniquePatients.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                  No patients found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedPatientId && (
        <PatientDetailsModal 
          isOpen={!!selectedPatientId} 
          onClose={() => setSelectedPatientId(null)} 
          patientId={selectedPatientId} 
        />
      )}
    </div>
  );
};

export default MyPatients;
