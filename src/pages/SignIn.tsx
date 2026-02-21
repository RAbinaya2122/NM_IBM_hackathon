import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { User, Lock, Stethoscope, Shield, ArrowRight, Mail, AlertCircle, Loader2, Facebook, Twitter, Github } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

const SignIn = () => {
  const navigate = useNavigate();
  const { login } = useStore();
  const [role, setRole] = useState<'patient' | 'doctor' | 'admin'>('patient');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      let result;
      if (role === 'admin') {
        result = login(formData.username, formData.password, 'admin');
      } else {
        result = login(formData.email, formData.password, role);
      }

      setLoading(false);

      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.message || 'Login failed');
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-[2rem] shadow-2xl w-full max-w-5xl overflow-hidden flex min-h-[650px]"
      >
        
        {/* LEFT SIDE - FORM */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative z-10">
          <div className="max-w-md mx-auto w-full">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-8"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
              <p className="text-gray-500">Please enter your details to sign in</p>
              
              {/* Social Icons */}
              <div className="flex justify-center gap-4 mt-6">
                {[Facebook, Twitter, Github].map((Icon, i) => (
                  <button key={i} className="p-3 rounded-full bg-gray-50 hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-colors border border-gray-100">
                    <Icon className="w-5 h-5" />
                  </button>
                ))}
              </div>
              
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-100"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-400">or login with email</span>
                </div>
              </div>
            </motion.div>

            {/* Role Switcher */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex justify-center gap-4 mb-8"
            >
              {[
                { id: 'patient', icon: User, label: 'Patient' },
                { id: 'doctor', icon: Stethoscope, label: 'Doctor' },
                { id: 'admin', icon: Shield, label: 'Admin' }
              ].map((r) => (
                <button
                  key={r.id}
                  onClick={() => { setRole(r.id as any); setError(''); }}
                  className={cn(
                    "flex flex-col items-center gap-2 p-3 rounded-xl transition-all w-24 border-2",
                    role === r.id 
                      ? "border-blue-600 bg-blue-50 text-blue-600 shadow-md transform scale-105" 
                      : "border-transparent hover:bg-gray-50 text-gray-400 grayscale hover:grayscale-0"
                  )}
                >
                  <r.icon className="w-6 h-6" />
                  <span className="text-xs font-bold">{r.label}</span>
                </button>
              ))}
            </motion.div>

            {/* Form */}
            <motion.form 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              onSubmit={handleSubmit} 
              className="space-y-5"
            >
              {error && (
                <div className="p-3 bg-red-50 text-red-600 text-sm rounded-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {error}
                </div>
              )}

              {role === 'admin' ? (
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
                  <input
                    type="text"
                    placeholder="Username"
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    value={formData.username}
                    onChange={e => setFormData({...formData, username: e.target.value})}
                  />
                </div>
              ) : (
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              )}

              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                />
              </div>

              <div className="flex justify-end">
                <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-700">Forgot Password?</a>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed transform active:scale-95"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Login
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </motion.form>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 text-center"
            >
              <p className="text-gray-500">
                Don't have an account?{' '}
                <Link to="/signup" className="text-blue-600 font-bold hover:underline">
                  Sign up
                </Link>
              </p>
            </motion.div>
          </div>
        </div>

        {/* RIGHT SIDE - ARTWORK */}
        <div className="hidden md:block w-1/2 relative overflow-hidden bg-blue-50">
          {/* Curved Background Shape */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-blue-600">
             {/* Abstract Curves */}
             <div className="absolute top-0 right-0 w-[150%] h-[150%] bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
             <div className="absolute bottom-0 left-0 w-[150%] h-[150%] bg-blue-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>
             
             {/* Hard Curve SVG */}
             <svg className="absolute top-0 left-0 h-full w-auto text-white" viewBox="0 0 100 100" preserveAspectRatio="none">
               <path d="M0 0 C 40 0 60 100 0 100 Z" fill="currentColor" />
             </svg>
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col items-center justify-center p-12 text-center">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="relative"
            >
              {/* Isometric Illustration Placeholder */}
              <div className="w-80 h-80 relative mx-auto mb-8">
                <div className="absolute inset-0 bg-white/20 backdrop-blur-md rounded-full animate-pulse"></div>
                <img 
                  src="https://cdni.iconscout.com/illustration/premium/thumb/online-medical-consultation-illustration-download-in-svg-png-gif-file-formats--doctor-logo-app-healthcare-pack-medical-illustrations-2522502.png" 
                  alt="Login Illustration" 
                  className="w-full h-full object-contain relative z-10 drop-shadow-2xl"
                />
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-4">Digital Healthcare</h3>
              <p className="text-blue-100 text-lg leading-relaxed max-w-sm mx-auto">
                Access your medical records, book appointments, and consult with doctors from the comfort of your home.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SignIn;
