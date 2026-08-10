import React, { useState } from 'react';
import { X, Building2, CheckCircle2, ShieldCheck } from 'lucide-react';

interface CompanyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CompanyModal: React.FC<CompanyModalProps> = ({ isOpen, onClose }) => {
  const [companyName, setCompanyName] = useState('');
  const [managerName, setManagerName] = useState('');
  const [phone, setPhone] = useState('');
  const [activityArea, setActivityArea] = useState('تمام مناطق بابل');
  const [capacityTons, setCapacityTons] = useState('۵ تن در ماه');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-100">
        
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">ثبت‌نام شرکت‌ها و پیمانکاران</h3>
              <p className="text-xs text-slate-500 font-medium">پیوستن به سامانه جامع بازیافت بابل</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 text-slate-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="py-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">نام شرکت / مرکز بازیافت *</label>
              <input
                type="text"
                required
                placeholder="مثال: شرکت بازیافت سبز طبرستان"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">نام و نام خانوادگی مدیر مسئول *</label>
              <input
                type="text"
                required
                placeholder="مثال: محمد امینی"
                value={managerName}
                onChange={(e) => setManagerName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">شماره تماس ثابت یا همراه *</label>
              <input
                type="tel"
                required
                placeholder="011XXXXXXXX / 0911XXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500 text-right dir-ltr"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">محدوده فعالیت</label>
                <select
                  value={activityArea}
                  onChange={(e) => setActivityArea(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500 bg-white"
                >
                  <option value="تمام مناطق بابل">تمام مناطق بابل</option>
                  <option value="امیرکبیر و مدرس">امیرکبیر و مدرس</option>
                  <option value="شریعتی و معلم">شریعتی و معلم</option>
                  <option value="حومه بابل">حومه بابل</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">ظرفیت پذیرش ماهانه</label>
                <select
                  value={capacityTons}
                  onChange={(e) => setCapacityTons(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500 bg-white"
                >
                  <option value="کمتر از ۲ تن">کمتر از ۲ تن</option>
                  <option value="۲ الی ۵ تن">۲ الی ۵ تن</option>
                  <option value="۵ الی ۲۰ تن">۵ الی ۲۰ تن</option>
                  <option value="بیش از ۲۰ تن">بیش از ۲۰ تن</option>
                </select>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-md transition-all"
              >
                ارسال درخواست همکاری و دریافت پنل
              </button>
            </div>
          </form>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">اطلاعات شما با موفقیت ثبت شد</h3>
            <p className="text-xs text-slate-600">
              کارشناسان سازمان مدیریت پسماند بابل طی ۲۴ ساعت کاری جهت احراز هویت و تحویل پنل مدیریتی با شما تماس خواهند گرفت.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold"
            >
              بستن
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
