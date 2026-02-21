import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Doctor, Appointment, Notification, MedicalRecord, Payment, EmergencyAlert, AuditLog, LoginLog, SystemSettings, ChatMessage } from '../types';
import { MOCK_DOCTORS, MOCK_APPOINTMENTS, MOCK_RECORDS, MOCK_PAYMENTS, MOCK_ALERTS } from '../data/mockData';
import { generateId } from '../lib/utils';

interface StoreContextType {
  user: User | null;
  users: User[];
  doctors: Doctor[];
  appointments: Appointment[];
  notifications: Notification[];
  medicalRecords: MedicalRecord[];
  payments: Payment[];
  emergencyAlerts: EmergencyAlert[];
  chatMessages: ChatMessage[];
  theme: 'light' | 'dark';
  currency: 'INR' | 'USD' | 'CRYPTO';
  
  // Admin Data
  auditLogs: AuditLog[];
  loginLogs: LoginLog[];
  systemSettings: SystemSettings;

  // Auth Methods
  login: (email: string, password?: string, role?: string) => { success: boolean; message?: string };
  signup: (userData: any) => { success: boolean; message?: string };
  logout: () => void;
  approveDoctor: (userId: string) => void;
  rejectDoctor: (userId: string) => void;

  // User Management (Admin)
  updateUser: (id: string, data: Partial<User>) => void;
  deleteUser: (id: string) => void;
  addPatient: (data: any) => void;

  // Admin Actions
  updateSystemSettings: (settings: Partial<SystemSettings>) => void;
  processRefund: (paymentId: string) => void;

