import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { FileText, Upload, Download, Eye, X, Activity, Calendar, User, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';
import jsPDF from 'jspdf';
import { motion, AnimatePresence } from 'framer-motion';

const MedicalRecords = () => {
  const { medicalRecords, uploadRecord, user, generateDemoRecords } = useStore();
  const [filter, setFilter] = useState('all');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [viewRecord, setViewRecord] = useState<any>(null);
  const [newRecord, setNewRecord] = useState({ title: '', type: 'prescription', notes: '' });

  // Filter records for current user
  const myRecords = medicalRecords.filter(r => r.patientId === user?.id);
  const filteredRecords = myRecords.filter(r => filter === 'all' || r.type === filter);

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    uploadRecord({
      ...newRecord,
      date: new Date().toISOString().split('T')[0],
      type: newRecord.type as any
    });
    setIsUploadOpen(false);
    setNewRecord({ title: '', type: 'prescription', notes: '' });
  };

  const handleDownload = (record: any) => {
    const doc = new jsPDF();
    
    // Header
    doc.setFillColor(37, 99, 235); // Blue
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text("MediCare Medical Record", 14, 25);
    
    // Content
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(16);
    doc.text(record.title, 14, 60);
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`Type: ${record.type.toUpperCase()}`, 14, 70);
    doc.text(`Date: ${record.date}`, 14, 78);
    doc.text(`Patient: ${user?.name}`, 14, 86);
    
    doc.setDrawColor(200);
    doc.line(14, 95, 196, 95);
    
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text("Notes / Findings:", 14, 110);
    
    doc.setFontSize(12);
    doc.setTextColor(50);
    const splitNotes = doc.splitTextToSize(record.notes || "No additional notes.", 180);
    doc.text(splitNotes, 14, 120);
    
    // Footer
    doc.setFontSize(10);
    doc.setTextColor(150);
    doc.text("This is a digitally generated record from MediCare Hospital System.", 14, 280);
    
    doc.save(`${record.title.replace(/\s+/g, '_')}.pdf`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Medical Records</h1>
          <p className="text-gray-500 dark:text-gray-400">Securely store and access your health history</p>
        </div>
        <button 
          onClick={() => setIsUploadOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 dark:shadow-none"
        >
          <Upload className="w-4 h-4" />
          Upload Record
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['all', 'prescription', 'lab_report', 'scan', 'vaccination'].map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium capitalize whitespace-nowrap transition-all",
              filter === type 
                ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-md" 
                : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
            )}
          >
            {type.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Records Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecords.length === 0 ? (
           <div className="col-span-full flex flex-col items-center justify-center py-16 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700">
             <FileText className="w-16 h-16 text-gray-300 mb-4" />
             <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">No Records Found</h3>
             <p className="text-gray-500 dark:text-gray-400 mb-6 text-center max-w-sm">
               You haven't uploaded any medical records yet. Upload one now or generate sample data to see how it looks.
             </p>
             <button 
               onClick={generateDemoRecords}
               className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors shadow-sm text-blue-600 dark:text-blue-400"
             >
               <Sparkles className="w-4 h-4" />
               Load Sample Data (Demo)
             </button>
           </div>
        ) : (
          filteredRecords.map((record, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              key={record.id} 
              className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center shadow-inner",
                  record.type === 'prescription' ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400" :
                  record.type === 'lab_report' ? "bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400" :
                  record.type === 'scan' ? "bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400" : "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400"
                )}>
                  <FileText className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                  {record.date}
                </span>
              </div>
              
              <h3 className="font-bold text-gray-900 dark:text-white mb-1 text-lg group-hover:text-blue-600 transition-colors">{record.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">{record.notes}</p>
              
              <div className="flex gap-2 mt-auto pt-4 border-t border-gray-50 dark:border-gray-700">
                <button 
                  onClick={() => setViewRecord(record)}
                  className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <Eye className="w-4 h-4" /> View
                </button>
                <button 
                  onClick={() => handleDownload(record)}
                  className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                >
                  <Download className="w-4 h-4" /> PDF
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* View Modal */}
      <AnimatePresence>
        {viewRecord && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl"
            >
              <div className="bg-blue-600 p-6 text-white flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold">{viewRecord.title}</h2>
                  <p className="text-blue-100 text-sm capitalize flex items-center gap-2 mt-1">
                    <Activity className="w-4 h-4" /> {viewRecord.type.replace('_', ' ')}
                  </p>
                </div>
                <button onClick={() => setViewRecord(null)} className="hover:bg-blue-700 p-1 rounded-full transition-colors"><X className="w-5 h-5" /></button>
              </div>
              
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-xl">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex items-center gap-1"><Calendar className="w-3 h-3" /> Date</p>
                    <p className="font-medium text-gray-900 dark:text-white">{viewRecord.date}</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-xl">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex items-center gap-1"><User className="w-3 h-3" /> Patient</p>
                    <p className="font-medium text-gray-900 dark:text-white">{user?.name}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">Notes & Observations</h3>
                  <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    {viewRecord.notes || "No detailed notes available for this record."}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button 
                    onClick={() => handleDownload(viewRecord)}
                    className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" /> Download Official Report
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Upload Modal */}
      {isUploadOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md p-6 animate-in fade-in zoom-in duration-200 shadow-2xl">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Upload Document</h2>
            <form onSubmit={handleUpload} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Document Title</label>
                <input 
                  required
                  type="text" 
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  value={newRecord.title}
                  onChange={e => setNewRecord({...newRecord, title: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Type</label>
                <select 
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  value={newRecord.type}
                  onChange={e => setNewRecord({...newRecord, type: e.target.value})}
                >
                  <option value="prescription">Prescription</option>
                  <option value="lab_report">Lab Report</option>
                  <option value="scan">Scan/X-Ray</option>
                  <option value="vaccination">Vaccination</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Notes</label>
                <textarea 
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  rows={3}
                  value={newRecord.notes}
                  onChange={e => setNewRecord({...newRecord, notes: e.target.value})}
                />
              </div>
              
              <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-8 text-center hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500 dark:text-gray-400">Click to select file</p>
              </div>

              <div className="flex gap-3 mt-6">
                <button 
                  type="button"
                  onClick={() => setIsUploadOpen(false)}
                  className="flex-1 py-2 text-gray-600 dark:text-gray-300 font-medium hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-2 bg-blue-600 text-white font-medium hover:bg-blue-700 rounded-lg shadow-lg shadow-blue-100 dark:shadow-none"
                >
                  Upload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicalRecords;
