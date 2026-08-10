import React, { useState } from 'react';
import { USER_REWARDS } from '../data/babolData';
import { UserReward } from '../types';
import { X, Wallet, Gift, Check, Copy, ShoppingBag, Bus, Flower2 } from 'lucide-react';

interface RewardsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  userPoints: number;
}

export const RewardsDrawer: React.FC<RewardsDrawerProps> = ({
  isOpen,
  onClose,
  userPoints
}) => {
  const [redeemedCode, setRedeemedCode] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  if (!isOpen) return null;

  const handleRedeem = (reward: UserReward) => {
    if (userPoints >= reward.pointsRequired) {
      setRedeemedCode(reward.discountCode);
    } else {
      alert(`امتیاز شما (${userPoints}) کافی نیست. نیازمند ${reward.pointsRequired} امتیاز هستید.`);
    }
  };

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-start bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white max-w-md w-full h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">کیف پول و امتیاز سبز بابل</h3>
                <p className="text-xs text-slate-500 font-medium">باشگاه مشتریان و پاداش‌های زیست‌محیطی</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 text-slate-500">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Current Balance Banner */}
          <div className="my-6 p-5 rounded-2xl bg-gradient-to-r from-emerald-800 to-teal-800 text-white shadow-md">
            <span className="text-xs text-emerald-200 font-medium block">موجودی فعلی کیف پول شما:</span>
            <div className="flex items-baseline justify-between mt-1">
              <span className="text-3xl font-black dir-ltr tracking-tight">{userPoints.toLocaleString('fa-IR')}</span>
              <span className="text-xs text-amber-300 font-bold bg-white/10 px-3 py-1 rounded-full border border-white/20">
                امتیاز سبز 🌿
              </span>
            </div>
          </div>

          {/* Code Redeemed Notification */}
          {redeemedCode && (
            <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-right space-y-2">
              <span className="text-xs font-bold text-emerald-900 block">کد تخفیف صادر شده:</span>
              <div className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-emerald-200">
                <span className="font-mono font-bold text-sm text-emerald-700 dir-ltr">{redeemedCode}</span>
                <button
                  onClick={() => handleCopy(redeemedCode)}
                  className="text-xs bg-emerald-600 text-white px-3 py-1 rounded-lg font-bold flex items-center gap-1"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                   کپی
                </button>
              </div>
            </div>
          )}

          {/* Rewards Catalog */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-700">کاتالوگ جوایز و بن‌های تخفیف بابل:</h4>
            
            <div className="space-y-3">
              {USER_REWARDS.map((reward) => (
                <div key={reward.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-200/80 px-2 py-0.5 rounded">
                      {reward.provider}
                    </span>
                    <h5 className="text-xs font-bold text-slate-900">{reward.title}</h5>
                    <span className="text-[11px] text-emerald-700 font-extrabold block">
                      {reward.pointsRequired} امتیاز
                    </span>
                  </div>

                  <button
                    onClick={() => handleRedeem(reward)}
                    disabled={userPoints < reward.pointsRequired}
                    className={`px-3 py-2 rounded-xl text-xs font-bold shrink-0 ${
                      userPoints >= reward.pointsRequired
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    دریافت بن
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-slate-100">
          <button
            onClick={onClose}
            className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-xs"
          >
            بستن کیف پول
          </button>
        </div>

      </div>
    </div>
  );
};
