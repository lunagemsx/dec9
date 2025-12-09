import React, { useState, useEffect } from 'react';
import { ServerRegion, UserStatus, TabType } from './types';
import ServerCard from './components/ServerCard';
import PremiumShop from './components/PremiumShop';
import DataUsage from './components/DataUsage';
import { Zap, Crown, User, Home, Activity, Copy, X, ExternalLink, Loader2, WifiOff } from 'lucide-react';

// ⚠️ အရေးကြီးသည် - Ngrok ပြန်ဖွင့်တိုင်း ဒီ Link ကို အမြဲလာပြောင်းပြီးမှ Build လုပ်ပါ
export const API_URL = "https://transelementary-michelle-numerous.ngrok-free.dev"; 

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [selectedRegion, setSelectedRegion] = useState<ServerRegion | null>(null);
  const [loading, setLoading] = useState(true);
  const [connectionError, setConnectionError] = useState(false);
  
  const [userStatus, setUserStatus] = useState<UserStatus>({
    isPremium: false,
    dataLimit: 0,
    dataUsed: 0,
    referralCount: 0,
    userId: 0
  });

  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval>;

    const initApp = async () => {
      if ((window as any).Telegram?.WebApp) {
        const tg = (window as any).Telegram.WebApp;
        tg.ready();
        tg.expand();
        tg.setHeaderColor('#000000');
        tg.setBackgroundColor('#000000');
        
        const uid = tg.initDataUnsafe?.user?.id;
        
        if (uid) {
            setUserStatus(prev => ({ ...prev, userId: uid }));
            await fetchStatus(uid);
            intervalId = setInterval(() => {
                fetchStatus(uid);
            }, 5000);
        } else {
            setLoading(false);
        }
      } else {
          // For testing in browser without Telegram
          setLoading(false);
      }
    };

    initApp();
    return () => clearInterval(intervalId);
  }, []);

  const fetchStatus = async (uid: number) => {
      try {
          const res = await fetch(`${API_URL}/api/user-status?user_id=${uid}`);
          if (res.ok) {
              const data = await res.json();
              setUserStatus(prev => ({
                  ...prev,
                  isPremium: data.isPremium || false, // Ensure this matches FastAPI response key
                  dataLimit: data.dataLimit || prev.dataLimit,
                  dataUsed: data.dataUsed || 0,
                  referralCount: data.referralCount || prev.referralCount
              }));
              setConnectionError(false);
          } else {
              setConnectionError(true);
          }
      } catch (e) {
          console.error("Polling error:", e);
          setConnectionError(true);
      } finally {
          setLoading(false);
      }
  };

  const handleServerSelect = (region: ServerRegion) => {
    setSelectedRegion(region);
  };

  const getKey = (region: string) => {
      const baseKey = "ss://Y2hhY2hhMjAtaWV0Zi1wb2x5MTMwNTpleGFtcGxlcGFzc3dvcmQ@127.0.0.1:8080/?outline=1";
      const planType = userStatus.isPremium ? 'Premium' : 'Free';
      const keyName = `Telegram@ffymoodn ${region} ${planType} key`;
      return `${baseKey}#${encodeURIComponent(keyName)}`;
  };

  const copyToClipboard = () => {
      if(!selectedRegion) return;
      const key = getKey(selectedRegion);
      navigator.clipboard.writeText(key);
      const tg = (window as any).Telegram?.WebApp;
      tg?.showPopup({
          title: 'Key Copied',
          message: 'Access Key has been copied to clipboard.',
          buttons: [{type: 'ok'}]
      });
  };

  const openApp = (scheme: string) => {
      if(!selectedRegion) return;
      const key = getKey(selectedRegion);
      
      if (scheme === 'outline') {
          window.location.href = `outline://${key.replace('ss://', '')}`;
          setTimeout(() => {
               window.open('https://getoutline.org/get-started/', '_blank');
          }, 1500);
      } else if (scheme === 'hiddify') {
          window.location.href = `hiddify://import/${encodeURIComponent(key)}`;
      }
  };

  if (loading) {
      return (
          <div className="min-h-screen bg-black flex items-center justify-center text-cyan-400">
              <Loader2 className="animate-spin" size={40} />
          </div>
      );
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-cyan-500/30">
      
      {/* Connection Error Banner */}
      {connectionError && (
          <div className="bg-red-500/90 text-white text-[10px] py-1 px-4 text-center font-bold fixed top-0 w-full z-[60] backdrop-blur-sm animate-pulse flex flex-col items-center justify-center">
              <div className="flex items-center gap-2">
                 <WifiOff size={12} />
                 <span>Cannot connect to Server.</span>
              </div>
              <span className="opacity-75 font-mono">Checking: {API_URL}</span>
          </div>
      )}

      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/10 blur-[100px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-900/10 blur-[100px] rounded-full"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
          
          {/* Header */}
          <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-xl border-b border-white/5 px-5 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-tr from-cyan-500 to-blue-600 p-2 rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                <Zap size={20} className="text-white fill-current" />
              </div>
              <div>
                <h1 className="font-bold text-lg leading-none tracking-tight">Outline VPN</h1>
                <p className={`text-[10px] font-bold tracking-[0.2em] mt-1 ${userStatus.isPremium ? 'text-yellow-400' : 'text-cyan-400'}`}>
                    {userStatus.isPremium ? 'VIP MEMBER' : 'FREE ACCESS'}
                </p>
              </div>
            </div>
            {userStatus.isPremium && <Crown className="text-yellow-400 animate-pulse" size={24} />}
          </header>

          <main className="container mx-auto max-w-lg pb-24">
            
            {/* Connection Modal */}
            {selectedRegion && (
                <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <div className="bg-[#0f172a] border border-white/10 w-full max-w-md rounded-3xl p-6 shadow-2xl relative">
                        <button 
                            onClick={() => setSelectedRegion(null)}
                            className="absolute top-4 right-4 bg-white/5 hover:bg-white/10 p-2 rounded-full transition-colors"
                        >
                            <X size={20} className="text-slate-400" />
                        </button>

                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-full mx-auto flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(6,182,212,0.5)]">
                                <Zap size={32} className="text-white fill-current" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Connect {selectedRegion}</h3>
                            <p className="text-slate-400 text-sm mt-1">Select an app to connect securely</p>
                        </div>

                        <div className="space-y-3">
                            <button onClick={() => openApp('hiddify')} className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl transition-all group">
                                <div className="flex items-center gap-3">
                                    <div className="bg-orange-500/20 p-2 rounded-lg text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                                        <ExternalLink size={20} />
                                    </div>
                                    <div className="text-left">
                                        <span className="block font-bold text-white">Open Hiddify</span>
                                        <span className="text-xs text-slate-500">Recommended for Best Speed</span>
                                    </div>
                                </div>
                            </button>

                            <button onClick={() => openApp('outline')} className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl transition-all group">
                                <div className="flex items-center gap-3">
                                    <div className="bg-slate-500/20 p-2 rounded-lg text-slate-400 group-hover:bg-slate-500 group-hover:text-white transition-colors">
                                        <ExternalLink size={20} />
                                    </div>
                                    <div className="text-left">
                                        <span className="block font-bold text-white">Open Outline</span>
                                        <span className="text-xs text-slate-500">Official Client</span>
                                    </div>
                                </div>
                            </button>

                            <button onClick={copyToClipboard} className="w-full flex items-center justify-between p-4 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 rounded-2xl transition-all group mt-4">
                                <div className="flex items-center gap-3">
                                    <div className="text-cyan-400">
                                        <Copy size={20} />
                                    </div>
                                    <span className="font-bold text-cyan-400">Copy Access Key</span>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'home' && (
              <div className="p-5 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 to-purple-900 p-6 border border-white/10 shadow-2xl">
                     <div className="relative z-10">
                         <h2 className="text-2xl font-bold mb-1">Welcome Back</h2>
                         <p className="text-indigo-200 text-sm mb-4">Secure your connection instantly.</p>
                         <div className="flex items-center gap-2">
                             <div className={`h-2 w-2 rounded-full ${userStatus.isPremium ? 'bg-yellow-400 shadow-[0_0_10px_#facc15]' : 'bg-slate-400'}`}></div>
                             <span className={`text-xs font-mono uppercase tracking-wider ${userStatus.isPremium ? 'text-yellow-400 font-bold' : 'text-slate-300'}`}>
                                 {userStatus.isPremium ? 'Premium Active' : 'Free Account'}
                             </span>
                         </div>
                     </div>
                     <div className="absolute right-[-20px] bottom-[-20px] opacity-20 rotate-12">
                         <Crown size={120} />
                     </div>
                </div>

                <div>
                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4 ml-1">Select Server</h3>
                    <div className="space-y-4">
                        <ServerCard 
                            region={ServerRegion.US} 
                            flag="🇺🇸" 
                            isPremium={userStatus.isPremium} 
                            onSelect={handleServerSelect} 
                        />
                        <ServerCard 
                            region={ServerRegion.UK} 
                            flag="🇬🇧" 
                            isPremium={userStatus.isPremium} 
                            onSelect={handleServerSelect} 
                        />
                        <ServerCard 
                            region={ServerRegion.SG} 
                            flag="🇸🇬" 
                            isPremium={userStatus.isPremium} 
                            onSelect={handleServerSelect} 
                            latency="32ms"
                        />
                    </div>
                </div>
              </div>
            )}

            {activeTab === 'premium' && (
                <PremiumShop 
                    isPremium={userStatus.isPremium} 
                    onCheckStatus={() => fetchStatus(userStatus.userId)}
                />
            )}

            {activeTab === 'usage' && <DataUsage status={userStatus} />}

            {activeTab === 'profile' && (
                 <div className="p-6 flex flex-col items-center justify-center h-[70vh] text-center space-y-6 animate-in fade-in duration-300">
                    <div className="relative">
                        <div className="h-28 w-28 bg-white/5 rounded-full flex items-center justify-center border-2 border-cyan-500 shadow-[0_0_30px_rgba(6,182,212,0.2)]">
                            <User size={48} className="text-cyan-400" />
                        </div>
                        {userStatus.isPremium && (
                            <div className="absolute bottom-0 right-0 bg-yellow-500 p-2 rounded-full border-4 border-black">
                                <Crown size={16} className="text-black fill-current" />
                            </div>
                        )}
                    </div>
                    
                    <div>
                        <h2 className="text-2xl font-bold text-white">User ID</h2>
                        <p className="text-slate-400 font-mono mt-1 text-lg">{userStatus.userId || 'Guest'}</p>
                    </div>

                    <div className="w-full bg-white/5 backdrop-blur-sm rounded-2xl p-6 text-left space-y-4 border border-white/5">
                        <div className="flex justify-between items-center pb-4 border-b border-white/5">
                            <span className="text-slate-400 text-sm">Account Status</span>
                            <span className={`font-bold ${userStatus.isPremium ? 'text-yellow-400' : 'text-slate-400'}`}>
                                {userStatus.isPremium ? 'Premium VIP' : 'Free Tier'}
                            </span>
                        </div>
                        <div className="flex justify-between items-center pb-4 border-b border-white/5">
                            <span className="text-slate-400 text-sm">Friends Invited</span>
                            <span className="font-bold text-white">{userStatus.referralCount}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-slate-400 text-sm">App Version</span>
                            <span className="font-mono text-xs text-slate-500">v2.1.0</span>
                        </div>
                    </div>
                 </div>
            )}

          </main>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-xl border-t border-white/10 flex justify-around p-2 pb-5 z-50">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center p-2 rounded-xl transition-all duration-300 ${activeTab === 'home' ? 'text-cyan-400' : 'text-slate-600 hover:text-slate-400'}`}
        >
          <Home size={24} className={activeTab === 'home' ? 'fill-current' : ''} />
          <span className="text-[10px] font-bold mt-1">Home</span>
        </button>
        
        <button 
           onClick={() => setActiveTab('premium')}
           className={`flex flex-col items-center p-2 rounded-xl transition-all duration-300 ${activeTab === 'premium' ? 'text-yellow-400' : 'text-slate-600 hover:text-slate-400'}`}
        >
           <Crown size={24} className={activeTab === 'premium' ? 'fill-current' : ''} />
           <span className="text-[10px] font-bold mt-1">Premium</span>
        </button>

        <button 
           onClick={() => setActiveTab('usage')}
           className={`flex flex-col items-center p-2 rounded-xl transition-all duration-300 ${activeTab === 'usage' ? 'text-green-400' : 'text-slate-600 hover:text-slate-400'}`}
        >
           <Activity size={24} />
           <span className="text-[10px] font-bold mt-1">Usage</span>
        </button>
        
        <button 
           onClick={() => setActiveTab('profile')}
           className={`flex flex-col items-center p-2 rounded-xl transition-all duration-300 ${activeTab === 'profile' ? 'text-purple-400' : 'text-slate-600 hover:text-slate-400'}`}
        >
          <User size={24} className={activeTab === 'profile' ? 'fill-current' : ''} />
          <span className="text-[10px] font-bold mt-1">Profile</span>
        </button>
      </nav>
    </div>
  );
};

export default App;