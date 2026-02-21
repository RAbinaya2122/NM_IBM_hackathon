import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  Plus, Trash2, Save, Printer, FileText, 
  Search, User, Calendar, Pill, Clock, 
  CheckCircle, AlertCircle 
} from 'lucide-react';
import jsPDF from 'jspdf';
import { cn } from '../../lib/utils';

const DoctorPrescriptions = () => {
  const { user, users, medicalRecords, uploadRecord, appointments } = useStore();
  
  // Get list of patients who have appointments with this doctor (or all patients for demo)
  // In a real app, you might only show patients associated with the doctor
  const myPatientIds = new Set(appointments.filter(a => a.doctorId === user?.id).map(a => a.patientId));
  const myPatients = users.filter(u => u.role === 'patient'); // For demo, show all patients to make it easier

  // Form State
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [medicines, setMedicines] = useState([
    { medicineName: '', dosage: '', duration: '', instructions: '' }
  ]);
  const [notes, setNotes] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  // Filter History
  const myPrescriptions = medicalRecords.filter(
    r => r.doctorId === user?.id && r.type === 'prescription'
  );

  const handleAddMedicine = () => {
    setMedicines([...medicines, { medicineName: '', dosage: '', duration: '', instructions: '' }]);
  };

  const handleRemoveMedicine = (index: number) => {
    const newMeds = [...medicines];
    newMeds.splice(index, 1);
    setMedicines(newMeds);
  };

  const handleMedicineChange = (index: number, field: string, value: string) => {
    const newMeds = [...medicines];
    (newMeds[index] as any)[field] = value;
    setMedicines(newMeds);
  };

  const handleSave = () => {
    if (!selectedPatientId) {
      alert('Please select a patient');
      return;
    }
    if (medicines.some(m => !m.medicineName)) {
      alert('Please fill in medicine names');
      return;
    }

    const patient = users.find(u => u.id === selectedPatientId);

    const newPrescription = {
      title: `Prescription for ${patient?.name}`,
      type: 'prescription',
      date: new Date().toISOString().split('T')[0],
      doctorId: user?.id,
      doctorName: user?.name,
      patientId: selectedPatientId,
      notes: notes,
      prescriptionDetails: medicines
    };

    uploadRecord(newPrescription);
    setIsSaved(true);
    
    // Reset after 2 seconds
    setTimeout(() => {
      setIsSaved(false);
      setMedicines([{ medicineName: '', dosage: '', duration: '', instructions: '' }]);
      setNotes('');
      setSelectedPatientId('');
    }, 2000);
  };

  const handlePrint = (record: any) => {
    const doc = new jsPDF();
    const patientName = users.find(u => u.id === record.patientId)?.name || 'Patient';

    // Header
    doc.setFillColor(37, 99, 235);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text("MediCare Prescription", 14, 25);
    
    // Info
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    doc.text(`Doctor: ${record.doctorName}`, 14, 50);
    doc.text(`Patient: ${patientName}`, 14, 58);
    doc.text(`Date: ${record.date}`, 14, 66);
    
    doc.line(14, 75, 196, 75);
    
    // Medicines
    let y = 90;
    doc.setFontSize(14);
    doc.text("Rx", 14, y);
    y += 10;

    if (record.prescriptionDetails) {
      record.prescriptionDetails.forEach((med: any, i: number) => {
        doc.setFontSize(12);
        doc.setFont("helvetica", "bold");
        doc.text(`${i + 1}. ${med.medicineName} (${med.dosage})`, 14, y);
        doc.setFont("helvetica", "normal");
        doc.text(`   Duration: ${med.duration}`, 14, y + 6);
        doc.text(`   Note: ${med.instructions}`, 14, y + 12);
        y += 20;
      });
    }

    // Notes
    if (record.notes) {
      y += 10;
      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.text("Doctor's Notes:", 14, y);
      doc.setFont("helvetica", "normal");
      doc.text(record.notes, 14, y + 8);
    }

    // Footer
    doc.setFontSize(10);
    doc.setTextColor(150);
    doc.text("Digitally signed by MediCare Hospital System", 14, 280);

    doc.save(`Prescription_${patientName}_${record.date}.pdf`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Prescription Management</h1>
        <p className="text-gray-500 dark:text-gray-400">Create and manage digital prescriptions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* CREATE PRESCRIPTION FORM */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
            <div className="bg-blue-600 p-4 text-white flex justify-between items-center">
              <h2 className="font-bold flex items-center gap-2">
                <FileText className="w-5 h-5" /> New Prescription
              </h2>
              <span className="text-xs bg-white/20 px-2 py-1 rounded">{new Date().toLocaleDateString()}</span>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Patient Selector */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Select Patient</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select 
                    value={selectedPatientId}
                    onChange={(e) => setSelectedPatientId(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
                  >
                    <option value="">-- Choose Patient --</option>
                    {myPatients.map(p => (
                      <option key={p.id} value={p.id}>{p.name} ({p.email})</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Medicines List */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Medicines</label>
                  <button 
                    onClick={handleAddMedicine}
                    className="text-xs flex items-center gap-1 text-blue-600 font-bold hover:text-blue-700"
                  >
                    <Plus className="w-3 h-3" /> Add Drug
                  </button>
                </div>

                {medicines.map((med, index) => (
                  <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl border border-gray-200 dark:border-gray-600 relative group">
                    <button 
                      onClick={() => handleRemoveMedicine(index)}
                      className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div>
                        <label className="text-xs text-gray-500 mb-1 block">Medicine Name</label>
                        <div className="relative">
                          <Pill className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                          <input 
                            type="text" 
                            placeholder="e.g. Paracetamol"
                            value={med.medicineName}
                            onChange={(e) => handleMedicineChange(index, 'medicineName', e.target.value)}
                            className="w-full pl-7 pr-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 text-sm focus:ring-1 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs text-gray-500 mb-1 block">Dosage</label>
                        <input 
                          type="text" 
                          placeholder="e.g. 500mg"
                          value={med.dosage}
                          onChange={(e) => handleMedicineChange(index, 'dosage', e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 text-sm focus:ring-1 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-gray-500 mb-1 block">Duration</label>
                        <div className="relative">
                          <Clock className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                          <input 
                            type="text" 
                            placeholder="e.g. 5 Days"
                            value={med.duration}
                            onChange={(e) => handleMedicineChange(index, 'duration', e.target.value)}
                            className="w-full pl-7 pr-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 text-sm focus:ring-1 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs text-gray-500 mb-1 block">Instructions</label>
                        <input 
                          type="text" 
                          placeholder="e.g. After food"
                          value={med.instructions}
                          onChange={(e) => handleMedicineChange(index, 'instructions', e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 text-sm focus:ring-1 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Additional Notes</label>
                <textarea 
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Dietary advice, follow-up instructions..."
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <button 
                  onClick={handleSave}
                  className={cn(
                    "flex-1 py-3 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all shadow-lg",
                    isSaved ? "bg-green-500 hover:bg-green-600" : "bg-blue-600 hover:bg-blue-700 shadow-blue-200 dark:shadow-none"
                  )}
                >
                  {isSaved ? (
                    <>
                      <CheckCircle className="w-5 h-5" /> Saved & Sent to Patient
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" /> Save Prescription
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* HISTORY SIDEBAR */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-6 h-full max-h-[800px] flex flex-col">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-gray-400" /> History
            </h3>
            
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search history..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-sm focus:outline-none"
              />
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
              {myPrescriptions.length === 0 ? (
                <div className="text-center py-8 text-gray-500 text-sm">
                  No prescriptions issued yet.
                </div>
              ) : (
                myPrescriptions.map((rec) => {
                  const pName = users.find(u => u.id === rec.patientId)?.name || 'Unknown';
                  return (
                    <div key={rec.id} className="p-3 rounded-xl border border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group">
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-bold text-gray-900 dark:text-white text-sm">{pName}</span>
                        <span className="text-[10px] text-gray-400">{rec.date}</span>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1 mb-2">
                        {rec.prescriptionDetails?.map(m => m.medicineName).join(', ')}
                      </p>
                      <button 
                        onClick={() => handlePrint(rec)}
                        className="w-full py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-lg flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Printer className="w-3 h-3" /> Print / Download
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorPrescriptions;
