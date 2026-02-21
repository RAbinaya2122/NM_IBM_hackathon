import React from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  AreaChart,
  Area
} from 'recharts';
import { DollarSign, TrendingUp, CreditCard, Users, Download, Calendar, Stethoscope, Printer } from 'lucide-react';

const Financials = () => {
  const { doctors, payments, formatAmount } = useStore();

  // Calculate Real Stats
  const totalRevenue = payments.filter(p => p.status === 'paid').reduce((acc, curr) => acc + curr.amount, 0);
  const pendingRevenue = payments.filter(p => p.status === 'pending').reduce((acc, curr) => acc + curr.amount, 0);
  
  // Calculate Total Doctor Earnings
  const totalDoctorEarnings = doctors.reduce((acc, doc) => acc + (doc.earnings || 0), 0);
  
  // Mock Data for Charts (Simulating yearly trends)
  const revenueData = [
    { name: 'Jan', revenue: 4000, payouts: 2400 },
    { name: 'Feb', revenue: 3000, payouts: 1398 },
    { name: 'Mar', revenue: 2000, payouts: 9800 },
    { name: 'Apr', revenue: 2780, payouts: 3908 },
    { name: 'May', revenue: 1890, payouts: 4800 },
    { name: 'Jun', revenue: 2390, payouts: 3800 },
    { name: 'Jul', revenue: 3490, payouts: 4300 },
    { name: 'Aug', revenue: 4200, payouts: 2400 },
    { name: 'Sep', revenue: 5100, payouts: 3200 },
    { name: 'Oct', revenue: 4800, payouts: 3100 },
    { name: 'Nov', revenue: 5600, payouts: 4000 },
    { name: 'Dec', revenue: 6100, payouts: 4500 },
  ];

  // Doctor Performance Data
  const doctorPerformance = doctors.map(doc => ({
    name: doc.name.split(' ')[1], // Last name
    earnings: doc.earnings,
    patients: doc.patientsServed
  })).sort((a, b) => b.earnings - a.earnings).slice(0, 5);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 print:space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Financial Analytics</h1>
          <p className="text-gray-500 dark:text-gray-400">Comprehensive overview of hospital revenue and doctor payouts</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Calendar className="w-4 h-4" /> This Year
          </button>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 shadow-lg shadow-blue-200 dark:shadow-none transition-all"
          >
            <Printer className="w-4 h-4" /> Export PDF
          </button>
        </div>
      </div>

      {/* Print Header */}
      <div className="hidden print:block text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">MediCare Hospital</h1>
        <p className="text-gray-500">Financial Report - {new Date().toLocaleDateString()}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 print:grid-cols-2">
        {/* Total Hospital Revenue */}
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg shadow-green-200 dark:shadow-none print:shadow-none print:border print:border-gray-200 print:text-black print:bg-none">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm print:bg-gray-100">
              <DollarSign className="w-6 h-6 print:text-green-600" />
            </div>
            <span className="font-medium text-green-50 print:text-gray-600">Total Revenue</span>
          </div>
          <p className="text-3xl font-bold mb-1">{formatAmount(totalRevenue)}</p>
          <p className="text-sm text-green-100 print:text-gray-500 flex items-center gap-1">
            <TrendingUp className="w-4 h-4" /> +12.5% vs last month
          </p>
        </div>

        {/* Total Doctor Payouts */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm print:border-gray-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 rounded-lg">
              <Stethoscope className="w-6 h-6" />
            </div>
            <span className="font-medium text-gray-500 dark:text-gray-400">Doctor Payouts</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{formatAmount(totalDoctorEarnings)}</p>
          <p className="text-sm text-gray-400 mt-1">Total earnings distributed</p>
        </div>

        {/* Pending Revenue */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm print:border-gray-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-orange-50 dark:bg-orange-900/30 text-orange-600 rounded-lg">
              <CreditCard className="w-6 h-6" />
            </div>
            <span className="font-medium text-gray-500 dark:text-gray-400">Pending</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{formatAmount(pendingRevenue)}</p>
          <p className="text-sm text-gray-400 mt-1">Unpaid invoices</p>
        </div>

        {/* Growth Metric */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm print:border-gray-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-50 dark:bg-purple-900/30 text-purple-600 rounded-lg">
              <TrendingUp className="w-6 h-6" />
            </div>
            <span className="font-medium text-gray-500 dark:text-gray-400">Net Profit</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">24%</p>
          <p className="text-sm text-gray-400 mt-1">Margin Year over Year</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 print:block print:space-y-8">
        {/* Revenue vs Payouts Trend */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm print:break-inside-avoid print:border-gray-300">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Revenue vs Doctor Payouts</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPayouts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend />
                <Area type="monotone" dataKey="revenue" name="Hospital Revenue" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                <Area type="monotone" dataKey="payouts" name="Doctor Payouts" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorPayouts)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Doctors Bar Chart */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm print:break-inside-avoid print:border-gray-300">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Top Earning Doctors</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={doctorPerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E5E7EB" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#4B5563', fontWeight: 500}} width={80} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="earnings" name="Total Earnings" fill="#6366f1" radius={[0, 4, 4, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Financials;
