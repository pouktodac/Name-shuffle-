import React from 'react';
import { MapPin, Calendar, Music, Gift, Clock, Shuffle } from 'lucide-react';

const EventInfo: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
      {/* Location Card */}
      <div className="glass-panel p-6 rounded-2xl border-l-4 border-pink-500 shadow-lg hover:shadow-pink-500/20 transition-all">
        <h3 className="text-xl font-bold mb-4 flex items-center text-pink-400 font-serif">
          <MapPin className="w-5 h-5 mr-2" />
          Location
        </h3>
        <p className="text-lg font-semibold text-white">Thai Angel Bar & Buds</p>
        <p className="text-slate-400">Sukhumvit 48 Branch</p>
        <div className="mt-4 text-sm text-slate-500 flex items-center">
          <Clock className="w-4 h-4 mr-2" />
          <span>Open late for the party!</span>
        </div>
      </div>

      {/* Event Details Card */}
      <div className="glass-panel p-6 rounded-2xl border-l-4 border-green-500 shadow-lg hover:shadow-green-500/20 transition-all">
        <h3 className="text-xl font-bold mb-4 flex items-center text-green-400 font-serif">
          <Calendar className="w-5 h-5 mr-2" />
          Event Schedule
        </h3>
        <div className="space-y-4">
          <div className="flex items-start">
            <span className="bg-slate-700/50 p-1.5 rounded-lg mr-3 min-w-[3.5rem] text-center border border-slate-600">
              <span className="text-amber-400 font-bold text-lg">22</span>
              <div className="text-[10px] text-slate-400 uppercase leading-none mt-1">Dec</div>
            </span>
            <div>
              <p className="text-white font-semibold flex items-center">
                Matching Day
                <Shuffle className="w-3 h-3 ml-2 text-amber-400" />
              </p>
              <p className="text-sm text-slate-400">Online Name Shuffle</p>
            </div>
          </div>

          <div className="flex items-start">
            <span className="bg-red-900/30 p-1.5 rounded-lg mr-3 min-w-[3.5rem] text-center border border-red-500/30">
              <span className="text-red-400 font-bold text-lg">25</span>
              <div className="text-[10px] text-red-200/70 uppercase leading-none mt-1">Dec</div>
            </span>
            <div>
              <p className="text-white font-semibold">Christmas Party!</p>
              <p className="text-sm text-slate-400">Live Music, DJ, Fun Games</p>
            </div>
          </div>
          
          <div className="pt-2 border-t border-slate-700/50 flex items-center text-xs text-slate-400">
             <Gift className="w-4 h-4 text-yellow-400 mr-2" />
             <span>Free Entry • Secret Santa Exchange</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventInfo;