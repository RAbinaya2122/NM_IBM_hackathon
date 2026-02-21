import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Signup from './pages/Signup';
import SignIn from './pages/SignIn';
import AboutUs from './pages/AboutUs';
import Dashboard from './pages/Dashboard';
import FindDoctors from './pages/FindDoctors';
import Appointments from './pages/Appointments';
import Emergency from './pages/Emergency';
import MedicalRecords from './pages/MedicalRecords';
import Payments from './pages/Payments';
import Profile from './pages/Profile';
import DoctorFinances from './pages/doctor/DoctorFinances';
import MyPatients from './pages/doctor/MyPatients';
import DoctorSchedule from './pages/doctor/DoctorSchedule';
import DoctorPrescriptions from './pages/doctor/DoctorPrescriptions';
import DoctorChat from './pages/doctor/DoctorChat';
import DoctorAnalytics from './pages/doctor/DoctorAnalytics';
import ManageDoctors from './pages/admin/ManageDoctors';
import ManagePatients from './pages/admin/ManagePatients';
import ManageAppointments from './pages/admin/ManageAppointments';
import Financials from './pages/admin/Financials';
import AdminRecords from './pages/admin/AdminRecords';
import AdminSecurity from './pages/admin/AdminSecurity';
import AdminBilling from './pages/admin/AdminBilling';

function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/about" element={<AboutUs />} />
          
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            
            {/* Patient Routes */}
            <Route path="/doctors" element={<FindDoctors />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/emergency" element={<Emergency />} />
            <Route path="/records" element={<MedicalRecords />} />
            <Route path="/payments" element={<Payments />} />
            
            {/* Doctor Routes */}
            <Route path="/doctor/finances" element={<DoctorFinances />} />
            <Route path="/doctor/patients" element={<MyPatients />} />
            <Route path="/doctor/schedule" element={<DoctorSchedule />} />
            <Route path="/doctor/prescriptions" element={<DoctorPrescriptions />} />
            <Route path="/doctor/chat" element={<DoctorChat />} />
            <Route path="/doctor/analytics" element={<DoctorAnalytics />} />
            
            {/* Admin Routes */}
            <Route path="/admin/doctors" element={<ManageDoctors />} />
            <Route path="/admin/patients" element={<ManagePatients />} />
            <Route path="/admin/appointments" element={<ManageAppointments />} />
            <Route path="/admin/financials" element={<Financials />} />
            <Route path="/admin/records" element={<AdminRecords />} />
            <Route path="/admin/security" element={<AdminSecurity />} />
            <Route path="/admin/billing" element={<AdminBilling />} />
            
            {/* Fallback routes */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