  // Actions
  toggleTheme: () => void;
  setCurrency: (currency: 'INR' | 'USD' | 'CRYPTO') => void;
  formatAmount: (amountInINR: number) => string;
  updateDoctorAvailability: (doctorId: string, slots: string[]) => void;
  bookAppointment: (appointment: any) => { success: boolean; message?: string };
  cancelAppointment: (id: string) => void;
  completeAppointment: (id: string) => void;
  rescheduleAppointment: (id: string, date: string, time: string) => void;
  addNotification: (message: string, type: Notification['type']) => void;
  removeNotification: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  triggerEmergency: (locationData?: { lat: number; lng: number; address?: string }) => string;
  updateEmergencyAlert: (id: string, data: Partial<EmergencyAlert>) => void;
  resolveEmergency: (id: string) => void;
  uploadRecord: (record: any) => void;
  generateDemoRecords: () => void;
  makePayment: (id: string) => void;
  sendChatMessage: (receiverId: string, text: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // --- THEME ---
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('medicare_theme') as 'light' | 'dark' || 'light';
    }
    return 'light';
  });

  // --- CURRENCY ---
  const [currency, setCurrencyState] = useState<'INR' | 'USD' | 'CRYPTO'>('INR');

  const setCurrency = (c: 'INR' | 'USD' | 'CRYPTO') => {
    setCurrencyState(c);
  };

  const formatAmount = (amountInINR: number) => {
    if (currency === 'INR') return `₹${amountInINR.toLocaleString()}`;
    if (currency === 'USD') return `$${(amountInINR / 83).toFixed(2)}`;
    if (currency === 'CRYPTO') return `${(amountInINR / 3500000).toFixed(6)} BTC`;
    return `${amountInINR}`;
  };

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('medicare_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // --- LOCAL STORAGE INITIALIZATION ---
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('medicare_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('medicare_users');
    if (!saved) {
      const initialUsers = MOCK_DOCTORS.map(d => ({
        ...d,
        password: 'password123',
        status: 'approved'
      }));
      initialUsers.push({
        id: 'p1',
        name: 'John Doe',
        email: 'john@example.com',
        role: 'patient',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300&h=300',
        bloodGroup: 'O+',
        phone: '+1 (555) 000-1234',
        status: 'approved'
      } as any);
      return initialUsers as any;
    }
    return JSON.parse(saved);
  });

  const [doctors, setDoctors] = useState<Doctor[]>(() => {
    const saved = localStorage.getItem('medicare_doctors');
    return saved ? JSON.parse(saved) : MOCK_DOCTORS;
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('medicare_appointments');
    return saved ? JSON.parse(saved) : MOCK_APPOINTMENTS;
  });

  const [emergencyAlerts, setEmergencyAlerts] = useState<EmergencyAlert[]>(() => {
    const saved = localStorage.getItem('medicare_emergency_alerts');
    return saved ? JSON.parse(saved) : MOCK_ALERTS;
  });

  const [notifications, setNotifications] = useState<Notification[]>([]);
  
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>(() => {
    const saved = localStorage.getItem('medicare_medical_records');
    return saved ? JSON.parse(saved) : MOCK_RECORDS;
  });

  const [payments, setPayments] = useState<Payment[]>(MOCK_PAYMENTS);

  // --- CHAT MESSAGES ---
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('medicare_chat_messages');
    return saved ? JSON.parse(saved) : [
      { id: 'm1', senderId: 'p1', receiverId: 'd1', text: 'Hello Doctor, I have a question about my prescription.', timestamp: new Date(Date.now() - 86400000).toISOString(), read: false },
      { id: 'm2', senderId: 'd1', receiverId: 'p1', text: 'Hi John, sure. What is it?', timestamp: new Date(Date.now() - 86300000).toISOString(), read: true }
    ];
  });

  // --- ADMIN DATA ---
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([
    { id: '1', action: 'System Backup', performedBy: 'System', role: 'admin', details: 'Automated daily backup completed', timestamp: new Date(Date.now() - 3600000).toISOString() },
    { id: '2', action: 'Doctor Approved', performedBy: 'Admin', role: 'admin', details: 'Approved Dr. Sarah Wilson', timestamp: new Date(Date.now() - 86400000).toISOString() },
    { id: '3', action: 'Record Upload', performedBy: 'Dr. James Chen', role: 'doctor', details: 'Uploaded Lab Report for John Doe', timestamp: new Date(Date.now() - 172800000).toISOString() },
  ]);

  const [loginLogs, setLoginLogs] = useState<LoginLog[]>([
    { id: '1', user: 'admin@medicare.com', role: 'admin', status: 'success', ip: '192.168.1.1', timestamp: new Date().toISOString() },
    { id: '2', user: 'sarah@hospital.com', role: 'doctor', status: 'success', ip: '192.168.1.45', timestamp: new Date(Date.now() - 1800000).toISOString() },
    { id: '3', user: 'unknown@hacker.com', role: 'unknown', status: 'failed', ip: '45.33.22.11', timestamp: new Date(Date.now() - 7200000).toISOString() },
  ]);

  const [systemSettings, setSystemSettings] = useState<SystemSettings>({
    consultationFee: 1500,
    commissionRate: 15,
    taxRate: 18,
    allowRefunds: true
  });

  // --- PERSISTENCE EFFECTS ---
  useEffect(() => {
    if (user) localStorage.setItem('medicare_current_user', JSON.stringify(user));
    else localStorage.removeItem('medicare_current_user');
  }, [user]);

  useEffect(() => { localStorage.setItem('medicare_users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('medicare_doctors', JSON.stringify(doctors)); }, [doctors]);
  useEffect(() => { localStorage.setItem('medicare_appointments', JSON.stringify(appointments)); }, [appointments]);
  useEffect(() => { localStorage.setItem('medicare_emergency_alerts', JSON.stringify(emergencyAlerts)); }, [emergencyAlerts]);
  useEffect(() => { localStorage.setItem('medicare_medical_records', JSON.stringify(medicalRecords)); }, [medicalRecords]);
  useEffect(() => { localStorage.setItem('medicare_chat_messages', JSON.stringify(chatMessages)); }, [chatMessages]);

  // --- AUTH METHODS ---
  const signup = (userData: any) => {
    if (users.some(u => u.email === userData.email)) {
      return { success: false, message: 'Email already registered' };
    }
    const newUser = {
      ...userData,
      id: generateId(),
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.name}`,
      status: userData.role === 'patient' ? 'approved' : 'pending',
      createdAt: new Date().toISOString()
    };
    setUsers(prev => [...prev, newUser]);
    if (userData.role === 'doctor') {
      const newDoctor: Doctor = {
        ...newUser,
        specialty: 'General Physician',
        experience: 0,
        rating: 5.0,
        availability: ['09:00', '10:00', '11:00', '14:00', '15:00'],
        bio: 'New doctor',
        location: 'Main Building',
        patientsServed: 0,
        earnings: 0,
        status: 'pending'
      };
      setDoctors(prev => [...prev, newDoctor]);
    }
    
    // Log Signup
    setAuditLogs(prev => [{ id: generateId(), action: 'User Signup', performedBy: userData.name, role: userData.role, details: 'New account created', timestamp: new Date().toISOString() }, ...prev]);
    
    return { success: true };
  };

  const login = (email: string, password?: string, role?: string) => {
    // Log Attempt
    const logEntry: LoginLog = {
      id: generateId(),
      user: email,
      role: role || 'unknown',
      status: 'failed',
      ip: '127.0.0.1', // Simulated IP
      timestamp: new Date().toISOString()
    };

    if (role === 'admin') {
      if (email === 'admin' && password === 'Admin@123') {
        const adminUser: User = {
          id: 'admin-1',
          name: 'System Admin',
          email: 'admin@medicare.com',
          role: 'admin',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
          status: 'approved'
        };
        setUser(adminUser);
        setLoginLogs(prev => [{ ...logEntry, status: 'success', user: 'System Admin' }, ...prev]);
        return { success: true };
      }
      setLoginLogs(prev => [logEntry, ...prev]);
      return { success: false, message: 'Invalid Admin Credentials' };
    }
    const foundUser = users.find(u => u.email === email && (u as any).password === password);
    if (!foundUser) {
      setLoginLogs(prev => [logEntry, ...prev]);
      return { success: false, message: 'Invalid email or password' };
    }
    if (foundUser.role !== role) {
      setLoginLogs(prev => [logEntry, ...prev]);
      return { success: false, message: `Please login as ${foundUser.role}` };
    }
    if (role === 'doctor' && (foundUser as any).status === 'pending') return { success: false, message: 'Account pending approval from Admin' };
    if (role === 'doctor' && (foundUser as any).status === 'rejected') return { success: false, message: 'Account application was rejected' };
    
    setUser(foundUser);
    setLoginLogs(prev => [{ ...logEntry, status: 'success', user: foundUser.name }, ...prev]);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    window.location.href = '/';
  };

  const approveDoctor = (userId: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: 'approved' } : u));
    setDoctors(prev => prev.map(d => d.id === userId ? { ...d, status: 'approved' } : d));
    addNotification('Doctor approved successfully', 'success');
    setAuditLogs(prev => [{ id: generateId(), action: 'Approve Doctor', performedBy: 'Admin', role: 'admin', details: `Approved doctor ID: ${userId}`, timestamp: new Date().toISOString() }, ...prev]);
  };

  const rejectDoctor = (userId: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: 'rejected' } : u));
    setDoctors(prev => prev.map(d => d.id === userId ? { ...d, status: 'rejected' } : d));
    addNotification('Doctor rejected', 'warning');
  };
  
  const updateUser = (id: string, data: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...data } : u));
    setDoctors(prev => prev.map(d => d.id === id ? { ...d, ...data } : d));
    if (user && user.id === id) {
      setUser(prev => prev ? { ...prev, ...data } : null);
    }
    addNotification('Profile updated successfully', 'success');
    setAuditLogs(prev => [{ id: generateId(), action: 'Update Profile', performedBy: user?.name || 'Unknown', role: user?.role || 'unknown', details: `Updated profile for ${id}`, timestamp: new Date().toISOString() }, ...prev]);
  };

  const deleteUser = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    setDoctors(prev => prev.filter(d => d.id !== id));
    addNotification('User deleted successfully', 'info');
    setAuditLogs(prev => [{ id: generateId(), action: 'Delete User', performedBy: 'Admin', role: 'admin', details: `Deleted user ID: ${id}`, timestamp: new Date().toISOString() }, ...prev]);
  };

  const addPatient = (data: any) => {
    const newUser = {
      ...data,
      id: generateId(),
      role: 'patient',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.name}`,
      status: 'approved',
      createdAt: new Date().toISOString()
    };
    setUsers(prev => [...prev, newUser]);
    addNotification('Patient added successfully', 'success');
  };

  // --- ACTIONS ---
  const addNotification = (message: string, type: Notification['type'] = 'info') => {
    setNotifications(prev => {
      const isDuplicate = prev.some(n => n.message === message && (new Date().getTime() - new Date(n.timestamp).getTime() < 2000));
      if (isDuplicate) return prev;

      const id = generateId();
      const newNotif: Notification = {
        id,
        userId: user?.id || 'guest',
        message,
        type,
        read: false,
        timestamp: new Date().toISOString()
      };
      
      setTimeout(() => {
        setNotifications(current => current.filter(n => n.id !== id));
      }, 5000);

      return [newNotif, ...prev];
    });
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const updateDoctorAvailability = (doctorId: string, slots: string[]) => {
    setDoctors(prev => prev.map(d => d.id === doctorId ? { ...d, availability: slots } : d));
    addNotification('Availability updated successfully', 'success');
  };

  const bookAppointment = (data: any) => {
    if (!user) return { success: false, message: 'Please login to book' };

    const doctor = doctors.find(d => d.id === data.doctorId);
    if (!doctor) return { success: false, message: 'Doctor not found' };

    const isTaken = appointments.some(a => 
      a.doctorId === data.doctorId && 
      a.date === data.date && 
      a.time === data.time && 
      a.status !== 'cancelled'
    );

    if (isTaken) {
      return { success: false, message: 'This time slot is already booked.' };
    }

    const newAppointment: Appointment = {
      ...data,
      id: generateId(),
      patientId: user.id,
      patientName: user.name,
      status: 'upcoming',
      tokenNumber: `T-${Math.floor(Math.random() * 1000)}`,
      paymentStatus: data.paymentStatus || 'pending',
      amount: data.amount || systemSettings.consultationFee,
      isRescheduled: false
    };

    setAppointments(prev => [...prev, newAppointment]);

    const newPayment: Payment = {
      id: generateId(),
      patientId: user.id,
      amount: data.amount || systemSettings.consultationFee,
      currency: data.currency || 'INR',
      date: data.date,
      status: data.paymentStatus || 'pending',
      description: `Consultation with ${data.doctorName}`,
      method: data.paymentStatus === 'paid' ? 'card' : undefined
    };
    setPayments(prev => [newPayment, ...prev]);

    const phone = data.phone || user.phone || 'Unknown';
    addNotification(`Appointment Confirmed! SMS sent to ${phone}`, 'success');
    
    return { success: true, message: 'Appointment booked successfully!' };
  };

  const cancelAppointment = (id: string) => {
    setAppointments(prev => prev.map(apt => 
      apt.id === id ? { ...apt, status: 'cancelled' } : apt
    ));
    addNotification('Appointment cancelled.', 'warning');
  };

  const completeAppointment = (id: string) => {
    setAppointments(prev => prev.map(apt => 
      apt.id === id ? { ...apt, status: 'completed' } : apt
    ));
    addNotification('Consultation marked as completed.', 'success');
  };

  const rescheduleAppointment = (id: string, date: string, time: string) => {
    setAppointments(prev => prev.map(apt => 
      apt.id === id ? { ...apt, date, time, isRescheduled: true, status: 'upcoming' } : apt
    ));
    addNotification('Appointment rescheduled & marked as Updated.', 'success');
  };

  // Emergency Cooldown State
  const [lastEmergencyTime, setLastEmergencyTime] = useState(0);

  const triggerEmergency = (locationData?: { lat: number; lng: number; address?: string }) => {
    if (!user) return '';
    
    const now = Date.now();
    if (now - lastEmergencyTime < 5000) {
      return ''; 
    }
    setLastEmergencyTime(now);

    const availableDoctors = doctors.filter(d => d.status === 'approved');
    const nearestDoctor = availableDoctors[Math.floor(Math.random() * availableDoctors.length)];
    
    const locationString = locationData 
      ? (locationData.address || `Lat: ${locationData.lat.toFixed(4)}, Lng: ${locationData.lng.toFixed(4)}`)
      : 'Locating...';

    const alertId = generateId();
    const newAlert: EmergencyAlert = {
      id: alertId,
      patientId: user.id,
      patientName: user.name,
      location: locationString,
      coords: locationData,
      status: 'active',
      timestamp: new Date().toISOString(),
      assignedDoctorId: nearestDoctor.id,
      assignedDoctorName: nearestDoctor.name,
      eta: 'Calculating...',
      distance: '...'
    };

    setEmergencyAlerts(prev => [newAlert, ...prev]);
    addNotification('EMERGENCY ALERT SENT! Doctors notified.', 'emergency');
    return alertId;
  };

  const updateEmergencyAlert = (id: string, data: Partial<EmergencyAlert>) => {
    setEmergencyAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, ...data } : alert
    ));
  };

  const resolveEmergency = (id: string) => {
    setEmergencyAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, status: 'resolved' } : alert
    ));
    addNotification('Emergency alert marked as resolved.', 'success');
  };

  const uploadRecord = (record: any) => {
    if (!user) return;
    const newRecord: MedicalRecord = {
      ...record,
      id: generateId(),
      patientId: record.patientId || user.id,
      createdBy: user.name,
      createdAt: new Date().toISOString()
    };
    setMedicalRecords(prev => [newRecord, ...prev]);
    addNotification('Medical record uploaded successfully.', 'success');
    setAuditLogs(prev => [{ id: generateId(), action: 'Upload Record', performedBy: user.name, role: user.role, details: `Uploaded ${record.type}`, timestamp: new Date().toISOString() }, ...prev]);
  };

  const generateDemoRecords = () => {
    if (!user) return;
    const demoRecords: MedicalRecord[] = [
      {
        id: generateId(),
        patientId: user.id,
        type: 'lab_report',
        title: 'General Blood Profile',
        date: new Date().toISOString().split('T')[0],
        notes: 'Hemoglobin: 13.5 g/dL, WBC: 6.5 k/cumm. All parameters normal.',
        createdBy: 'System Demo',
        createdAt: new Date().toISOString()
      },
      {
        id: generateId(),
        patientId: user.id,
        type: 'prescription',
        title: 'Viral Fever Medication',
        date: new Date(Date.now() - 86400000 * 5).toISOString().split('T')[0],
        notes: 'Paracetamol 650mg SOS, Vitamin C daily.',
        createdBy: 'System Demo',
        createdAt: new Date().toISOString()
      },
      {
        id: generateId(),
        patientId: user.id,
        type: 'vaccination',
        title: 'COVID-19 Booster',
        date: new Date(Date.now() - 86400000 * 30).toISOString().split('T')[0],
        notes: 'Pfizer-BioNTech Booster Dose. Batch #GH4521.',
        createdBy: 'System Demo',
        createdAt: new Date().toISOString()
      }
    ];
    setMedicalRecords(prev => [...demoRecords, ...prev]);
    addNotification('Sample medical records loaded for demo!', 'success');
  };

  const makePayment = (id: string) => {
    setPayments(prev => prev.map(p => 
      p.id === id ? { ...p, status: 'paid', method: 'card' } : p
    ));
    addNotification('Payment processed successfully.', 'success');
  };

  const sendChatMessage = (receiverId: string, text: string) => {
    if (!user) return;
    const newMessage: ChatMessage = {
      id: generateId(),
      senderId: user.id,
      receiverId,
      text,
      timestamp: new Date().toISOString(),
      read: false
    };
    setChatMessages(prev => [...prev, newMessage]);
  };

  // --- ADMIN ACTIONS ---
  const updateSystemSettings = (settings: Partial<SystemSettings>) => {
    setSystemSettings(prev => ({ ...prev, ...settings }));
    addNotification('System settings updated.', 'success');
    setAuditLogs(prev => [{ id: generateId(), action: 'Update Settings', performedBy: 'Admin', role: 'admin', details: 'Updated billing configuration', timestamp: new Date().toISOString() }, ...prev]);
  };

  const processRefund = (paymentId: string) => {
    setPayments(prev => prev.map(p => 
      p.id === paymentId ? { ...p, status: 'refunded' } : p
    ));
    addNotification('Refund processed successfully.', 'success');
    setAuditLogs(prev => [{ id: generateId(), action: 'Refund Processed', performedBy: 'Admin', role: 'admin', details: `Refunded payment ${paymentId}`, timestamp: new Date().toISOString() }, ...prev]);
  };

  return (
    <StoreContext.Provider value={{
      user,
      users,
      doctors,
      appointments,
      notifications,
      medicalRecords,
      payments,
      emergencyAlerts,
      chatMessages,
      theme,
      currency,
      auditLogs,
      loginLogs,
      systemSettings,
      login,
      signup,
      logout,
      approveDoctor,
      rejectDoctor,
      updateUser,
      deleteUser,
      addPatient,
      updateSystemSettings,
      processRefund,
      toggleTheme,
      setCurrency,
      formatAmount,
      updateDoctorAvailability,
      bookAppointment,
      cancelAppointment,
      completeAppointment,
      rescheduleAppointment,
      addNotification,
      removeNotification,
      markAllNotificationsAsRead,
      triggerEmergency,
      updateEmergencyAlert,
      resolveEmergency,
      uploadRecord,
      generateDemoRecords,
      makePayment,
      sendChatMessage
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
