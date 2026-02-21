import { Doctor, Appointment, User, MedicalRecord, Payment, EmergencyAlert } from '../types';

export const MOCK_DOCTORS: Doctor[] = [
  {
    id: 'd1',
    name: 'Dr. Sarah Wilson',
    email: 'sarah@hospital.com',
    role: 'doctor',
    specialty: 'Cardiology',
    experience: 12,
    rating: 4.9,
    availability: ['09:00', '10:00', '11:00', '14:00', '15:00'],
    bio: 'Expert in interventional cardiology with over a decade of experience.',
    location: 'Building A, Room 302',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300',
    patientsServed: 1240,
    earnings: 850000,
    status: 'approved'
  },
  {
    id: 'd2',
    name: 'Dr. James Chen',
    email: 'james@hospital.com',
    role: 'doctor',
    specialty: 'Pediatrics',
    experience: 8,
    rating: 4.8,
    availability: ['09:00', '11:00', '13:00', '16:00'],
    bio: 'Dedicated pediatrician loved by kids and trusted by parents.',
    location: 'Building B, Room 105',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300',
    patientsServed: 890,
    earnings: 620000,
    status: 'approved'
  },
  {
    id: 'd3',
    name: 'Dr. Emily Brooks',
    email: 'emily@hospital.com',
    role: 'doctor',
    specialty: 'Neurology',
    experience: 15,
    rating: 5.0,
    availability: ['10:00', '12:00', '14:00'],
    bio: 'Specialist in neurological disorders and migraine treatments.',
    location: 'Building A, Room 410',
    avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300&h=300',
    patientsServed: 1500,
    earnings: 1100000,
    status: 'approved'
  },
  {
    id: 'd4',
    name: 'Dr. Michael Ross',
    email: 'michael@hospital.com',
    role: 'doctor',
    specialty: 'Orthopedics',
    experience: 20,
    rating: 4.7,
    availability: ['08:00', '09:00', '15:00', '16:00'],
    bio: 'Orthopedic surgeon specializing in sports injuries.',
    location: 'Building C, Room 201',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300',
    patientsServed: 2100,
    earnings: 1450000,
    status: 'approved'
  },
  {
    id: 'd5',
    name: 'Dr. Lisa Chang',
    email: 'lisa@hospital.com',
    role: 'doctor',
    specialty: 'Dermatology',
    experience: 6,
    rating: 4.6,
    availability: ['11:00', '14:00', '16:00'],
    bio: 'Expert in cosmetic and medical dermatology.',
    location: 'Building D, Room 102',
    avatar: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=300&h=300',
    patientsServed: 540,
    earnings: 450000,
    status: 'approved'
  },
  {
    id: 'd6',
    name: 'Dr. Robert Fox',
    email: 'robert@hospital.com',
    role: 'doctor',
    specialty: 'General Surgery',
    experience: 25,
    rating: 4.9,
    availability: ['08:00', '10:00'],
    bio: 'Senior surgeon with expertise in minimally invasive procedures.',
    location: 'Building A, Room 505',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300&h=300',
    patientsServed: 3200,
    earnings: 2100000,
    status: 'approved'
  }
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'a1',
    patientId: 'p1',
    doctorId: 'd1',
    doctorName: 'Dr. Sarah Wilson',
    patientName: 'John Doe',
    date: new Date().toISOString().split('T')[0],
    time: '10:00',
    type: 'in-person',
    status: 'upcoming',
    notes: 'Regular checkup',
    tokenNumber: 'A-102',
    paymentStatus: 'paid',
    amount: 1500,
    currency: 'INR'
  },
  {
    id: 'a2',
    patientId: 'p1',
    doctorId: 'd2',
    doctorName: 'Dr. James Chen',
    patientName: 'John Doe',
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    time: '14:00',
    type: 'video',
    status: 'completed',
    notes: 'Follow up',
    paymentStatus: 'paid',
    amount: 1200,
    currency: 'INR'
  },
  {
    id: 'a3',
    patientId: 'p1',
    doctorId: 'd3',
    doctorName: 'Dr. Emily Brooks',
    patientName: 'John Doe',
    date: new Date(Date.now() + 172800000).toISOString().split('T')[0],
    time: '11:00',
    type: 'video',
    status: 'upcoming',
    notes: 'Migraine consultation',
    paymentStatus: 'pending',
    amount: 2000,
    currency: 'INR'
  },
  {
    id: 'a4',
    patientId: 'p2',
    doctorId: 'd1',
    doctorName: 'Dr. Sarah Wilson',
    patientName: 'Jane Smith',
    date: new Date().toISOString().split('T')[0],
    time: '09:00',
    type: 'in-person',
    status: 'completed',
    notes: 'Blood pressure check',
    tokenNumber: 'A-101',
    paymentStatus: 'paid',
    amount: 1500,
    currency: 'INR'
  }
];

