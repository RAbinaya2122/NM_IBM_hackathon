import React from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { Users, TrendingUp, Activity, Calendar } from 'lucide-react';

const DoctorAnalytics = () => {
  const { appointments } = useStore();

  // Mock Data for Analytics
  const patientTrends = [
    { name: 'Mon', patients: 12 },
    { name: 'Tue', patients: 19 },
    { name: 'Wed', patients: 15 },
    { name: 'Thu', patients: 22 },
    { name: 'Fri', patients: 18 },
    { name: 'Sat', patients: 10 },
    { name: 'Sun', patients: 5 },
  ];

  const diseaseData = [
    { name: 'Viral Fever', value: 35 },
    { name: 'Hypertension', value: 25 },
    { name: 'Diabetes', value: 20 },
    { name: 'Migraine', value: 10 },
    { name: 'Others', value: 10 },
  ];

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics & Reports</h1>
        <p className="text-gray-500 dark:text-gray-400">Data-driven insights for better practice</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 rounded-lg">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-gray-500 dark:text-gray-400 font-medium">Total Patients</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">1,245</p>
          <div className="flex items-center gap-1 text-green-600 text-sm mt-2 font-medium">
            <TrendingUp className="w-4 h-4" /> +12% this week
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-purple-50 dark:bg-purple-900/30 text-purple-600 rounded-lg">
              <Activity className="w-5 h-5" />
            </div>
            <span className="text-gray-500 dark:text-gray-400 font-medium">Avg. Daily Visits</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">18</p>
          <p className="text-sm text-gray-400 mt-2">Consistent flow</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-green-50 dark:bg-green-900/30 text-green-600 rounded-lg">
              <Calendar className="w-5 h-5" />
            </div>
            <span className="text-gray-500 dark:text-gray-400 font-medium">Appointments</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{appointments.length}</p>
          <div className="flex items-center gap-1 text-green-600 text-sm mt-2 font-medium">
            <TrendingUp className="w-4 h-4" /> +5% vs last month
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Patient Trends Chart */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Weekly Patient Volume</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={patientTrends}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF'}} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="patients" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Common Diseases AI Analysis */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Common Diagnoses (AI Analysis)</h3>
            <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-bold">AI BETA</span>
          </div>
          <div className="h-[300px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={diseaseData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {diseaseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorAnalytics;
