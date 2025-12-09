import React, { useState } from 'react';
import { PLANS, PAYMENT_METHODS, Plan } from '../types';
import { CreditCard, X, Crown, MessageCircle, ExternalLink, PartyPopper } from 'lucide-react';

// ⚠️ သတိပြုရန်: ဒီနေရာမှာ မိမိ Bot Username ကို ပြောင်းထည့်ပါ (@ မပါရ)
const BOT_USERNAME = "ffymoodon_bot"; 

interface PremiumShopProps {
    isPremium: boolean;
    onCheckStatus: () => Promise<void>;
}

const PremiumShop: React.FC<PremiumShopProps> = ({ isPremium, onCheckStatus }) => {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  
  const handleContactBot = (planId: string) => {
    const tg = (window as any).Telegram?.WebApp;
    // Bot ကို start parameter နဲ့ လှမ်းခေါ်လိုက်တာပါ
    // ဥပမာ: https://t.me/my_bot?start=buy_vip1
    const url = `https://t.me/${BOT_USERNAME}?start=buy_${planId}`;
    
    if (tg) {
        tg.openTelegramLink(url);
    } else {
        window.open(url, '_blank');
    }
  };

  if (isPremium && !selectedPlan) {
      return (
          <div className="flex flex-col items-center justify-center h-[70vh] px-6 text-center animate-in zoom-in duration-500 relative">
              <div className="absolute inset-0 bg-yellow-500/10 blur-[100px] rounded-full pointer-events-none"></div>
              
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-yellow-500 blur-3xl opacity-30 rounded-full animate-pulse"></div>
                <Crown size={100} className="text-yellow-400 relative z-10 drop-shadow-[0_0_20px_rgba(250,204,21,0.8)]" />
                <div className="absolute -top-4 -right-4 animate-bounce">
                    <PartyPopper size={40} className="text-cyan-400" />
                </div>
              </div>

              <h2 className="text-4xl font-black text-white mb-2 tracking-tight">PREMIUM<br/>ACTIVATED</h2>
              <p className="text-yellow-400 font-medium mb-8">Welcome to the VIP Club!</p>

              <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                      <p className="text-xs text-slate-500 uppercase font-bold">Data Limit</p>
                      <p className="text-lg font-bold text-white">Maximum</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                      <p className="text-xs text-slate-500 uppercase font-bold">Speed</p>
                      <p className="text-lg font-bold text-cyan-400">Uncapped</p>
                  </div>
              </div>
          </div>
      );
  }

  return (
    <div className="pb-24 p-4">
      <div className="mb-8 text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-20 bg-blue-500/20 blur-3xl rounded-full"></div>
        <h2 className="text-3xl font-bold text-white mb-1 relative z-10">Premium Store</h2>
        <p className="text-cyan-400 text-sm font-medium tracking-wide relative z-10">UPGRADE YOUR EXPERIENCE</p>
      </div>

      {/* Plan Selection Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#0f172a] w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 border-t sm:border border-slate-700 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <button 
              onClick={() => setSelectedPlan(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800/50 p-2 rounded-full"
            >
              <X size={20} />
            </button>
            
            <h3 className="text-xl font-bold text-white mb-6 flex items-center mt-2">
              <CreditCard className="mr-2 text-cyan-400" size={20} />
              Confirm Plan
            </h3>

            <div className="mb-6 bg-gradient-to-r from-slate-800 to-slate-900 p-4 rounded-xl border border-slate-700">
                <p className="text-yellow-400 font-bold text-lg">{selectedPlan.name}</p>
                <p className="text-slate-400 text-xs mb-2">{selectedPlan.subTitle}</p>
                <p className="text-white text-2xl font-mono">{selectedPlan.price}</p>
            </div>

            <div className="space-y-3 mb-6">
                <p className="text-slate-400 text-sm mb-2">Supported Payments:</p>
                {PAYMENT_METHODS.map((method) => (
                    <div key={method.name} className="flex items-center justify-between text-sm bg-slate-900/50 p-3 rounded-lg border border-slate-800 opacity-75">
                        <span className="text-slate-400 font-bold">{method.name}</span>
                        <div className="text-right">
                            <div className="text-white font-mono">{method.number}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-cyan-900/20 p-4 rounded-xl border border-cyan-500/30 mb-6">
                <p className="text-cyan-400 text-xs leading-relaxed flex items-start gap-2">
                    <MessageCircle size={16} className="shrink-0 mt-0.5" />
                    ငွေလွှဲရန်အတွက် Telegram Bot သို့ရောက်သွားပါမည်။ Screenshot ကို Bot တွင် ပေးပို့ပေးပါ။
                </p>
            </div>

            <button
                onClick={() => handleContactBot(selectedPlan.id)}
                className="w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 flex items-center justify-center gap-2"
            >
                <ExternalLink size={20} />
                Pay via Telegram Bot
            </button>
          </div>
        </div>
      )}

      {/* Plans List */}
      <div className="grid gap-4">
        {PLANS.map((plan) => (
          <button 
            key={plan.id}
            onClick={() => setSelectedPlan(plan)}
            className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-0.5 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="bg-[#0b1121] rounded-[15px] p-5 h-full border border-white/5 relative z-10 flex flex-col items-start text-left">
                 {plan.id === 'starter_trio' && (
                     <div className="absolute -top-3 -right-3">
                         <span className="relative flex h-6 w-6">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-6 w-6 bg-cyan-500 items-center justify-center">
                                <Crown size={12} className="text-white" />
                            </span>
                        </span>
                     </div>
                 )}

                <div className="flex justify-between w-full mb-2">
                    <h3 className="font-bold text-white text-lg">{plan.name}</h3>
                    <span className="font-bold text-yellow-400 font-mono">{plan.price}</span>
                </div>
                
                {plan.subTitle && (
                    <div className="mb-2 px-2 py-0.5 bg-cyan-500/10 border border-cyan-500/20 rounded text-[10px] text-cyan-400 font-bold">
                        {plan.subTitle}
                    </div>
                )}
                
                <div className="flex items-center text-slate-400 text-xs mb-3 space-x-2">
                    <span>{plan.duration}</span>
                    <span>•</span>
                    <span>{plan.region}</span>
                </div>
                
                <div className="w-full mt-auto pt-3 border-t border-white/5 flex justify-between items-center">
                    <span className="text-slate-300 text-sm font-mono">{plan.data}</span>
                    <span className="text-xs text-cyan-500 font-bold group-hover:translate-x-1 transition-transform">
                        BUY NOW →
                    </span>
                </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default PremiumShop;