export const MOCK_USER: User = {
  id: 'p1',
  name: 'John Doe',
  email: 'john@example.com',
  role: 'patient',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300&h=300',
  bloodGroup: 'O+',
  phone: '+1 (555) 000-1234',
  status: 'approved',
  location: 'New York, USA'
};

export const MOCK_RECORDS: MedicalRecord[] = [
  {
    id: 'r1',
    patientId: 'p1',
    type: 'lab_report',
    title: 'Complete Blood Count',
    date: '2024-02-10',
    notes: 'All values within normal range. Hemoglobin: 14.5 g/dL, WBC: 7.2 k/cumm, Platelets: 250 k/cumm.'
  },
  {
    id: 'r2',
    patientId: 'p1',
    type: 'prescription',
    title: 'Antibiotics Course',
    date: '2024-01-15',
    doctorId: 'd2',
    doctorName: 'Dr. James Chen',
    notes: 'For bacterial infection.',
    prescriptionDetails: [
        { medicineName: 'Amoxicillin', dosage: '500mg', duration: '5 Days', instructions: '3 times a day after food' },
        { medicineName: 'Paracetamol', dosage: '650mg', duration: '3 Days', instructions: 'SOS for fever' }
    ]
  },
  {
    id: 'r3',
    patientId: 'p1',
    type: 'scan',
    title: 'Chest X-Ray PA View',
    date: '2023-12-20',
    notes: 'Clear lung fields, normal cardiac size. No evidence of consolidation or pleural effusion.'
  },
  {
    id: 'r4',
    patientId: 'p1',
    type: 'vaccination',
    title: 'Flu Shot 2023',
    date: '2023-11-05',
    notes: 'Annual influenza vaccine administered. Batch #FL2023-99.'
  },
  {
    id: 'r5',
    patientId: 'p1',
    type: 'scan',
    title: 'MRI Brain',
    date: '2023-09-15',
    notes: 'Normal study. No acute infarct, hemorrhage, or space-occupying lesion seen.'
  },
  {
    id: 'r6',
    patientId: 'p1',
    type: 'lab_report',
    title: 'Lipid Profile',
    date: '2023-08-10',
    notes: 'Total Cholesterol: 180 mg/dL, HDL: 45 mg/dL, LDL: 110 mg/dL. Triglycerides: 140 mg/dL.'
  },
  {
    id: 'r7',
    patientId: 'p1',
    type: 'prescription',
    title: 'Dermatology Consult',
    date: '2023-07-22',
    doctorId: 'd5',
    doctorName: 'Dr. Lisa Chang',
    notes: 'Topical cream for rash.',
    prescriptionDetails: [
        { medicineName: 'Hydrocortisone Cream', dosage: '1%', duration: '1 Week', instructions: 'Apply twice daily' },
        { medicineName: 'Cetirizine', dosage: '10mg', duration: '5 Days', instructions: 'Once at night' }
    ]
  }
];

export const MOCK_PAYMENTS: Payment[] = [
  {
    id: 'pay1',
    patientId: 'p1',
    amount: 1500,
    currency: 'INR',
    date: '2024-03-10',
    status: 'paid',
    description: 'Consultation with Dr. Sarah Wilson',
    method: 'card'
  },
  {
    id: 'pay2',
    patientId: 'p1',
    amount: 500,
    currency: 'INR',
    date: '2024-03-12',
    status: 'pending',
    description: 'Lab Test: Lipid Profile'
  },
  {
    id: 'pay3',
    patientId: 'p1',
    amount: 1200,
    currency: 'INR',
    date: '2024-02-28',
    status: 'paid',
    description: 'Video Consult with Dr. James Chen',
    method: 'insurance'
  }
];

export const MOCK_ALERTS: EmergencyAlert[] = [];
