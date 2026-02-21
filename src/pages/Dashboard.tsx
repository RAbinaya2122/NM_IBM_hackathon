import React from 'react';
import { useStore } from '../context/StoreContext';
import PatientDashboard from './dashboard/PatientDashboard';
import AdminDashboard from './dashboard/AdminDashboard';
import DoctorDashboard from './dashboard/DoctorDashboard';

const Dashboard = () => {
  const { user } = useStore();

  if (!user) return null;

  if (user.role === 'admin') {
    return <AdminDashboard />;
  }

  if (user.role === 'doctor') {
    return <DoctorDashboard />;
  }

  return <PatientDashboard />;
};

export default Dashboard;
