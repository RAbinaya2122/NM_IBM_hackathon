import React from 'react';
import { useStore } from '../../context/StoreContext';
import { Trash2, CheckCircle, XCircle } from 'lucide-react';

const ManageDoctors = () => {
  const { doctors, deleteUser } = useStore();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Doctors</h1>
        <p className="text-gray-500 dark:text-gray-400">View and manage hospital medical staff</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/50">
              <th className="px-6 py-4 font-medium">Doctor</th>
              <th className="px-6 py-4 font-medium">Specialty</th>
              <th className="px-6 py-4 font-medium">Patients Served</th>
              <th className="px-6 py-4 font-medium">Rating</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {doctors.map((doc) => (
              <tr key={doc.id} className="group hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={doc.avatar} alt={doc.name} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{doc.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{doc.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-500 dark:text-gray-400">{doc.specialty}</td>
                <td className="px-6 py-4 text-gray-500 dark:text-gray-400">{doc.patientsServed}</td>
                <td className="px-6 py-4 text-yellow-500 font-medium">★ {doc.rating}</td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => { if(confirm('Delete doctor?')) deleteUser(doc.id) }}
                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageDoctors;
