import React from 'react';
import { 
  Truck, 
  MapPin, 
  Users, 
  Sparkles, 
  ArrowLeft,
  CheckCircle2,
  Boxes
} from 'lucide-react';
import { WASTE_CATEGORIES } from '../data/babolData';

interface HeroProps {
  onOpenPickupModal: () => void;
  onOpenAiModal: () => void;
  onSelectCategoryFilter: (categoryId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ 
  onOpenPickupModal, 
  onOpenAiModal,
  onSelectCategoryFilter 
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/60 via-slate-50 to-white pt-8 pb-16">
      {/* Background Decorative Blur Circles */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-200/40 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-teal-200/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Content (RTL Right side) */}
          <div className="lg:col-span-7 space-y-6 text-right">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200/80 text-emerald-800 text-xs font-bold">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <span>سامانه رسمی تفکیک و جمع‌آوری پسماند بابل</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight tracking-tight">
              زباله را دور نریز؛ <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-emerald-600 via-teal-600 to-emerald-800">
                دوباره به چرخه برگردان ♻️
              </span>
            </h1>

            {/* Paragraph Description */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl font-medium">
              پلتفرم هوشمند بازیافت بابل، پل ارتباطی بین شما و شرکت‌ها و ماموران جمع‌آوری بازیافت است. 
              زباله‌های قابل بازیافت خود را ثبت کنید تا به سادگی جمع‌آوری و دوباره وارد چرخه تولید شوند و در ازای آن پاداش نقدی یا امتیاز سبز دریافت کنید.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenPickupModal}
                className="flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/30 transition-all hover:scale-[1.02] active:scale-95"
              >
                <Truck className="w-5 h-5" />
                درخواست جمع‌آوری
              </button>

              <a
                href="#centers"
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm border border-slate-300 hover:border-slate-400 shadow-xs transition-all"
              >
                <MapPin className="w-5 h-5 text-emerald-600" />
                پیدا کردن مرکز بازیافت
              </a>

              <button
                onClick={onOpenAiModal}
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-sm border border-amber-200 transition-all"
              >
                <Sparkles className="w-5 h-5 text-amber-600" />
                راهنمای هوشمند AI
              </button>
            </div>

            {/* Active Users Trust Badge */}
            <div className="pt-4 flex items-center gap-3">
              <div className="flex -space-x-2 space-x-reverse">
                <img className="w-9 h-9 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" alt="کاربر" />
                <img className="w-9 h-9 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100" alt="کاربر" />
                <img className="w-9 h-9 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" alt="کاربر" />
              </div>
              <div className="text-xs text-slate-600 font-semibold">
                به جمع <span className="text-emerald-700 font-extrabold dir-ltr inline-block">+۱۴۰,۰۰۰</span> کاربر فعال بپوندید 💚
              </div>
            </div>

          </div>

          {/* Right Hero Image Showcase matching original design layout */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Card Wrapper with Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 group">
                <img 
                  src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=900" 
                  alt="کامیون و سطل‌های بازیافت بابل" 
                  className="w-full h-[380px] sm:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                {/* Floating Metric Badge in Hero Image (Top Left) */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-700 flex items-center justify-center font-bold">
                    ♻️
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-500 font-medium block">مواد بازیافت‌شده</span>
                    <span className="text-sm font-black text-slate-900 dir-ltr inline-block">+۱۲۵,۰۰۰ کیلوگرم</span>
                    <span className="text-[10px] text-emerald-600 font-semibold block">این ماه در بابل</span>
                  </div>
                </div>

                {/* Bottom Truck Info Badge */}
                <div className="absolute bottom-4 right-4 left-4 bg-slate-900/85 backdrop-blur-md p-3.5 rounded-2xl border border-slate-700/60 text-white flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center">
                      <Truck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-100">ناوگان فعال جمع‌آوری بابل</h4>
                      <p className="text-[10px] text-slate-300">آماده اعزام فوری به تمامی محلات بابل</p>
                    </div>
                  </div>
                  <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-1 rounded-lg border border-emerald-500/30">
                    فعال آنلاین
                  </span>
                </div>

              </div>

              {/* Colorful Bins Pill Bar below image matching design */}
              <div className="mt-4 grid grid-cols-5 gap-2 text-center">
                <div className="bg-amber-100 text-amber-800 p-2 rounded-xl text-xs font-bold border border-amber-200">
                  <span className="block text-base">⚙️</span>
                  فلز
                </div>
                <div className="bg-blue-100 text-blue-800 p-2 rounded-xl text-xs font-bold border border-blue-200">
                  <span className="block text-base">📦</span>
                  کاغذ
                </div>
                <div className="bg-emerald-100 text-emerald-800 p-2 rounded-xl text-xs font-bold border border-emerald-200">
                  <span className="block text-base">🥤</span>
                  پلاستیک
                </div>
                <div className="bg-teal-100 text-teal-800 p-2 rounded-xl text-xs font-bold border border-teal-200">
                  <span className="block text-base">🍾</span>
                  شیشه
                </div>
                <div className="bg-lime-100 text-lime-800 p-2 rounded-xl text-xs font-bold border border-lime-200">
                  <span className="block text-base">🍎</span>
                  ارگانیک
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
