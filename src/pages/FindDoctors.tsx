import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Search, MapPin, Star, Clock, Video, ArrowLeft } from 'lucide-react';
import { cn } from '../lib/utils';
import BookingModal from '../components/BookingModal';
import { useNavigate } from 'react-router-dom';

const FindDoctors = () => {
  const { doctors, user } = useStore();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter out doctors who are not approved
  const approvedDoctors = doctors.filter(d => d.status === 'approved');

  const specialties = ['All', ...Array.from(new Set(approvedDoctors.map(d => d.specialty)))];

  const filteredDoctors = approvedDoctors.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const openBooking = (doctor: any) => {
    if (!user) {
      alert("Please sign in to book an appointment.");
      navigate('/signin');
      return;
    }
    setSelectedDoctor(doctor);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-8">
      {/* Header if not logged in (Public View) */}
      {!user && (
        <div className="bg-white py-4 border-b border-gray-100 mb-8 -mx-4 lg:-mx-8 px-4 lg:px-8 sticky top-0 z-40 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <span className="text-2xl font-bold text-blue-600">MediCare</span>
          </div>
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> Back to Home
          </button>
        </div>
      )}

      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Meet Our Specialists</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">World-class doctors ready to help you.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search doctors, specialties..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 items-center">
          {specialties.map(spec => (
            <button
              key={spec}
              onClick={() => setSelectedSpecialty(spec)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                selectedSpecialty === spec 
                  ? "bg-blue-600 text-white" 
                  : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              )}
            >
              {spec}
            </button>
          ))}
        </div>
      </div>

      {/* Doctor Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map(doctor => (
          <div key={doctor.id} className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="flex items-start gap-4">
              <div className="relative">
                <img 
                  src={doctor.avatar} 
                  alt={doctor.name}
                  className="w-24 h-24 rounded-2xl object-cover shadow-md group-hover:scale-105 transition-transform"
                />
                <div className="absolute -bottom-2 -right-2 bg-white dark:bg-gray-700 px-2 py-1 rounded-lg text-xs font-bold text-yellow-500 shadow-sm flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" /> {doctor.rating}
                </div>
              </div>
              
              <div>
                <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">{doctor.name}</h3>
                <p className="text-blue-600 dark:text-blue-400 font-medium">{doctor.specialty}</p>
                <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">{doctor.experience} Years Experience</p>
                <div className="flex items-center gap-1 mt-2 text-gray-400 text-xs">
                  <MapPin className="w-3 h-3" /> {doctor.location}
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-50 dark:border-gray-700">
               <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-4 italic">"{doctor.bio}"</p>
               
               <div className="flex gap-3">
                <button 
                  onClick={() => openBooking(doctor)}
                  className="flex-1 bg-blue-600 text-white py-2.5 rounded-xl font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 dark:shadow-none"
                >
                  Book Appointment
                </button>
                <button 
                  onClick={() => openBooking(doctor)}
                  className="p-2.5 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  title="Video Consult"
                >
                  <Video className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        doctor={selectedDoctor} 
      />
    </div>
  );
};

export default FindDoctors;
