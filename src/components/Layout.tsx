import React, { useState, useRef, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { 
  LayoutDashboard, 
  Calendar, 
  LogOut, 
  Bell,
  Menu,
  X,
  Stethoscope,
  FileText,
  Moon,
  Sun,
  Users,
  CreditCard,
  AlertCircle,
  ClipboardList,
  Globe,
  Activity,
  Check,
  User,
  Pill,
  Shield,
  Lock,
  DollarSign,
  MessageSquare,
  BarChart2
} from 'lucide-react';
import { cn } from '../lib/utils';
import Chatbot from './Chatbot';
import ToastContainer from './ToastContainer';

const Layout = () => {
  const { user, logout, notifications, theme, toggleTheme, currency, setCurrency, markAllNotificationsAsRead } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const currencyRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (currencyRef.current && !currencyRef.current.contains(event.target as Node)) {
        setIsCurrencyOpen(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) return <Outlet />;

  // Navigation items based on role
  const getNavItems = () => {
    const common = [
      { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    ];

    if (user.role === 'patient') {
      return [
        ...common,
        { label: 'Find Doctors', path: '/doctors', icon: Stethoscope },
        { label: 'Appointments', path: '/appointments', icon: Calendar },
        { label: 'Medical Records', path: '/records', icon: FileText },
        { label: 'Payments', path: '/payments', icon: CreditCard },
        { label: 'My Profile', path: '/profile', icon: User },
        { label: 'Emergency', path: '/emergency', icon: AlertCircle, className: 'text-red-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20' },
      ];
    }

    if (user.role === 'admin') {
      return [
        ...common,
        { label: 'Manage Doctors', path: '/admin/doctors', icon: Stethoscope },
        { label: 'Manage Patients', path: '/admin/patients', icon: Users },
        { label: 'All Appointments', path: '/admin/appointments', icon: ClipboardList },
        { label: 'Records & Audit', path: '/admin/records', icon: Shield },
        { label: 'Security Logs', path: '/admin/security', icon: Lock },
        { label: 'Billing & Settings', path: '/admin/billing', icon: DollarSign },
        { label: 'Financials', path: '/admin/financials', icon: CreditCard },
        { label: 'Emergency Log', path: '/emergency', icon: AlertCircle },
      ];
    }

    // Doctor
    return [
      ...common,
      { label: 'My Schedule', path: '/doctor/schedule', icon: Calendar },
      { label: 'My Patients', path: '/doctor/patients', icon: Users },
      { label: 'Prescriptions', path: '/doctor/prescriptions', icon: Pill },
      { label: 'Messages', path: '/doctor/chat', icon: MessageSquare },
      { label: 'Analytics', path: '/doctor/analytics', icon: BarChart2 },
      { label: 'My Profile', path: '/profile', icon: User },
      { label: 'Emergency Alerts', path: '/emergency', icon: AlertCircle },
      { label: 'Earnings', path: '/doctor/finances', icon: CreditCard },
    ];
  };

  const navItems = getNavItems();
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex font-sans transition-colors duration-300">
      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-gray-800 border-r border-gray-100 dark:border-gray-700 transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0 flex flex-col",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-24 flex items-center px-8">
          <div className="flex items-center gap-2 text-gray-900 dark:text-white">
            <Activity className="w-6 h-6 text-blue-600" />
            <span className="text-xl font-bold">Medicare</span>
          </div>
          <button 
            className="ml-auto lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 px-4 py-4 overflow-y-auto">
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between px-4 py-3.5 text-sm font-medium rounded-xl transition-all duration-200",
                    isActive 
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none" 
                      : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white",
                    item.className
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={cn("w-5 h-5", isActive ? "text-white" : item.className ? "text-red-500" : "text-gray-400")} />
                    {item.label}
                  </div>
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-700">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-500 dark:text-gray-400 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 w-full transition-colors"
            >
              <LogOut className="w-5 h-5 text-gray-400" />
              Logout
            </button>
          </div>
        </div>

        {/* User Profile at Bottom */}
        <div className="p-6 border-t border-gray-100 dark:border-gray-700">
          <Link to="/profile" className="flex items-center gap-3 p-3 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm bg-white dark:bg-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <img 
              src={user.avatar} 
              alt={user.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="overflow-hidden">
              <p className="font-bold text-gray-900 dark:text-white text-sm truncate">{user.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user.role}</p>
            </div>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-gray-50/50 dark:bg-gray-900">
        {/* Top Header */}
        <header className="h-20 flex items-center justify-between px-4 lg:px-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm sticky top-0 z-40 border-b border-gray-100 dark:border-gray-700">
          <button 
            className="lg:hidden p-2 text-gray-600 dark:text-gray-400"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-4 ml-auto">
            {/* Currency Selector */}
            <div className="relative" ref={currencyRef}>
              <button 
                onClick={() => setIsCurrencyOpen(!isCurrencyOpen)}
                className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-gray-700 rounded-full border border-gray-100 dark:border-gray-600 shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
              >
                <Globe className="w-4 h-4 text-blue-500" />
                {currency}
              </button>
              
              {isCurrencyOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden animate-in fade-in slide-in-from-top-2 z-50">
                  {['INR', 'USD', 'CRYPTO'].map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setCurrency(c as any);
                        setIsCurrencyOpen(false);
                      }}
                      className={cn(
                        "w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors",
                        currency === c ? "text-blue-600 font-bold bg-blue-50 dark:bg-blue-900/20" : "text-gray-700 dark:text-gray-300"
                      )}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors bg-white dark:bg-gray-700 rounded-full shadow-sm border border-gray-100 dark:border-gray-600"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            {/* Notification Bell */}
            <div className="relative" ref={notificationRef}>
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="relative p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors bg-white dark:bg-gray-700 rounded-full shadow-sm border border-gray-100 dark:border-gray-600"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-gray-800" />
                )}
              </button>

              {isNotificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 md:w-96 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden animate-in fade-in slide-in-from-top-2 z-50">
                  <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between bg-gray-50 dark:bg-gray-900/50">
                    <h3 className="font-bold text-gray-900 dark:text-white">Notifications</h3>
                    {unreadCount > 0 && (
                      <button 
                        onClick={markAllNotificationsAsRead}
                        className="text-xs font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
                      >
                        <Check className="w-3 h-3" /> Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-[400px] overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center text-gray-500 dark:text-gray-400 text-sm">
                        No notifications yet.
                      </div>
                    ) : (
                      notifications.map(notif => (
                        <div 
                          key={notif.id} 
                          className={cn(
                            "p-4 border-b border-gray-50 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors flex gap-3",
                            !notif.read && "bg-blue-50/50 dark:bg-blue-900/10"
                          )}
                        >
                          <div className={cn(
                            "w-2 h-2 mt-2 rounded-full flex-shrink-0",
                            notif.type === 'emergency' ? "bg-red-500" : 
                            notif.type === 'success' ? "bg-green-500" : 
                            notif.type === 'warning' ? "bg-orange-500" : "bg-blue-500"
                          )} />
                          <div>
                            <p className="text-sm text-gray-800 dark:text-gray-200 leading-snug">{notif.message}</p>
                            <p className="text-xs text-gray-400 mt-1">{new Date(notif.timestamp).toLocaleTimeString()}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto px-4 lg:px-8 pb-8 pt-6">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      <Chatbot />
      <ToastContainer />
    </div>
  );
};

export default Layout;
