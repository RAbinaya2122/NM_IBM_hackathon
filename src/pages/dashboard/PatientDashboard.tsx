import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Plus, Home, ChevronLeft, ChevronRight, Download, FileText, Droplet, Edit, Pill, RefreshCw, Printer, MessageSquare, Send, X } from 'lucide-react';
import { format } from 'date-fns';
import { useNavigate } from 'react-router-dom';
import ProfileModal from '../../components/ProfileModal';
import { motion, AnimatePresence } from 'framer-motion';
import jsPDF from 'jspdf';

const PatientDashboard = () => {
  const { user, appointments, medicalRecords, addNotification, doctors } = useStore();
  const navigate = useNavigate();
  const upcomingApt = appointments.find(a => a.status === 'upcoming');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  // Chat State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [messageText, setMessageText] = useState('');

  // Filter for prescriptions
  const prescriptions = medicalRecords.filter(r => r.patientId === user?.id && r.type === 'prescription');

  const currentMonth = format(new Date(), 'MMMM yyyy');
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i - 2);
    return {
      date: d.getDate(),
      day: format(d, 'EEE'),
      isToday: i === 2,
      isSelected: i === 2
    };
  });

  const handleReorder = (medicineName: string) => {
    addNotification(`Re-order request sent for ${medicineName}. Pharmacy will contact you shortly.`, 'success');
  };

  const handlePrintPrescription = (record: any) => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.setTextColor(37, 99, 235);
    doc.text("MediCare Prescription", 14, 20);
    
    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text(`Patient: ${user?.name}`, 14, 35);
    doc.text(`Doctor: ${record.doctorName || 'Unknown'}`, 14, 42);
    doc.text(`Date: ${record.date}`, 14, 49);
    
    doc.line(14, 55, 196, 55);
    
    let yPos = 70;
    doc.setFontSize(14);
    doc.text("Medicines:", 14, yPos);
    yPos += 10;
    
    if (record.prescriptionDetails) {
        record.prescriptionDetails.forEach((med: any) => {
            doc.setFontSize(12);
            doc.setFont("helvetica", "bold");
            doc.text(`• ${med.medicineName}`, 14, yPos);
            doc.setFont("helvetica", "normal");
            doc.text(`  Dosage: ${med.dosage} | Duration: ${med.duration}`, 14, yPos + 6);
            doc.text(`  Instructions: ${med.instructions}`, 14, yPos + 12);
            yPos += 20;
        });
    } else {
        doc.text("See attached notes.", 14, yPos);
        yPos += 10;
        doc.text(record.notes || '', 14, yPos);
    }
    
    doc.save(`Prescription_${record.date}.pdf`);
  };

  const handleSendMessage = () => {
    if(!selectedDoctorId || !messageText) return;
    addNotification("Message sent to doctor successfully!", "success");
    setMessageText('');
    setIsChatOpen(false);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
         <motion.h1 variants={itemVariants} className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</motion.h1>
         <motion.button 
           variants={itemVariants}
           onClick={() => setIsProfileOpen(true)}
           className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
         >
           <Edit className="w-4 h-4" /> Edit Profile
         </motion.button>
      </div>

      {/* Top Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          variants={itemVariants}
          onClick={() => navigate('/doctors')}
          className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-6 text-white relative overflow-hidden shadow-lg group cursor-pointer transition-transform hover:scale-[1.02]"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Plus className="w-32 h-32" />
          </div>
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm mb-4">
              <Plus className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">Book Appointment</h3>
              <p className="text-blue-100">Find a doctor</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          onClick={() => navigate('/emergency')}
          className="bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm relative overflow-hidden group cursor-pointer transition-transform hover:scale-[1.02]"
        >
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div className="bg-red-50 dark:bg-red-900/30 w-10 h-10 rounded-full flex items-center justify-center mb-4 text-red-600">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1 text-gray-900 dark:text-white">Emergency</h3>
              <p className="text-gray-500 dark:text-gray-400">Request immediate help</p>
            </div>
          </div>
        </motion.div>

        {/* CHAT WIDGET */}
        <motion.div 
          variants={itemVariants}
          onClick={() => setIsChatOpen(true)}
          className="bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm relative overflow-hidden group cursor-pointer transition-transform hover:scale-[1.02]"
        >
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div className="bg-green-50 dark:bg-green-900/30 w-10 h-10 rounded-full flex items-center justify-center mb-4 text-green-600">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1 text-gray-900 dark:text-white">Messages</h3>
              <p className="text-gray-500 dark:text-gray-400">Chat with doctors</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-6">
          {/* Calendar Widget */}
          <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-gray-900 dark:text-white">{currentMonth}</h3>
              <div className="flex gap-2">
                <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"><ChevronLeft className="w-5 h-5 text-gray-400" /></button>
                <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"><ChevronRight className="w-5 h-5 text-gray-400" /></button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-2 text-center">
              {days.map((d, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <span className="text-xs text-gray-400 font-medium">{d.day}</span>
                  <button className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                    d.isSelected 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none' 
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}>
                    {d.date}
                  </button>
                  {d.isToday && <div className="w-1 h-1 bg-blue-600 rounded-full" />}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Upcoming Appointment */}
          <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900 dark:text-white">Upcoming</h3>
              {upcomingApt && <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-xs font-bold px-2 py-1 rounded-full">1</span>}
            </div>
            
            {upcomingApt ? (
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-4 border border-gray-100 dark:border-gray-700">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-2 h-2 mt-2 bg-green-500 rounded-full" />
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">{upcomingApt.doctorName}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{format(new Date(upcomingApt.date), 'dd.MM.yyyy')} at {upcomingApt.time}</p>
                  </div>
                </div>
                <div className="flex gap-3 mt-4">
                  <button onClick={() => navigate('/appointments')} className="flex-1 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">Details</button>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400 text-sm">No upcoming appointments</p>
            )}
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* ACTIVE PRESCRIPTIONS WIDGET */}
          <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Pill className="w-5 h-5 text-blue-600" /> Active Prescriptions
              </h3>
              <button onClick={() => navigate('/records')} className="text-blue-600 text-sm font-medium hover:underline">View All</button>
            </div>

            {prescriptions.length > 0 ? (
              <div className="space-y-4">
                {prescriptions.slice(0, 2).map((record) => (
                  <div key={record.id} className="border border-gray-100 dark:border-gray-700 rounded-2xl p-4 bg-gray-50 dark:bg-gray-900/30">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-white">{record.title}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Dr. {record.doctorName || 'Unknown'} • {record.date}</p>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handlePrintPrescription(record)}
                          className="p-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                          title="Print Prescription"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {record.prescriptionDetails ? (
                      <div className="space-y-3">
                        {record.prescriptionDetails.map((med: any, idx: number) => (
                          <div key={idx} className="flex items-center justify-between bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-100 dark:border-gray-700">
                            <div>
                              <p className="font-bold text-sm text-gray-900 dark:text-white">{med.medicineName}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">{med.dosage} • {med.duration}</p>
                            </div>
                            <button 
                              onClick={() => handleReorder(med.medicineName)}
                              className="flex items-center gap-1 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                            >
                              <RefreshCw className="w-3 h-3" /> Re-order
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500 italic">{record.notes}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400 text-sm">
                No active prescriptions found.
              </div>
            )}
          </motion.div>

          {/* Blood Research */}
          <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-gray-900 dark:text-white">Blood research</h3>
              <button className="text-gray-400 hover:text-gray-600">•••</button>
            </div>
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-red-50 dark:bg-red-900/20 rounded-2xl flex items-center justify-center text-red-500">
                <Droplet className="w-6 h-6 fill-current" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Blood type</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{user?.bloodGroup || 'Unknown'}</p>
              </div>
              <div className="ml-auto text-right">
                <p className="text-sm text-gray-500 dark:text-gray-400">Last check</p>
                <p className="font-medium text-gray-900 dark:text-white">10.02.2025</p>
              </div>
            </div>
            
            <div className="relative h-2 bg-gray-100 dark:bg-gray-700 rounded-full mb-2 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '66%' }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute top-0 left-0 h-full bg-blue-600 rounded-full" 
              />
            </div>
            <div className="flex justify-between text-xs text-gray-400 mb-6">
              <span>Underweight</span>
              <span className="text-blue-600 font-medium">Normal</span>
              <span>Overweight</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* BMI */}
            <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900 dark:text-white">BMI</h3>
                <button className="text-gray-400 hover:text-gray-600">•••</button>
              </div>
              <div className="flex items-center justify-center gap-8 mb-6">
                <div className="text-center p-4 border border-gray-100 dark:border-gray-700 rounded-2xl">
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">72</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">kg</p>
                </div>
                <div className="text-center p-4 border border-gray-100 dark:border-gray-700 rounded-2xl">
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">180</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">cm</p>
                </div>
              </div>
              <div className="relative h-2 bg-gray-100 dark:bg-gray-700 rounded-full mb-2">
                <div className="absolute top-0 left-[45%] h-full w-[10%] bg-blue-600 rounded-full" />
                <motion.div 
                  initial={{ left: '0%' }}
                  animate={{ left: '50%' }}
                  transition={{ type: 'spring', stiffness: 100, delay: 0.8 }}
                  className="absolute top-[-4px] w-4 h-4 bg-blue-600 border-2 border-white rounded-full shadow-md" 
                />
              </div>
              <div className="flex justify-between text-xs text-gray-400">
                <span>Under</span>
                <span className="text-blue-600 font-medium">Normal</span>
                <span>Over</span>
              </div>
            </motion.div>

            {/* Certificates */}
            <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900 dark:text-white">Documents</h3>
                <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs font-bold px-2 py-1 rounded-full">2</span>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white text-sm">Vaccination</p>
                      <p className="text-xs text-gray-400">PDF • 2.4 MB</p>
                    </div>
                  </div>
                  <button className="text-blue-600 text-sm font-medium hover:underline">View</button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white text-sm">Blood Test</p>
                      <p className="text-xs text-gray-400">PDF • 1.2 MB</p>
                    </div>
                  </div>
                  <button className="text-blue-600 text-sm font-medium hover:underline">View</button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />

      {/* Chat Modal */}
      <AnimatePresence>
        {isChatOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl flex flex-col h-[500px]"
            >
              <div className="bg-blue-600 p-4 text-white flex justify-between items-center">
                <h2 className="font-bold flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" /> Chat with Doctor
                </h2>
                <button onClick={() => setIsChatOpen(false)}><X className="w-5 h-5" /></button>
              </div>
              
              <div className="flex-1 p-4 overflow-y-auto bg-gray-50 dark:bg-gray-900/50">
                <div className="space-y-4">
                  <div className="bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Select a doctor to start a conversation. They will reply to your dashboard.
                    </p>
                  </div>
                  
                  {/* Mock Previous Messages */}
                  <div className="flex flex-col gap-2">
                    <div className="self-end bg-blue-600 text-white p-3 rounded-2xl rounded-tr-none max-w-[80%] text-sm">
                      Hello Dr. Wilson, can I reschedule my appointment?
                    </div>
                    <div className="self-start bg-white dark:bg-gray-700 p-3 rounded-2xl rounded-tl-none max-w-[80%] text-sm shadow-sm border border-gray-200 dark:border-gray-600 text-gray-800 dark:text-gray-200">
                      Yes, please use the reschedule button in your dashboard. - Dr. Wilson
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 space-y-3">
                <select 
                  value={selectedDoctorId}
                  onChange={(e) => setSelectedDoctorId(e.target.value)}
                  className="w-full p-2 rounded-lg border border-gray-200 dark:border-gray-600 text-sm bg-gray-50 dark:bg-gray-700 dark:text-white focus:outline-none"
                >
                  <option value="">Select Doctor...</option>
                  {doctors.filter(d => d.status === 'approved').map(d => (
                    <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>
                  ))}
                </select>
                
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 p-2 rounded-lg border border-gray-200 dark:border-gray-600 text-sm bg-gray-50 dark:bg-gray-700 dark:text-white focus:outline-none"
                  />
                  <button 
                    onClick={handleSendMessage}
                    disabled={!selectedDoctorId || !messageText}
                    className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default PatientDashboard;
