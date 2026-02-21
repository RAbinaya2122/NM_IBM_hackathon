import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Play, 
  ArrowRight,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Stethoscope,
  Ambulance,
  Clock,
  MessageSquare,
  Send,
  Star,
  Quote,
  Activity, 
  ClipboardList,
  Scissors,
  Briefcase
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import DailyStatsCard from '../components/DailyStatsCard';
import Footer from '../components/Footer';
import { motion, AnimatePresence } from 'framer-motion';

const Landing = () => {
  const navigate = useNavigate();
  const [currentReview, setCurrentReview] = useState(0);

  const reviews = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Patient",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200",
      text: "The emergency response was incredible. Within minutes of triggering the SOS, I had a doctor assigned and an ambulance on the way. Saved my life!",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Regular Visitor",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
      text: "Booking appointments is so smooth with the new app. I love the video consultation feature, it saves me so much travel time.",
      rating: 5
    },
    {
      id: 3,
      name: "Emily Davis",
      role: "Parent",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200&h=200",
      text: "Dr. James Chen is amazing with kids. The hospital staff is very professional and the facilities are world-class.",
      rating: 4
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 flex flex-col">
      
      {/* Top Contact Bar */}
      <div className="bg-white text-gray-600 py-2 border-b border-gray-100 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-gray-400 fill-current" />
              <span className="font-medium">800 123 45 67</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gray-400 fill-current" />
              <span className="font-medium">NY, Marilen st, 24</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-blue-600 transition-colors"><Linkedin className="w-4 h-4" /></a>
            <a href="#" className="hover:text-blue-600 transition-colors"><Twitter className="w-4 h-4" /></a>
            <a href="#" className="hover:text-blue-600 transition-colors"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="hover:text-blue-600 transition-colors"><Instagram className="w-4 h-4" /></a>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <span className="text-2xl font-bold text-blue-600">MediCare</span>
            <span className="text-2xl font-bold text-gray-900">Hospital</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-blue-600 font-medium">Home</Link>
            <Link to="/doctors" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Doctors</Link>
            <Link to="/about" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">About us</Link>
          </div>

          <div className="flex items-center gap-4">
            <Link 
              to="/signin"
              className="hidden sm:block text-gray-600 font-medium hover:text-blue-600 transition-colors"
            >
              Sign in
            </Link>
            <Link 
              to="/signup"
              className="px-6 py-2.5 rounded-xl font-medium bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
            >
              Sign up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative pt-20 pb-32 lg:pt-32 lg:pb-48 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=2000" 
            alt="Medical Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-white/90 lg:bg-white/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="max-w-2xl">
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6 text-gray-900">
                <span className="text-blue-600 block">We care</span>
                <span>about your health</span>
              </h1>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-lg font-medium">
                Good health is the state of mental, physical and social well being and it does not just mean absence of diseases.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-12">
                <Link 
                  to="/signup"
                  className="group bg-blue-600 text-white px-8 py-4 rounded-xl font-medium hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center gap-2"
                >
                  Book an appointment
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="flex items-center gap-3 group bg-white/50 backdrop-blur-sm p-2 rounded-full pr-6 hover:bg-white transition-colors">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors text-blue-600">
                    <Play className="w-5 h-5 fill-current ml-1" />
                  </div>
                  <span className="font-medium text-gray-700 group-hover:text-blue-600 transition-colors">Watch videos</span>
                </button>
              </div>
            </div>
            <div className="relative mt-10 lg:mt-0 flex justify-center lg:justify-end">
              <div className="relative z-10 transform transition-transform hover:scale-105 duration-500">
                <DailyStatsCard />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Info Cards Section - UPDATED TO MATCH REFERENCE */}
      <div className="relative z-20 -mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 shadow-2xl rounded-3xl overflow-hidden">
          
          {/* Card 1: Qualified Doctors (Blue) */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-[#1e40af] p-10 text-white relative overflow-hidden group h-80"
          >
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <Stethoscope className="w-12 h-12 mb-6 text-white" />
                <h3 className="text-2xl font-bold mb-4">Qualified Doctors</h3>
                <div className="w-12 h-1 bg-white/30 mb-4 rounded-full" />
                <p className="text-blue-100 leading-relaxed text-sm">
                  Experienced and devoted doctors are ready to help you with your problems.
                </p>
              </div>
            </div>
            {/* Number Background */}
            <div className="absolute -bottom-10 -right-4 text-[180px] font-bold text-white/5 leading-none select-none pointer-events-none group-hover:text-white/10 transition-colors duration-500">
              01
            </div>
          </motion.div>

          {/* Card 2: Emergency Care (Purple/Indigo) */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-[#4f46e5] p-10 text-white relative overflow-hidden group h-80"
          >
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <Ambulance className="w-12 h-12 mb-6 text-white" />
                <h3 className="text-2xl font-bold mb-4">Emergency Care</h3>
                <div className="w-12 h-1 bg-white/30 mb-4 rounded-full" />
                <p className="text-indigo-100 leading-relaxed text-sm">
                  We are always ready to help you at the time you need help! Our emergency team is here for you!
                </p>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-4 text-[180px] font-bold text-white/5 leading-none select-none pointer-events-none group-hover:text-white/10 transition-colors duration-500">
              02
            </div>
          </motion.div>

          {/* Card 3: 24 Hours Service (Cyan) */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-[#06b6d4] p-10 text-white relative overflow-hidden group h-80"
          >
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <Clock className="w-12 h-12 mb-6 text-white" />
                <h3 className="text-2xl font-bold mb-4">24 Hours Service</h3>
                <div className="w-12 h-1 bg-white/30 mb-4 rounded-full" />
                <p className="text-cyan-100 leading-relaxed text-sm">
                  Anytime you need help, you may contact us and our receptionist will make an appointment for you.
                </p>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-4 text-[180px] font-bold text-white/5 leading-none select-none pointer-events-none group-hover:text-white/10 transition-colors duration-500">
              03
            </div>
          </motion.div>

        </div>
      </div>

      {/* OUR DEPARTMENTS SECTION */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 uppercase tracking-wide">Our Departments</h2>
          <p className="text-gray-500 max-w-2xl mx-auto mb-16">
            Asperiores sunt consectetur impedit nulla molestiae delectus repellat laborum dolores doloremque accusantium
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Cardiology */}
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-24 h-24 rounded-full bg-[#5EEAD4] flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300 group-hover:bg-blue-500">
                <Activity className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 uppercase">Cardiology</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Comprehensive care for heart conditions with advanced diagnostics.
              </p>
            </div>

            {/* Diagnosis */}
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-24 h-24 rounded-full bg-[#5EEAD4] flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300 group-hover:bg-blue-500">
                <ClipboardList className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 uppercase">Diagnosis</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                State-of-the-art laboratory and imaging services for accurate results.
              </p>
            </div>

            {/* Surgery */}
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-24 h-24 rounded-full bg-[#5EEAD4] flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300 group-hover:bg-blue-500">
                <Scissors className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 uppercase">Surgery</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Expert surgical team performing minimally invasive procedures.
              </p>
            </div>

            {/* First Aid */}
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="w-24 h-24 rounded-full bg-[#5EEAD4] flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300 group-hover:bg-blue-500">
                <Briefcase className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 uppercase">First Aid</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Immediate response team for critical injuries and emergencies.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CLIENT REVIEWS SLIDER */}
      <div className="bg-gray-50 py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Patients Say</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Real stories from people who trusted us with their health.</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentReview}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-gray-100 relative"
              >
                <Quote className="absolute top-8 left-8 w-12 h-12 text-blue-100 rotate-180" />
                
                <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full p-1 bg-gradient-to-br from-blue-500 to-purple-500">
                      <img 
                        src={reviews[currentReview].image} 
                        alt={reviews[currentReview].name} 
                        className="w-full h-full rounded-full object-cover border-4 border-white"
                      />
                    </div>
                  </div>
                  
                  <div className="text-center md:text-left flex-1">
                    <div className="flex justify-center md:justify-start gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-5 h-5 ${i < reviews[currentReview].rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <p className="text-xl md:text-2xl text-gray-800 font-medium italic mb-6 leading-relaxed">
                      "{reviews[currentReview].text}"
                    </p>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900">{reviews[currentReview].name}</h4>
                      <p className="text-blue-600">{reviews[currentReview].role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Dots */}
            <div className="flex justify-center gap-3 mt-8">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentReview(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentReview === index ? 'bg-blue-600 w-8' : 'bg-gray-300 hover:bg-blue-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* NEW CONTACT SECTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32 mt-20">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
          
          {/* Left: Illustration & Text */}
          <div className="w-full md:w-1/2">
            <div className="relative mb-8">
              <div className="absolute -top-10 -left-10 w-20 h-20 bg-blue-100 rounded-full opacity-50"></div>
              <div className="absolute top-20 right-10 w-10 h-10 bg-orange-100 rounded-full opacity-50"></div>
              <h2 className="text-4xl lg:text-5xl font-bold text-blue-900 mb-6 relative z-10">Contact Us</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Have questions or need assistance? Our team is here to help you. Reach out to us for any inquiries about our services or appointments.
              </p>
              
              {/* Illustration Placeholder */}
              <div className="relative w-full h-64 lg:h-80">
                 <img 
                   src="https://cdni.iconscout.com/illustration/premium/thumb/contact-us-illustration-download-in-svg-png-gif-file-formats--call-phone-mail-customer-support-pack-business-illustrations-2912019.png" 
                   alt="Contact Illustration" 
                   className="w-full h-full object-contain"
                 />
                 {/* Floating Elements */}
                 <div className="absolute top-0 right-10 bg-white p-3 rounded-xl shadow-lg animate-bounce-slow">
                   <MessageSquare className="w-6 h-6 text-orange-500" />
                 </div>
                 <div className="absolute bottom-10 left-0 bg-white p-3 rounded-xl shadow-lg animate-bounce-delayed">
                   <Phone className="w-6 h-6 text-blue-500" />
                 </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="w-full md:w-1/2">
            <div className="bg-[#1e3a8a] rounded-[2.5rem] p-8 lg:p-12 shadow-2xl relative overflow-hidden">
              {/* Decorative Circles */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full opacity-20 -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-orange-500 rounded-full opacity-20 translate-y-1/2 -translate-x-1/2"></div>
              
              <form className="space-y-6 relative z-10">
                <div>
                  <label className="block text-blue-100 text-sm font-medium mb-2 ml-1">Name</label>
                  <input 
                    type="text" 
                    className="w-full px-6 py-4 rounded-2xl bg-white border-none focus:ring-4 focus:ring-blue-400 outline-none text-gray-900 placeholder-gray-400"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-blue-100 text-sm font-medium mb-2 ml-1">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-6 py-4 rounded-2xl bg-white border-none focus:ring-4 focus:ring-blue-400 outline-none text-gray-900 placeholder-gray-400"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-blue-100 text-sm font-medium mb-2 ml-1">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full px-6 py-4 rounded-2xl bg-white border-none focus:ring-4 focus:ring-blue-400 outline-none text-gray-900 placeholder-gray-400 resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
                <button 
                  type="button"
                  className="w-full bg-[#ff6b00] hover:bg-[#e65100] text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-orange-900/20 transform active:scale-95 flex items-center justify-center gap-2"
                >
                  Submit
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Landing;
