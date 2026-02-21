import React from 'react';
import { Clock, Activity, MessageSquare, Radio } from 'lucide-react';

const DailyStatsCard = () => {
  return (
    <div className="bg-white rounded-[2rem] p-6 shadow-2xl max-w-md w-full mx-auto border border-gray-100 relative overflow-hidden">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold text-gray-900">Daily Statistics</h3>
          <p className="text-gray-400 text-sm">Real-time health pulse</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-500">
          <Activity className="w-5 h-5" />
        </div>
      </div>

      <div className="space-y-4 mb-8">
        {/* Wait Time */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <Clock className="w-5 h-5" />
            </div>
            <span className="font-semibold text-gray-900">Wait Time</span>
          </div>
          <span className="text-gray-500 font-medium">12 mins</span>
        </div>

        {/* Next Slot */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-green-500 flex items-center justify-center text-white shadow-lg shadow-green-200">
              <Activity className="w-5 h-5" />
            </div>
            <span className="font-semibold text-gray-900">Next Slot</span>
          </div>
          <span className="text-gray-500 font-medium">10:30 AM</span>
        </div>

        {/* Reviews */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-orange-400 flex items-center justify-center text-white shadow-lg shadow-orange-200">
              <MessageSquare className="w-5 h-5" />
            </div>
            <span className="font-semibold text-gray-900">Reviews</span>
          </div>
          <span className="text-gray-500 font-medium">98%</span>
        </div>
      </div>

      {/* Emergency Alert */}
      <div className="bg-gray-900 rounded-2xl p-4 flex items-center justify-between text-white relative overflow-hidden group">
        <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-10 transition-opacity" />
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">
            <Activity className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <p className="text-xs text-gray-400">Emergency Alert</p>
            <p className="font-bold">Protocol Active</p>
          </div>
        </div>
        <button className="relative z-10 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
          <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
          LIVE TRACKING
        </button>
      </div>
    </div>
  );
};

export default DailyStatsCard;
