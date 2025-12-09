import React from 'react';
import { UserStatus } from '../types';
import { Activity, ArrowDown, ArrowUp, Zap, Clock } from 'lucide-react';

interface DataUsageProps {
    status: UserStatus;
}

const DataUsage: React.FC<DataUsageProps> = ({ status }) => {
    const limit = status.dataLimit > 0 ? status.dataLimit : 1; 
    const used = status.dataUsed;
    const percentage = Math.min(100, (used / limit) * 100);
    const radius = 80;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    const formatBytes = (bytes: number) => {
        if (bytes === 0) return '0 B';
        const k = 1000;
        const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    return (
        <div className="p-6 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-white mb-8 text-center flex items-center justify-center gap-2">
                <Activity className="text-cyan-400" />
                Live Usage
            </h2>

            {/* Main Circular Progress */}
            <div className="relative w-64 h-64 mx-auto mb-8">
                <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-full"></div>
                <svg className="w-full h-full transform -rotate-90 drop-shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                    <circle cx="50%" cy="50%" r={radius} fill="transparent" stroke="#0f172a" strokeWidth="16" />
                    <circle cx="50%" cy="50%" r={radius} fill="transparent" stroke="#1e293b" strokeWidth="16" strokeLinecap="round" />
                    <circle
                        cx="50%"
                        cy="50%"
                        r={radius}
                        fill="transparent"
                        stroke={percentage > 90 ? '#ef4444' : '#06b6d4'}
                        strokeWidth="16"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Used</span>
                    <span className="text-4xl font-black text-white font-mono tracking-tighter">{percentage.toFixed(1)}%</span>
                    <span className="text-xs text-slate-500 mt-2 font-mono bg-slate-800 px-2 py-1 rounded">{formatBytes(used)}</span>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-[#0f172a] p-4 rounded-2xl border border-white/5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-green-500/5 rounded-bl-full group-hover:bg-green-500/10 transition-colors"></div>
                    <div className="flex items-center gap-2 mb-2 text-green-400">
                        <ArrowDown size={16} />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Download</span>
                    </div>
                    <p className="text-xl font-mono text-white relative z-10">{formatBytes(used * 0.85)}</p>
                </div>
                <div className="bg-[#0f172a] p-4 rounded-2xl border border-white/5 relative overflow-hidden group">
                     <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-500/5 rounded-bl-full group-hover:bg-yellow-500/10 transition-colors"></div>
                    <div className="flex items-center gap-2 mb-2 text-yellow-400">
                        <ArrowUp size={16} />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Upload</span>
                    </div>
                    <p className="text-xl font-mono text-white relative z-10">{formatBytes(used * 0.15)}</p>
                </div>
            </div>

            <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-5 rounded-2xl border border-white/10 shadow-lg">
                <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-purple-500/20 p-2 rounded-lg text-purple-400">
                            <Zap size={18} />
                        </div>
                        <div>
                            <p className="text-xs text-slate-400 uppercase font-bold">Plan Limit</p>
                            <p className="text-white font-bold text-sm">{status.dataLimit > 0 ? formatBytes(status.dataLimit) : 'Unlimited'}</p>
                        </div>
                    </div>
                    <div className={`px-3 py-1 rounded-lg text-xs font-bold border ${status.isPremium ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-slate-700/50 border-slate-600 text-slate-400'}`}>
                        {status.isPremium ? 'ACTIVE' : 'FREE'}
                    </div>
                </div>
                
                <div className="flex items-center gap-2 text-[10px] text-slate-500 justify-center">
                    <Clock size={12} />
                    <span>Auto-refreshes every 5 mins via Outline Manager</span>
                </div>
            </div>
        </div>
    );
};

export default DataUsage;