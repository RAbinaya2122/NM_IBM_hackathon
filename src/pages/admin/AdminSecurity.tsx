import React from 'react';
import { useStore } from '../../context/StoreContext';
import { Shield, Lock, AlertTriangle, CheckCircle, Server, Activity } from 'lucide-react';

const AdminSecurity = () => {
  const { loginLogs } = useStore();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Security Center</h1>
        <p className="text-gray-500 dark:text-gray-400">Monitor access and system integrity</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-2xl border border-green-100 dark:border-green-800">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-green-100 dark:bg-green-800 rounded-lg text-green-600 dark:text-green-300">
              <Server className="w-6 h-6" />
            </div>
            <span className="font-bold text-green-800 dark:text-green-200">Backup Status</span>
          </div>
          <p className="text-2xl font-bold text-green-700 dark:text-green-300">Active</p>
          <p className="text-sm text-green-600 dark:text-green-400 mt-1">Last backup: 2 mins ago</p>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-2xl border border-blue-100 dark:border-blue-800">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-blue-100 dark:bg-blue-800 rounded-lg text-blue-600 dark:text-blue-300">
              <Shield className="w-6 h-6" />
            </div>
            <span className="font-bold text-blue-800 dark:text-blue-200">Firewall</span>
          </div>
          <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">Enabled</p>
          <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">No threats detected</p>
        </div>

        <div className="bg-orange-50 dark:bg-orange-900/20 p-6 rounded-2xl border border-orange-100 dark:border-orange-800">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-orange-100 dark:bg-orange-800 rounded-lg text-orange-600 dark:text-orange-300">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <span className="font-bold text-orange-800 dark:text-orange-200">Failed Logins</span>
          </div>
          <p className="text-2xl font-bold text-orange-700 dark:text-orange-300">
            {loginLogs.filter(l => l.status === 'failed').length}
          </p>
          <p className="text-sm text-orange-600 dark:text-orange-400 mt-1">In last 24 hours</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
          <h2 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Lock className="w-5 h-5" /> Login History
          </h2>
          <button className="text-sm text-blue-600 hover:underline">Export Logs</button>
        </div>
        <table className="w-full text-left">
          <thead className="bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-500 dark:text-gray-400">
            <tr>
              <th className="px-6 py-4 font-medium">User</th>
              <th className="px-6 py-4 font-medium">Role</th>
              <th className="px-6 py-4 font-medium">IP Address</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {loginLogs.map(log => (
              <tr key={log.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{log.user}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs font-bold uppercase text-gray-600 dark:text-gray-300">{log.role}</span>
                </td>
                <td className="px-6 py-4 text-gray-500 dark:text-gray-400 font-mono text-sm">{log.ip}</td>
                <td className="px-6 py-4">
                  <span className={`flex items-center gap-1 text-sm font-medium ${
                    log.status === 'success' ? "text-green-600" : "text-red-600"
                  }`}>
                    {log.status === 'success' ? <CheckCircle className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                    {log.status === 'success' ? 'Success' : 'Failed'}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-400 text-xs font-mono">{new Date(log.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminSecurity;
