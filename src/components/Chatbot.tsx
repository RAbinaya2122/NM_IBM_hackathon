import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, AlertTriangle, Globe, Calendar, Clock, Check, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  isEmergency?: boolean;
  options?: { label: string; value: string }[];
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { doctors, bookAppointment, user } = useStore();

  // Booking State Machine
  const [bookingState, setBookingState] = useState<'idle' | 'selecting_doctor' | 'selecting_time' | 'entering_phone'>('idle');
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        id: 'init',
        text: "Greetings! I am MediBot 3000. 🤖 I can assist with appointments, health queries, or emergencies. How may I serve you today?",
        sender: 'bot',
        timestamp: new Date(),
        options: [
          { label: "Book Appointment", value: "book" },
          { label: "Emergency", value: "emergency" },
          { label: "Find Doctor", value: "find doctor" }
        ]
      }]);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (textOverride?: string) => {
    const text = textOverride || input;
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: text,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      processResponse(text);
    }, 800);
  };

  const processResponse = (text: string) => {
    const lowerText = text.toLowerCase();

    // 1. Booking Flow
    if (bookingState === 'selecting_doctor') {
      const doctor = doctors.find(d => d.name.toLowerCase().includes(lowerText) || d.specialty.toLowerCase().includes(lowerText));
      if (doctor) {
        setSelectedDocId(doctor.id);
        setBookingState('selecting_time');
        const slots = doctor.availability || [];
        addBotMessage(`Excellent choice. Dr. ${doctor.name} is available at these times:`, 
          slots.map(s => ({ label: s, value: s }))
        );
      } else {
        addBotMessage("I could not locate that specialist. Please try typing the name again or say 'cancel'.");
      }
      return;
    }

    if (bookingState === 'selecting_time') {
      if (lowerText === 'cancel') {
        resetBooking();
        return;
      }
      setSelectedTimeSlot(text);
      setBookingState('entering_phone');
      addBotMessage("Understood. Please enter your mobile number to finalize the reservation.");
      return;
    }

    if (bookingState === 'entering_phone') {
      const phone = text;
      const doctor = doctors.find(d => d.id === selectedDocId);
      
      if (doctor && selectedTimeSlot) {
        const result = bookAppointment({
          doctorId: doctor.id,
          doctorName: doctor.name,
          date: new Date().toISOString().split('T')[0],
          time: selectedTimeSlot,
          type: 'video',
          phone: phone,
          notes: 'Booked via Chatbot'
        });

        if (result.success) {
          addBotMessage(`✅ Appointment Confirmed! Dr. ${doctor.name} at ${selectedTimeSlot}. An SMS reminder has been dispatched to ${phone}.`);
        } else {
          addBotMessage(`❌ Processing failed: ${result.message}`);
        }
      }
      resetBooking();
      return;
    }

    // 2. Intent Detection
    if (lowerText.includes('book') || lowerText.includes('appointment')) {
      setBookingState('selecting_doctor');
      const availableDocs = doctors.filter(d => d.status === 'approved').slice(0, 3);
      addBotMessage("Affirmative. Which specialist do you require?", 
        availableDocs.map(d => ({ label: d.name, value: d.name }))
      );
    } 
    else if (lowerText.includes('emergency') || lowerText.includes('help') || lowerText.includes('sos')) {
      addBotMessage("🚨 CRITICAL ALERT DETECTED. Activate the SOS protocol immediately!", [], true);
    }
    else if (lowerText.includes('hello') || lowerText.includes('hi')) {
      addBotMessage("Hello! I am ready to assist. Try asking to 'Book Appointment' or 'Find Doctor'.");
    }
    else {
      addBotMessage("I am processing your input... I can help you book an appointment. Just say 'Book Appointment'!");
    }
  };

  const addBotMessage = (text: string, options?: { label: string; value: string }[], isEmergency = false) => {
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      text,
      sender: 'bot',
      timestamp: new Date(),
      options,
      isEmergency
    }]);
  };

  const resetBooking = () => {
    setBookingState('idle');
    setSelectedDocId(null);
    setSelectedTimeSlot(null);
    addBotMessage("Booking sequence cancelled. How else may I assist?");
  };

  const handleOptionClick = (value: string) => {
    handleSend(value);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.8, rotateX: 10 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 50, scale: 0.8 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-4 w-80 md:w-96 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50 flex flex-col font-sans"
            style={{ maxHeight: '600px', height: '500px' }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 flex items-center justify-between text-white shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30">
                  <img 
                    src={`https://api.dicebear.com/7.x/bottts/svg?seed=MediBot&backgroundColor=transparent`} 
                    alt="Bot" 
                    className="w-8 h-8"
                  />
                </div>
                <div>
                  <span className="font-bold block leading-none text-lg">MediBot 3000</span>
                  <span className="text-[10px] opacity-80 uppercase tracking-wider font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"/> Online
                  </span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-full transition-colors"><X className="w-5 h-5" /></button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900/50 scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-gray-700">
              {messages.map((msg) => (
                <motion.div 
                  key={msg.id} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-2"
                >
                  <div className={cn(
                    "max-w-[85%] p-3.5 rounded-2xl text-sm shadow-sm leading-relaxed relative",
                    msg.sender === 'user' 
                      ? "bg-blue-600 text-white ml-auto rounded-br-sm" 
                      : "bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-gray-800 dark:text-gray-200 mr-auto rounded-bl-sm"
                  )}>
                    {msg.sender === 'bot' && (
                      <div className="absolute -left-2 top-0 w-2 h-2 bg-white dark:bg-gray-800 [clip-path:polygon(100%_0,0_0,100%_100%)]" />
                    )}
                    {msg.sender === 'user' && (
                      <div className="absolute -right-2 top-0 w-2 h-2 bg-blue-600 [clip-path:polygon(0_0,100%_0,0_100%)]" />
                    )}
                    {msg.text}
                  </div>
                  
                  {/* Options Chips */}
                  {msg.options && (
                    <div className="flex flex-wrap gap-2 ml-2">
                      {msg.options.map(opt => (
                        <motion.button
                          key={opt.value}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleOptionClick(opt.value)}
                          className="text-xs bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-full border border-blue-100 dark:border-blue-900 shadow-sm hover:shadow-md transition-all font-medium"
                        >
                          {opt.label}
                        </motion.button>
                      ))}
                    </div>
                  )}

                  {/* Emergency Button */}
                  {msg.isEmergency && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      onClick={() => { setIsOpen(false); navigate('/emergency'); }}
                      className="bg-red-500 text-white px-6 py-3 rounded-xl text-sm font-bold animate-pulse hover:bg-red-600 shadow-lg shadow-red-200 dark:shadow-none mx-auto block w-full max-w-[80%]"
                    >
                      🚨 TRIGGER SOS NOW
                    </motion.button>
                  )}
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-700/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white placeholder-gray-400"
              />
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleSend()} 
                className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 dark:shadow-none"
              >
                <Send className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 p-0 w-16 h-16 bg-blue-600 text-white rounded-full shadow-2xl hover:bg-blue-700 transition-all z-50 flex items-center justify-center overflow-hidden border-4 border-white dark:border-gray-800"
      >
        <img 
          src={`https://api.dicebear.com/7.x/bottts/svg?seed=MediBot&backgroundColor=transparent`} 
          alt="Bot" 
          className="w-12 h-12"
        />
        {/* Notification Dot */}
        {!isOpen && (
          <span className="absolute top-3 right-3 w-3 h-3 bg-red-500 rounded-full border-2 border-white dark:border-gray-800" />
        )}
      </motion.button>
    </>
  );
};

export default Chatbot;
