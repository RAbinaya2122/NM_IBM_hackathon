import React, { useState, useEffect, useRef } from 'react';
import { 
  X, Mic, MicOff, Video, VideoOff, PhoneOff, 
  MonitorUp, MessageSquare, Settings, Users, 
  FileText, Activity, ChevronLeft, ChevronRight,
  Maximize2, Minimize2, MoreHorizontal, Signal,
  CheckCircle, Star, ThumbsUp, Camera, Wifi
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import { useStore } from '../context/StoreContext';

interface VideoCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctorName: string;
  appointmentId: string | null;
}

const VideoCallModal: React.FC<VideoCallModalProps> = ({ isOpen, onClose, doctorName, appointmentId }) => {
  const { user, medicalRecords, completeAppointment, addNotification } = useStore();
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [duration, setDuration] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // CHANGED: Open by default
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isCallEnded, setIsCallEnded] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null); // Floating video (Self)
  const backgroundVideoRef = useRef<HTMLVideoElement>(null); // Background video (Doctor/Blur)
  const streamRef = useRef<MediaStream | null>(null);

  // Filter records for the current user (patient)
  const myRecords = medicalRecords.filter(r => r.patientId === user?.id);

  // Timer Effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isOpen && !isCallEnded) {
      interval = setInterval(() => setDuration(d => d + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isOpen, isCallEnded]);

  // Camera Logic
  useEffect(() => {
    const startCamera = async () => {
      if (isOpen && !isCallEnded && !isVideoOff) {
        try {
          setCameraError(false);
          const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
          streamRef.current = stream;
          
          // Attach stream to floating video (Self)
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
          
          // CHANGED: Attach SAME stream to background video (Doctor placeholder)
          // This ensures your live feed is shown on both sides
          if (backgroundVideoRef.current) {
            backgroundVideoRef.current.srcObject = stream;
          }

        } catch (err) {
          console.warn("Error accessing camera:", err);
          setCameraError(true);
          if ((err as any).name === 'NotAllowedError' || (err as any).name === 'NotFoundError') {
             addNotification("Camera access denied or not found. Switching to audio-only.", "warning");
          }
        }
      } else {
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
          streamRef.current = null;
        }
      }
    };

    startCamera();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [isOpen, isCallEnded, isVideoOff]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(e => console.log(e));
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(e => console.log(e));
        setIsFullscreen(false);
      }
    }
  };

  const handleEndCall = () => {
    setIsCallEnded(true);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
  };

  const handleCloseSummary = () => {
    if (appointmentId) {
      completeAppointment(appointmentId);
    }
    setIsCallEnded(false);
    setDuration(0);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="fixed inset-0 z-[100] bg-gray-900 flex flex-col overflow-hidden font-sans"
      >
        {isCallEnded ? (
          // CALL ENDED SUMMARY SCREEN
          <div className="flex-1 flex items-center justify-center bg-gray-900 p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white dark:bg-gray-800 rounded-3xl p-8 max-w-md w-full text-center shadow-2xl border border-gray-700"
            >
              <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-200 dark:shadow-none">
                <CheckCircle className="w-10 h-10" />
              </div>
              
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Consultation Completed</h2>
              <p className="text-gray-500 dark:text-gray-400 mb-6">Thank you for using MediCare. Your appointment has been marked as completed.</p>
              
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-4 mb-8">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-500 dark:text-gray-400">Duration</span>
                  <span className="font-bold text-gray-900 dark:text-white">{formatTime(duration)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Doctor</span>
                  <span className="font-bold text-gray-900 dark:text-white">{doctorName}</span>
                </div>
              </div>

              <div className="flex justify-center gap-2 mb-8">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-8 h-8 text-yellow-400 fill-current cursor-pointer hover:scale-110 transition-transform" />
                ))}
              </div>

              <button 
                onClick={handleCloseSummary}
                className="w-full py-3.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 dark:shadow-none"
              >
                Return to Dashboard
              </button>
            </motion.div>
          </div>
        ) : (
          // ACTIVE CALL SCREEN
          <>
            {/* Top Bar */}
            <div className="absolute top-0 left-0 right-0 z-20 p-4 flex justify-between items-center bg-gradient-to-b from-black/70 to-transparent">
              <div className="flex items-center gap-3 text-white">
                <div className="bg-gray-700/50 p-2 rounded-lg backdrop-blur-md animate-pulse">
                  <Signal className="w-4 h-4 text-green-400" />
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-none flex items-center gap-2">
                    {doctorName}
                    <span className="px-2 py-0.5 bg-red-500/80 rounded text-[10px] font-bold uppercase tracking-wider animate-pulse">Live</span>
                  </h3>
                  <p className="text-xs text-gray-300 opacity-80 mt-1 flex items-center gap-2">
                    <Wifi className="w-3 h-3" /> HD Quality • {formatTime(duration)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                 <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 bg-gray-800/50 hover:bg-gray-700/50 text-white rounded-lg backdrop-blur-sm transition-colors">
                   {isSidebarOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                 </button>
                 <button onClick={toggleFullscreen} className="p-2 bg-gray-800/50 hover:bg-gray-700/50 text-white rounded-lg backdrop-blur-sm transition-colors">
                   {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
                 </button>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex relative">
              
              {/* MAIN VIDEO AREA (Doctor Slot - Now showing LIVE FEED) */}
              <div className="flex-1 relative bg-black flex items-center justify-center overflow-hidden">
                {/* Live Webcam Feed - Blurred */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1 }}
                  className="absolute inset-0 w-full h-full"
                >
                  {!isVideoOff && !cameraError ? (
                    <video 
                      ref={backgroundVideoRef}
                      autoPlay 
                      muted 
                      playsInline
                      // Kept blur-lg as requested, but now it's the live video
                      className="w-full h-full object-cover transform scale-x-[-1] filter blur-lg scale-105" 
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                      <Users className="w-24 h-24 text-gray-700" />
                    </div>
                  )}
                  
                  {/* Overlay Gradient for better text visibility */}
                  <div className="absolute inset-0 bg-black/20" />
                  
                  {/* Audio Waveform Animation (Fake) */}
                  <div className="absolute bottom-32 left-1/2 -translate-x-1/2 flex items-end gap-1 h-12">
                    {[...Array(10)].map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: [10, 40, 10] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.1 }}
                        className="w-2 bg-white/50 rounded-full"
                      />
                    ))}
                  </div>
                </motion.div>

                {/* Center Status (if connecting) */}
                {duration < 2 && (
                  <div className="absolute inset-0 bg-black/80 z-50 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />
                    <p className="text-white font-medium">Establishing Secure Connection...</p>
                  </div>
                )}
              </div>

              {/* FLOATING USER WEBCAM (Live - Clear) */}
              <motion.div 
                drag
                dragConstraints={{ left: 0, right: 300, top: 0, bottom: 300 }}
                className="absolute bottom-24 right-6 w-64 aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 z-30 cursor-move group"
              >
                {!isVideoOff && !cameraError ? (
                  <>
                    <video 
                      ref={videoRef}
                      autoPlay 
                      muted 
                      playsInline
                      className="w-full h-full object-cover transform scale-x-[-1]" 
                    />
                    <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-1 rounded text-[10px] font-medium text-white backdrop-blur-sm flex items-center gap-1">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> You
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 bg-gray-800">
                    <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center mb-2">
                      {cameraError ? <Camera className="w-5 h-5 text-red-400" /> : <VideoOff className="w-5 h-5" />}
                    </div>
                    <span className="text-[10px] text-gray-400">{cameraError ? "Unavailable" : "Camera Off"}</span>
                  </div>
                )}
                
                {/* Mute Indicator */}
                {isMuted && (
                  <div className="absolute top-2 right-2 bg-red-500/90 p-1.5 rounded-full">
                    <MicOff className="w-3 h-3 text-white" />
                  </div>
                )}
              </motion.div>

              {/* LEFT SIDEBAR - Patient Info (VISIBLE BY DEFAULT) */}
              <AnimatePresence>
                {isSidebarOpen && (
                  <motion.div 
                    initial={{ x: -320, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -320, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="absolute left-0 top-20 bottom-24 w-80 bg-gray-900/90 border-r border-gray-800 flex flex-col z-20 backdrop-blur-xl shadow-2xl rounded-r-2xl"
                  >
                    {/* Patient Details */}
                    <div className="p-4 border-b border-gray-800">
                      <h4 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Users className="w-3 h-3" /> Patient Profile
                      </h4>
                      <div className="bg-gray-800/50 rounded-xl p-3 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400 text-sm">Name</span>
                          <span className="text-white font-medium text-sm">{user?.name}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400 text-sm">Blood Group</span>
                          <span className="text-red-400 font-bold text-sm bg-red-400/10 px-2 py-0.5 rounded">{user?.bloodGroup || 'N/A'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Medical Records List */}
                    <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                      <h4 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
                        <FileText className="w-3 h-3" /> Medical History
                      </h4>
                      
                      <div className="space-y-3">
                        {myRecords.length > 0 ? myRecords.map(record => (
                          <div key={record.id} className="bg-gray-800/40 hover:bg-gray-800/80 p-3 rounded-xl border border-gray-700/50 transition-colors cursor-pointer group">
                            <div className="flex items-start justify-between mb-1">
                              <span className={cn(
                                "text-[10px] font-bold px-1.5 py-0.5 rounded uppercase",
                                record.type === 'prescription' ? "bg-blue-500/20 text-blue-400" :
                                record.type === 'lab_report' ? "bg-purple-500/20 text-purple-400" : "bg-green-500/20 text-green-400"
                              )}>
                                {record.type.replace('_', ' ')}
                              </span>
                              <span className="text-[10px] text-gray-500">{record.date}</span>
                            </div>
                            <p className="text-gray-200 text-sm font-medium line-clamp-1 group-hover:text-white">{record.title}</p>
                          </div>
                        )) : (
                          <div className="text-center py-8 text-gray-600 text-sm">
                            No records found.
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* BOTTOM CONTROLS BAR */}
            <div className="h-24 bg-gray-900 border-t border-gray-800 flex items-center justify-center gap-4 px-4 relative z-30">
              
              {/* Center Controls */}
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsMuted(!isMuted)}
                  className={cn(
                    "p-4 rounded-full transition-all duration-200 flex items-center justify-center transform hover:scale-110",
                    isMuted 
                      ? "bg-red-500 text-white shadow-lg shadow-red-500/30" 
                      : "bg-gray-800 text-white hover:bg-gray-700 border border-gray-700"
                  )}
                >
                  {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                </button>
                
                <button 
                  onClick={() => setIsVideoOff(!isVideoOff)}
                  className={cn(
                    "p-4 rounded-full transition-all duration-200 flex items-center justify-center transform hover:scale-110",
                    isVideoOff 
                      ? "bg-red-500 text-white shadow-lg shadow-red-500/30" 
                      : "bg-gray-800 text-white hover:bg-gray-700 border border-gray-700"
                  )}
                >
                  {isVideoOff ? <VideoOff className="w-6 h-6" /> : <Video className="w-6 h-6" />}
                </button>

                <button className="p-4 rounded-full bg-gray-800 text-white hover:bg-gray-700 border border-gray-700 transition-all hidden sm:flex transform hover:scale-110">
                  <MonitorUp className="w-6 h-6" />
                </button>

                <button className="p-4 rounded-full bg-gray-800 text-white hover:bg-gray-700 border border-gray-700 transition-all hidden sm:flex transform hover:scale-110">
                  <MessageSquare className="w-6 h-6" />
                </button>

                <div className="w-px h-10 bg-gray-700 mx-2" />

                <button 
                  onClick={handleEndCall}
                  className="px-8 py-4 rounded-full bg-red-600 text-white hover:bg-red-700 font-bold tracking-wide shadow-xl shadow-red-900/40 flex items-center gap-2 transform active:scale-95 transition-all hover:scale-105"
                >
                  <PhoneOff className="w-6 h-6" />
                  <span className="hidden sm:inline">End Call</span>
                </button>
              </div>
            </div>
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default VideoCallModal;
