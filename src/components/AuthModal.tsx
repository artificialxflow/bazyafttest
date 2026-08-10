import React, { useState } from 'react';
import { X, User, Phone, KeyRound, CheckCircle2 } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (name: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState<'phone' | 'code' | 'done'>('phone');
  const [userName, setUserName] = useState('');

  if (!isOpen) return null;

  const handleSendPhone = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 10) {
      setStep('code');
    }
  };

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('done');
    onLoginSuccess(userName || 'کاربر بابل');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-100">
        
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">ورود / ثبت‌نام در بابل‌سبز</h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 text-slate-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'phone' && (
          <form onSubmit={handleSendPhone} className="py-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">نام و نام خانوادگی:</label>
              <input
                type="text"
                placeholder="مثال: رضا احمدی"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">شماره تلفن همراه بابل *</label>
              <input
                type="tel"
                required
                placeholder="0911XXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 dir-ltr text-right"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-md"
            >
              ارسال کد ورود پیامکی
            </button>
          </form>
        )}

        {step === 'code' && (
          <form onSubmit={handleVerifyCode} className="py-6 space-y-4 text-center">
            <p className="text-xs text-slate-600 font-medium">
              کد ۴ رقمی ارسال شده به شماره <strong className="dir-ltr inline-block">{phone}</strong> را وارد کنید:
            </p>
            <input
              type="text"
              maxLength={4}
              required
              placeholder="۱۲۳۴"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-36 mx-auto px-4 py-2.5 rounded-xl border border-slate-300 text-center font-mono font-bold text-lg dir-ltr focus:outline-none focus:border-emerald-500 tracking-widest"
            />
            <button
              type="submit"
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-md"
            >
              تایید و ورود به سیستم
            </button>
          </form>
        )}

        {step === 'done' && (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h4 className="font-bold text-slate-900 text-sm">خوش آمدید، {userName || 'شهروند گرامی'}!</h4>
            <p className="text-xs text-slate-500">حساب کاربری بابل‌سبز شما فعال گردید.</p>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl"
            >
              متوجه شدم
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
