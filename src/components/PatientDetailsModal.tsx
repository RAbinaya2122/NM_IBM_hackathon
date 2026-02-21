import React from 'react';
import { X, User, Phone, Mail, Droplet, FileText, Calendar, Download, Eye } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import jsPDF from 'jspdf';

interface PatientDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  patientId: string;
}

const PatientDetailsModal: React.FC<PatientDetailsModalProps> = ({ isOpen, onClose, patientId }) => {
  const { users, medicalRecords, appointments } = useStore();
  const patient = users.find(u => u.id === patientId);
  
  if (!isOpen || !patient) return null;

  const patientRecords = medicalRecords.filter(r => r.patientId === patientId);
  const patientHistory = appointments.filter(a => a.patientId === patientId && a.status === 'completed');

  const handleDownload = (record: any) => {
    const doc = new jsPDF();
    doc.setFillColor(37, 99, 235);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text("MediCare Medical Record", 14, 25);
    
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(16);
    doc.text(record.title, 14, 60);
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`Type: ${record.type.toUpperCase()}`, 14, 70);
    doc.text(`Date: ${record.date}`, 14, 78);
    doc.text(`Patient: ${patient.name}`, 14, 86);
    
    doc.setDrawColor(200);
    doc.line(14, 95, 196, 95);
    
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text("Notes / Findings:", 14, 110);
    
    doc.setFontSize(12);
    doc.setTextColor(50);
    const splitNotes = doc.splitTextToSize(record.notes || "No additional notes.", 180);
    doc.text(splitNotes, 14, 120);
    
    doc.save(`${record.title.replace(/\s+/g, '_')}.pdf`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-gray-900 p-6 text-white flex justify-between items-start">
          <div className="flex items-center gap-4">
            <img src={patient.avatar} alt={patient.name} className="w-16 h-16 rounded-full border-2 border-white/20" />
            <div>
              <h2 className="text-xl font-bold">{patient.name}</h2>
              <p className="text-gray-400 text-sm">Patient ID: #{patient.id}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-700 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <Mail className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                <p className="font-medium text-gray-900 dark:text-white">{patient.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <Phone className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Phone</p>
                <p className="font-medium text-gray-900 dark:text-white">{patient.phone || 'N/A'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <Droplet className="w-5 h-5 text-red-500" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Blood Group</p>
                <p className="font-medium text-gray-900 dark:text-white">{patient.bloodGroup || 'Unknown'}</p>
              </div>
            </div>
          </div>

          {/* Medical History */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4" /> Medical Records
            </h3>
            {patientRecords.length === 0 ? (
              <p className="text-gray-500 text-sm italic">No records found.</p>
            ) : (
              <div className="space-y-3">
                {patientRecords.map(rec => (
                  <div key={rec.id} className="p-4 border border-gray-100 dark:border-gray-700 rounded-xl flex justify-between items-center bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-shadow">
                    <div>
                      <p className="font-bold text-gray-900 dark:text-white">{rec.title}</p>
                      <p className="text-xs text-gray-500 mt-1 capitalize">{rec.type} • {rec.date}</p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => alert(`Notes: ${rec.notes}`)}
                        className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                      >
                        <Eye className="w-3 h-3" /> View
                      </button>
                      <button 
                        onClick={() => handleDownload(rec)}
                        className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                      >
                        <Download className="w-3 h-3" /> Download
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Past Appointments */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4" /> Visit History
            </h3>
            {patientHistory.length === 0 ? (
              <p className="text-gray-500 text-sm italic">No past visits.</p>
            ) : (
              <div className="space-y-2">
                {patientHistory.map(apt => (
                  <div key={apt.id} className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex justify-between items-center">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{apt.notes || 'Consultation'}</p>
                      <p className="text-xs text-gray-500">{apt.date}</p>
                    </div>
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase">{apt.type}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDetailsModal;
