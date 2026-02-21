import React from 'react';
import { useStore } from '../context/StoreContext';
import { CreditCard, CheckCircle, Clock, DollarSign, Download, TrendingUp, AlertTriangle } from 'lucide-react';
import { cn } from '../lib/utils';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { motion } from 'framer-motion';

const Payments = () => {
  const { payments, makePayment, user, formatAmount } = useStore();

  // Filter payments for the current user
  const myPayments = payments.filter(p => p.patientId === user?.id);
  
  const totalPaid = myPayments.filter(p => p.status === 'paid').reduce((acc, curr) => acc + curr.amount, 0);
  const totalPending = myPayments.filter(p => p.status === 'pending').reduce((acc, curr) => acc + curr.amount, 0);

  // Mock Spending Data based on payments or static if empty
  const spendingData = [
    { month: 'Jan', amount: 0 },
    { month: 'Feb', amount: 1200 },
    { month: 'Mar', amount: 2000 },
    { month: 'Apr', amount: 1500 },
    { month: 'May', amount: 3000 },
    { month: 'Jun', amount: totalPaid > 0 ? totalPaid : 1800 },
  ];

  const handleDownloadInvoice = (payment: any) => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.setTextColor(37, 99, 235);
    doc.text("MediCare Hospital", 14, 20);
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text("123 Healthcare Ave, New York, NY 10001", 14, 26);
    doc.setFontSize(16);
    doc.setTextColor(0);
    doc.text("INVOICE", 140, 20);
    doc.setFontSize(10);
    doc.text(`Invoice #: ${payment.id.toUpperCase()}`, 140, 26);
    doc.text(`Date: ${new Date(payment.date).toLocaleDateString()}`, 140, 31);
    doc.text(`Status: ${payment.status.toUpperCase()}`, 140, 36);
    doc.text(`Bill To: ${user?.name}`, 14, 45);
    autoTable(doc, {
      startY: 60,
      head: [['Description', 'Date', 'Method', 'Amount']],
      body: [[payment.description, new Date(payment.date).toLocaleDateString(), payment.method ? payment.method.toUpperCase() : 'N/A', formatAmount(payment.amount)]],
      theme: 'striped',
      headStyles: { fillColor: [37, 99, 235] }
    });
    const finalY = (doc as any).lastAutoTable.finalY + 10;
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text(`Total Amount: ${formatAmount(payment.amount)}`, 140, finalY);
    doc.save(`Invoice_${payment.id}.pdf`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Payments & Billing</h1>
        <p className="text-gray-500 dark:text-gray-400">Manage your transactions and invoices</p>
      </div>

      {/* Spending Chart */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" /> Spending Analysis
          </h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">Last 6 Months</span>
        </div>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={spendingData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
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
                dataKey="amount" 
                stroke="#3B82F6" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorSpend)" 
                animationDuration={2000}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ delay: 0.3 }} className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white shadow-lg shadow-blue-200 dark:shadow-none">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white/20 rounded-xl">
              <CreditCard className="w-6 h-6" />
            </div>
            <span className="font-medium text-blue-100">Total Paid</span>
          </div>
          <p className="text-3xl font-bold">{formatAmount(totalPaid)}</p>
        </motion.div>

        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ delay: 0.4 }} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm relative overflow-hidden">
          {totalPending > 0 && <div className="absolute top-0 right-0 w-2 h-full bg-orange-500" />}
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-orange-50 dark:bg-orange-900/30 text-orange-600 rounded-xl">
              <Clock className="w-6 h-6" />
            </div>
            <span className="font-medium text-gray-500 dark:text-gray-400">Pending</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{formatAmount(totalPending)}</p>
        </motion.div>

        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ delay: 0.5 }} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-green-50 dark:bg-green-900/30 text-green-600 rounded-xl">
              <CheckCircle className="w-6 h-6" />
            </div>
            <span className="font-medium text-gray-500 dark:text-gray-400">Invoices</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{myPayments.length}</p>
        </motion.div>
      </div>

      {/* Pending Payments Section */}
      {totalPending > 0 && (
        <div className="bg-orange-50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-800 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-orange-800 dark:text-orange-200 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" /> Pending Payments
          </h2>
          <div className="space-y-3">
             {myPayments.filter(p => p.status === 'pending').map(payment => (
               <div key={payment.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl flex items-center justify-between shadow-sm">
                 <div>
                   <p className="font-bold text-gray-900 dark:text-white">{payment.description}</p>
                   <p className="text-sm text-gray-500">{new Date(payment.date).toLocaleDateString()}</p>
                 </div>
                 <div className="flex items-center gap-4">
                    <span className="font-bold text-gray-900 dark:text-white">{formatAmount(payment.amount)}</span>
                    <button 
                      onClick={() => makePayment(payment.id)}
                      className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Pay Now
                    </button>
                 </div>
               </div>
             ))}
          </div>
        </div>
      )}

      {/* Transactions List */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 dark:border-gray-700">
          <h2 className="font-bold text-gray-900 dark:text-white">Transaction History</h2>
        </div>
        <div className="divide-y divide-gray-100 dark:divide-gray-700">
          {myPayments.map(payment => (
            <div key={payment.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className={cn(
                  "p-3 rounded-xl",
                  payment.status === 'paid' ? "bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400" : "bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
                )}>
                  <DollarSign className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">{payment.description}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{new Date(payment.date).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="font-bold text-gray-900 dark:text-white text-lg">{formatAmount(payment.amount)}</p>
                  <span className={cn(
                    "text-xs font-bold uppercase",
                    payment.status === 'paid' ? "text-green-600 dark:text-green-400" : "text-orange-600 dark:text-orange-400"
                  )}>
                    {payment.status}
                  </span>
                </div>
                
                {payment.status === 'paid' && (
                  <button 
                    onClick={() => handleDownloadInvoice(payment)}
                    className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" 
                    title="Download Invoice"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          ))}
          {myPayments.length === 0 && (
            <div className="p-8 text-center text-gray-500 dark:text-gray-400">
              No payment history found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Payments;
