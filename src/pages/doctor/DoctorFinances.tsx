import React from 'react';
import { useStore } from '../../context/StoreContext';
import { DollarSign, TrendingUp, Download, Printer } from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const DoctorFinances = () => {
  const { user, formatAmount } = useStore();
  
  // Mock earnings data for the chart
  const earningsData = [
    { month: 'Jan', revenue: 12500, expenses: 2000 },
    { month: 'Feb', revenue: 15000, expenses: 2500 },
    { month: 'Mar', revenue: 18200, expenses: 3000 },
    { month: 'Apr', revenue: 14800, expenses: 2800 },
    { month: 'May', revenue: 21000, expenses: 3500 },
    { month: 'Jun', revenue: 19500, expenses: 3200 },
    { month: 'Jul', revenue: 24000, expenses: 4000 },
  ];

  const handleDownloadReport = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.setTextColor(37, 99, 235);
    doc.text("Financial Report", 14, 20);
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Doctor: Dr. ${user?.name}`, 14, 30);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 14, 35);
    
    // Table
    autoTable(doc, {
      startY: 45,
      head: [['Month', 'Revenue', 'Expenses', 'Net Profit']],
      body: earningsData.map(row => [
        row.month, 
        formatAmount(row.revenue), 
        formatAmount(row.expenses), 
        formatAmount(row.revenue - row.expenses)
      ]),
      theme: 'striped',
      headStyles: { fillColor: [37, 99, 235] }
    });
    
    // Total
    const totalRev = earningsData.reduce((acc, curr) => acc + curr.revenue, 0);
    const finalY = (doc as any).lastAutoTable.finalY + 10;
    
    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text(`Total Revenue YTD: ${formatAmount(totalRev)}`, 14, finalY);
    
    doc.save('Doctor_Financial_Report.pdf');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Financial Overview</h1>
          <p className="text-gray-500 dark:text-gray-400">Track your earnings and payouts</p>
        </div>
        <button 
          onClick={handleDownloadReport}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 shadow-lg shadow-blue-200 dark:shadow-none transition-all"
        >
          <Download className="w-4 h-4" />
          Download Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-green-50 dark:bg-green-900/30 text-green-600 rounded-lg">
              <DollarSign className="w-5 h-5" />
            </div>
            <span className="text-gray-500 dark:text-gray-400 font-medium">Total Earnings</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{formatAmount(145200)}</p>
          <div className="flex items-center gap-1 text-green-600 text-sm mt-2 font-medium">
            <TrendingUp className="w-4 h-4" />
            +12.5% from last month
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 rounded-lg">
              <DollarSign className="w-5 h-5" />
            </div>
            <span className="text-gray-500 dark:text-gray-400 font-medium">This Month</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{formatAmount(19500)}</p>
          <div className="flex items-center gap-1 text-green-600 text-sm mt-2 font-medium">
            <TrendingUp className="w-4 h-4" />
            +5.2% from last month
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-orange-50 dark:bg-orange-900/30 text-orange-600 rounded-lg">
              <DollarSign className="w-5 h-5" />
            </div>
            <span className="text-gray-500 dark:text-gray-400 font-medium">Pending Payout</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{formatAmount(4250)}</p>
          <p className="text-gray-400 text-sm mt-2">Next payout: 15th July</p>
        </div>
      </div>

      {/* Animated Line Chart */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Revenue Analytics</h2>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={earningsData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF'}} />
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#3B82F6" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorRevenue)" 
                animationDuration={2000}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DoctorFinances;
