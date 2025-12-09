import React from 'react';
import { ServerRegion } from '../types';
import { Signal, Wifi, Lock } from 'lucide-react';

interface ServerCardProps {
  region: ServerRegion;
  flag: string;
  isPremium: boolean;
  onSelect: (region: ServerRegion) => void;
  latency?: string;
}

const ServerCard: React.FC<ServerCardProps> = ({ region, flag, isPremium, onSelect, latency = '45ms' }) => {
  return (
    <button 
      onClick={() => onSelect(region)}
      className="w-full bg-white/5 hover:bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 shadow-xl transition-all active:scale-95 group relative overflow-hidden"
    >
      {/* Glow Effect */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-cyan-500/20 transition-all"></div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="bg-slate-900/50 p-3 rounded-xl border border-white/5 text-2xl shadow-inner relative">
            {flag}
            {isPremium && (
                <div className="absolute -top-1 -right-1 bg-yellow-500 rounded-full p-0.5 border border-black">
                    <Lock size={8} className="text-black" />
                </div>
            )}
          </div>
          <div className="text-left">
            <h3 className="font-bold text-lg text-white tracking-wide">{region} Server</h3>
            <div className="flex items-center space-x-2">
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${isPremium ? 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 text-yellow-400 border border-yellow-500/30' : 'bg-white/10 text-slate-400 border border-white/10'}`}>
                {isPremium ? 'Premium Key' : 'Free Tier'}
              </span>
              <span className="text-[10px] text-green-400 flex items-center">
                <Signal size={10} className="mr-1" />
                {latency}
              </span>
            </div>
          </div>
        </div>
        
        <div className="bg-cyan-500/20 p-2 rounded-full text-cyan-400 border border-cyan-500/30 group-hover:bg-cyan-500 group-hover:text-black transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)]">
           <Wifi size={20} />
        </div>
      </div>
    </button>
  );
};

export default ServerCard;