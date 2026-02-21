import React from 'react';
import { useStore } from '../context/StoreContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { cn } from '../lib/utils';

const ToastContainer = () => {
  const { notifications, removeNotification } = useStore();

  // Filter to show only the last 3 notifications to prevent clutter, 
  // but prioritize emergency alerts
  const visibleNotifications = notifications.slice(0, 3);

  return (
    <div className="fixed top-24 right-4 z-[100] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {visibleNotifications.map((notif) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            layout
            className={cn(
              "pointer-events-auto w-80 p-4 rounded-xl shadow-xl border flex items-start gap-3 backdrop-blur-md relative overflow-hidden group",
              notif.type === 'success' && "bg-green-50/95 border-green-200 text-green-800",
              notif.type === 'error' && "bg-red-50/95 border-red-200 text-red-800",
              notif.type === 'warning' && "bg-orange-50/95 border-orange-200 text-orange-800",
              notif.type === 'info' && "bg-blue-50/95 border-blue-200 text-blue-800",
              notif.type === 'emergency' && "bg-red-600/95 text-white border-red-700 shadow-red-500/30"
            )}
          >
            {/* Progress Bar for Auto-Hide */}
            <motion.div 
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: 5, ease: "linear" }}
              className={cn(
                "absolute bottom-0 left-0 h-1",
                notif.type === 'emergency' ? "bg-white/30" : "bg-current opacity-20"
              )}
            />

            <div className="mt-0.5">
              {notif.type === 'success' && <CheckCircle className="w-5 h-5" />}
              {notif.type === 'error' && <AlertCircle className="w-5 h-5" />}
              {notif.type === 'warning' && <AlertTriangle className="w-5 h-5" />}
              {notif.type === 'info' && <Info className="w-5 h-5" />}
              {notif.type === 'emergency' && <AlertTriangle className="w-5 h-5 animate-pulse" />}
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-sm capitalize">{notif.type}</h4>
              <p className="text-sm opacity-90 leading-tight mt-1">{notif.message}</p>
            </div>
            <button 
              onClick={() => removeNotification(notif.id)}
              className={cn(
                "p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity",
                notif.type === 'emergency' ? "hover:bg-white/20 text-white" : "hover:bg-black/5 text-gray-500"
              )}
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ToastContainer;
