import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { FileText, Search, Filter, Eye, Clock, Shield } from 'lucide-react';
import { cn } from '../../lib/utils';

const AdminRecords = () => {
  const { medicalRecords, auditLogs } = useStore();
  const [activeTab, setActiveTab] = useState<'prescriptions' | 'reports' | 'audit'>('prescriptions');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRecords = medicalRecords.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          r.doctorName?.toLowerCase().includes(searchTerm.toLowerCase());
    if (activeTab === 'prescriptions') return r.type === 'prescription' && matchesSearch;
    if (activeTab === 'reports') return r.type !== 'prescription' && matchesSearch;
    return false;
  });

  const filteredAudit = auditLogs.filter(log => 
    log.action.toLowerCase().includes(searchTerm.toLowerCase()) || 
    log.performedBy.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Records & Audit</h1>
        <p className="text-gray-500 dark:text-gray-400">System-wide records and activity trails</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-gray-200 dark:border-gray-700">
        {[
          { id: 'prescriptions', label: 'Prescriptions', icon: FileText },
          { id: 'reports', label: 'Medical Reports', icon: Filter },
          { id: 'audit', label: 'Audit Trail', icon: Shield }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors",
              activeTab === tab.id 
                ? "border-blue-600 text-blue-600 dark:text-blue-400" 
                : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input 
          type="text" 
          placeholder="Search records or logs..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Content */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
        {activeTab === 'audit' ? (
          <table className="w-full text-left">
            <thead className="bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-500 dark:text-gray-400">
              <tr>
                <th className="px-6 py-4 font-medium">Action</th>
                <th className="px-6 py-4 font-medium">Performed By</th>
                <th className="px-6 py-4 font-medium">Role</th>
                <th className="px-6 py-4 font-medium">Details</th>
                <th className="px-6 py-4 font-medium">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {filteredAudit.map(log => (
                <tr key={log.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{log.action}</td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{log.performedBy}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs font-bold uppercase text-gray-600 dark:text-gray-300">{log.role}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">{log.details}</td>
                  <td className="px-6 py-4 text-gray-400 text-xs font-mono">{new Date(log.timestamp).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-500 dark:text-gray-400">
              <tr>
                <th className="px-6 py-4 font-medium">Title</th>
                <th className="px-6 py-4 font-medium">Doctor</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Created By</th>
                <th className="px-6 py-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {filteredRecords.map(rec => (
                <tr key={rec.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{rec.title}</td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{rec.doctorName || 'N/A'}</td>
                  <td className="px-6 py-4 text-gray-500 dark:text-gray-400">{rec.date}</td>
                  <td className="px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">{rec.createdBy || 'System'}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredRecords.length === 0 && (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">No records found.</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminRecords;
