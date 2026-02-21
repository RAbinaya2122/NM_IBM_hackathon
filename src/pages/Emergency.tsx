import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { AlertTriangle, MapPin, Phone, Ambulance, CheckCircle, Clock, Navigation, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

const Emergency = () => {
  const { user, emergencyAlerts, triggerEmergency, updateEmergencyAlert, resolveEmergency, addNotification } = useStore();
  const [isTriggering, setIsTriggering] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [countdown, setCountdown] = useState(3);
  
  // Live Tracking Simulation State
  const [liveData, setLiveData] = useState({ eta: 12, distance: 5.4 });

  useEffect(() => {
    const activeAlert = emergencyAlerts.find(a => a.status === 'active');
    let interval: NodeJS.Timeout;
    if (activeAlert) {
      // If data is still 'Calculating...', force update it for the view
      if (activeAlert.eta === 'Calculating...') {
         // This ensures that if the main update failed, we at least show something locally or trigger a retry
         // But better to rely on the main update logic below
      }

      interval = setInterval(() => {
        setLiveData(prev => {
          const newEta = Math.max(0, prev.eta - 0.1);
          const newDist = Math.max(0, prev.distance - 0.05);
          return { eta: newEta, distance: newDist };
        });
      }, 2000);
    } else {
      setLiveData({ eta: 12, distance: 5.4 });
    }
    return () => clearInterval(interval);
  }, [emergencyAlerts]);

  // Patient View
  if (user?.role === 'patient') {
    const activeAlert = emergencyAlerts.find(a => a.patientId === user.id && a.status === 'active');

    const handlePress = () => {
      setIsTriggering(true);
      let count = 3;
      setCountdown(3);
      
      const timer = setInterval(() => {
        count--;
        setCountdown(count);
        if (count === 0) {
          clearInterval(timer);
          setIsTriggering(false);
          // Trigger Sequence
          initiateEmergencySequence();
        }
      }, 1000);
    };

    const initiateEmergencySequence = () => {
      // 1. INSTANT TRIGGER
      const alertId = triggerEmergency(); 
      
      // 2. Start locating
      setIsLocating(true);
      
      // Helper to update alert with final data
      const finalizeAlert = (locationStr: string, coords: { lat: number; lng: number }) => {
        updateEmergencyAlert(alertId, {
          location: locationStr,
          coords: coords,
          eta: '12 mins', // Set initial values immediately
          distance: '5.4 km'
        });
        setIsLocating(false);
      };

      const handleSuccess = (position: GeolocationPosition) => {
        finalizeAlert(
          `Lat: ${position.coords.latitude.toFixed(4)}, Lng: ${position.coords.longitude.toFixed(4)}`,
          { lat: position.coords.latitude, lng: position.coords.longitude }
        );
        addNotification("GPS Location Locked & Sent to Ambulance", "success");
      };

      const handleError = (error: GeolocationPositionError) => {
        // Fallback to user profile location or simulation
        let locationString = "Simulated Location (GPS Unavailable)";
        if (user.location) {
            locationString = user.location;
            addNotification(`GPS Failed. Using registered address: ${user.location}`, "info");
        } else {
            addNotification("GPS Failed. Switching to Simulation Mode.", "info");
        }
        
        finalizeAlert(locationString, { lat: 40.7128, lng: -74.0060 });
      };

      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          handleSuccess,
          handleError,
          { enableHighAccuracy: true, timeout: 4000, maximumAge: 0 }
        );
      } else {
        handleError({ code: 0, message: "Geolocation not supported" } as any);
      }
    };

    const cancelTrigger = () => {
      setIsTriggering(false);
      setCountdown(3);
    };

    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center text-center space-y-8 relative overflow-hidden">
        {/* Background Pulse */}
        <div className="absolute inset-0 flex items-center justify-center -z-10">
          <div className={cn("w-[500px] h-[500px] rounded-full animate-pulse opacity-50", activeAlert ? "bg-red-100" : "bg-gray-50")} />
        </div>

        <div className="space-y-4 max-w-md mx-auto px-4">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Emergency Response</h1>
          <p className="text-gray-500 dark:text-gray-400">
            {activeAlert ? "Emergency protocol active. Stay calm." : "Press and hold for 3 seconds to trigger immediate help."}
          </p>
        </div>

        {activeAlert ? (
          <div className="bg-white dark:bg-gray-800 p-6 md:p-8 rounded-3xl shadow-xl border-2 border-red-100 dark:border-red-900/50 max-w-lg w-full animate-in fade-in zoom-in duration-300">
            {/* Header Status */}
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-3 h-3 bg-red-600 rounded-full animate-ping" />
              <span className="text-red-600 font-bold tracking-widest uppercase">Live Emergency Tracking</span>
            </div>

            {/* Assigned Doctor Card */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 mb-6 text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Ambulance className="w-24 h-24 text-blue-600" />
              </div>
              
              <p className="text-sm text-blue-600 dark:text-blue-400 font-bold mb-1 uppercase">Response Team Dispatched</p>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{activeAlert.assignedDoctorName}</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/60 dark:bg-gray-800/60 p-3 rounded-xl backdrop-blur-sm">
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-xs mb-1">
                    <Clock className="w-3 h-3" /> ETA
                  </div>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    {/* Check if isLocating OR if data is still default */}
                    {isLocating || activeAlert.eta === 'Calculating...' ? <Loader2 className="w-4 h-4 animate-spin" /> : `${liveData.eta.toFixed(1)} mins`}
                  </p>
                </div>
                <div className="bg-white/60 dark:bg-gray-800/60 p-3 rounded-xl backdrop-blur-sm">
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-xs mb-1">
                    <Navigation className="w-3 h-3" /> Distance
                  </div>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    {isLocating || activeAlert.distance === '...' ? <Loader2 className="w-4 h-4 animate-spin" /> : `${liveData.distance.toFixed(2)} km`}
                  </p>
                </div>
              </div>
            </div>
            
            {/* Status Steps */}
            <div className="space-y-4 text-left bg-gray-50 dark:bg-gray-700/30 p-5 rounded-2xl border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-700 dark:text-gray-300 font-medium">Alert sent to Hospital Admin</span>
              </div>
              <div className="flex items-center gap-3">
                {isLocating ? (
                   <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
                ) : (
                   <CheckCircle className="w-5 h-5 text-green-500" />
                )}
                <span className="text-gray-700 dark:text-gray-300 font-medium">
                  {isLocating ? "Acquiring Precise GPS..." : `Location Locked: ${activeAlert.location}`}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
                <span className="text-blue-700 dark:text-blue-400 font-medium">Ambulance en route</span>
              </div>
            </div>

            <button 
              onClick={() => resolveEmergency(activeAlert.id)}
              className="mt-8 w-full py-3 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
            >
              Cancel Alert (False Alarm)
            </button>
          </div>
        ) : (
          <button
            onMouseDown={handlePress}
            onMouseUp={cancelTrigger}
            onMouseLeave={cancelTrigger}
            onTouchStart={handlePress}
            onTouchEnd={cancelTrigger}
            className={cn(
              "w-64 h-64 rounded-full flex flex-col items-center justify-center transition-all duration-200 shadow-2xl scale-100 active:scale-95 select-none relative overflow-hidden group",
              isTriggering ? "bg-red-600 scale-95" : "bg-gradient-to-b from-red-500 to-red-700 hover:from-red-400 hover:to-red-600"
            )}
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
            <AlertTriangle className="w-24 h-24 text-white mb-2 relative z-10" />
            <span className="text-3xl font-bold text-white tracking-wider relative z-10">
              {isTriggering ? `HOLD ${countdown}` : "SOS"}
            </span>
          </button>
        )}

        {!activeAlert && !isLocating && (
          <div className="flex gap-4 mt-8">
            <button className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 font-medium text-gray-700 dark:text-gray-300">
              <Phone className="w-5 h-5 text-green-500" />
              Call 911
            </button>
          </div>
        )}
      </div>
    );
  }

  // Doctor/Admin View
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-8 h-8 text-red-500" />
            Emergency Command Center
          </h1>
          <p className="text-gray-500 dark:text-gray-400">Live monitoring of emergency alerts</p>
        </div>
        <div className="flex gap-2">
           <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-medium flex items-center gap-2">
             <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
             System Online
           </span>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Active Alerts List */}
         <div className="lg:col-span-1 space-y-4">
          <h2 className="font-bold text-gray-700 dark:text-gray-300">Active Alerts ({emergencyAlerts.filter(a => a.status === 'active').length})</h2>
          {emergencyAlerts.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl border border-gray-100 dark:border-gray-700 text-center">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
              <p className="text-gray-900 dark:text-white font-medium">All Clear</p>
              <p className="text-gray-500 dark:text-gray-400 text-sm">No active emergencies reported.</p>
            </div>
          ) : (
            emergencyAlerts.map(alert => (
              <div 
                key={alert.id} 
                className={cn(
                  "bg-white dark:bg-gray-800 p-4 rounded-xl border shadow-sm transition-all animate-in slide-in-from-left-2",
                  alert.status === 'active' ? "border-red-200 dark:border-red-900 shadow-red-100 dark:shadow-none border-l-4 border-l-red-500" : "border-gray-100 dark:border-gray-700 opacity-75"
                )}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-900 dark:text-white">{alert.patientName}</h3>
                  <span className={cn(
                    "text-xs font-bold px-2 py-1 rounded uppercase",
                    alert.status === 'active' ? "bg-red-100 text-red-600" : "bg-gray-100 text-gray-600"
                  )}>
                    {alert.status}
                  </span>
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg mb-4 text-sm">
                   <div className="flex justify-between mb-1">
                     <span className="text-gray-500 dark:text-gray-400">Assigned To:</span>
                     <span className="font-medium text-gray-900 dark:text-white">{alert.assignedDoctorName}</span>
                   </div>
                   <div className="flex justify-between">
                     <span className="text-gray-500 dark:text-gray-400">ETA:</span>
                     <span className="font-medium text-blue-600 dark:text-blue-400">
                        {alert.eta === 'Calculating...' ? 'Calculating...' : alert.eta}
                     </span>
                   </div>
                </div>

                <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1 mb-4">
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {new Date(alert.timestamp).toLocaleTimeString()}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {alert.location}
                  </p>
                </div>
                {alert.status === 'active' && (
                  <button 
                    onClick={() => resolveEmergency(alert.id)}
                    className="w-full py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
                  >
                    Mark Resolved
                  </button>
                )}
              </div>
            ))
          )}
        </div>
        {/* Map Placeholder */}
        <div className="lg:col-span-2 bg-gray-100 dark:bg-gray-800 rounded-3xl overflow-hidden relative min-h-[400px] border border-gray-200 dark:border-gray-700 group">
           <img 
             src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" 
             alt="Map"
             className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-500"
           />
           <div className="absolute inset-0 bg-blue-900/10" />
           {emergencyAlerts.filter(a => a.status === 'active').map((alert, i) => (
             <div 
               key={alert.id}
               className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
               style={{ marginLeft: i * 40, marginTop: i * 20 }}
             >
               <div className="relative">
                 <div className="w-4 h-4 bg-red-600 rounded-full animate-ping absolute inset-0" />
                 <div className="w-4 h-4 bg-red-600 rounded-full border-2 border-white shadow-lg relative z-10" />
                 <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-900 px-2 py-1 rounded shadow text-xs font-bold whitespace-nowrap">
                    {alert.patientName}
                 </div>
               </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Emergency;
