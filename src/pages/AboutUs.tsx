import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Award, Users, Clock, Shield } from 'lucide-react';
import Footer from '../components/Footer';

const AboutUs = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navbar Placeholder for consistency */}
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <span className="text-2xl font-bold text-blue-600">MediCare</span>
            <span className="text-2xl font-bold text-gray-900">Hospital</span>
          </div>
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> Back to Home
          </button>
        </div>
      </nav>

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Hero Text */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Pioneering Healthcare with Compassion</h1>
          <p className="text-xl text-gray-500 leading-relaxed">
            At MediCare Hospital, we believe in a world where advanced medicine meets human kindness. Our mission is to provide accessible, world-class healthcare to everyone.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <img 
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1000" 
            alt="Hospital Hallway" 
            className="rounded-3xl shadow-lg object-cover h-80 w-full"
          />
          <img 
            src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=1000" 
            alt="Doctors Meeting" 
            className="rounded-3xl shadow-lg object-cover h-80 w-full"
          />
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {[
            { icon: Award, title: "Excellence", desc: "We strive for the highest standards in medical care and technology." },
            { icon: Users, title: "Patient-Centric", desc: "Your health and comfort are at the center of everything we do." },
            { icon: Clock, title: "24/7 Availability", desc: "Round-the-clock support for emergencies and critical care." },
            { icon: Shield, title: "Integrity", desc: "Transparent, ethical, and honest healthcare practices." }
          ].map((item, i) => (
            <div key={i} className="bg-gray-50 p-8 rounded-2xl border border-gray-100 text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="bg-blue-600 rounded-3xl p-12 text-white text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Years of Experience", value: "25+" },
              { label: "Qualified Doctors", value: "150+" },
              { label: "Happy Patients", value: "50k+" },
              { label: "Hospital Rooms", value: "300+" }
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-4xl font-bold mb-2">{stat.value}</p>
                <p className="text-blue-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AboutUs;
