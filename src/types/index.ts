export type Role = 'patient' | 'doctor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  phone?: string;
  bloodGroup?: string;
  location?: string;
  status?: 'pending' | 'approved' | 'rejected';
  bio?: string;
  specialty?: string;
  experience?: number;
}

export interface Doctor extends User {
  specialty: string;
  experience: number;
  rating: number;
  availability: string[];
  bio: string;
  patientsServed: number;
  earnings: number;
  isOnline?: boolean;
  currentLocation?: { lat: number; lng: number };
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  patientName: string;
  date: string;
  time: string;
  type: 'in-person' | 'video' | 'emergency';
  status: 'upcoming' | 'completed' | 'cancelled';
  notes?: string;
  tokenNumber?: string;
  paymentStatus: 'paid' | 'pending' | 'refunded';
  amount: number;
  currency: 'INR' | 'USD' | 'CRYPTO';
  isRescheduled?: boolean;
}

export interface PrescriptionDetails {
  medicineName: string;
  dosage: string;
  duration: string;
  instructions: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  doctorId?: string;
  doctorName?: string;
  type: 'prescription' | 'lab_report' | 'scan' | 'vaccination';
  title: string;
  date: string;
  fileUrl?: string;
  notes?: string;
  prescriptionDetails?: PrescriptionDetails[];
  createdBy?: string; // For audit
  createdAt?: string;
}

export interface Payment {
  id: string;
  patientId: string;
  amount: number;
  currency: 'INR' | 'USD' | 'CRYPTO';
  date: string;
  status: 'paid' | 'pending' | 'refunded';
  description: string;
  method?: 'card' | 'insurance' | 'cash' | 'crypto' | 'pay-later';
}

export interface EmergencyAlert {
  id: string;
  patientId: string;
  patientName: string;
  location: string;
  coords?: { lat: number; lng: number };
  status: 'active' | 'resolved';
  timestamp: string;
  assignedDoctorId?: string;
  assignedDoctorName?: string;
  eta?: string;
  distance?: string;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'emergency';
  read: boolean;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
  read: boolean;
}

// --- NEW TYPES FOR ADMIN ---

export interface AuditLog {
  id: string;
  action: string;
  performedBy: string;
  role: string;
  details: string;
  timestamp: string;
}

export interface LoginLog {
  id: string;
  user: string;
  role: string;
  status: 'success' | 'failed';
  ip: string;
  timestamp: string;
}

export interface SystemSettings {
  consultationFee: number;
  commissionRate: number; // Percentage
  taxRate: number;
  allowRefunds: boolean;
}
