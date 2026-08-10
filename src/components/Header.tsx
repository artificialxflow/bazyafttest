import React, { useState } from 'react';
import { 
  Recycle, 
  MapPin, 
  Phone, 
  Sparkles, 
  User, 
  Wallet, 
  PlusCircle, 
  Menu, 
  X,
  FileCheck2
} from 'lucide-react';

interface HeaderProps {
  onOpenPickupModal: () => void;
  onOpenAiModal: () => void;
  onOpenRewardsDrawer: () => void;
  onOpenAuthModal: () => void;
  onOpenChecklistModal: () => void;
  userPoints: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenPickupModal,
  onOpenAiModal,
  onOpenRewardsDrawer,
  onOpenAuthModal,
  onOpenChecklistModal,
  userPoints
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
      {/* Top Notification / Info Bar */}
      <div className="bg-emerald-800 text-emerald-50 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-300" />
              شهر بابل - سامانه رسمی جمع‌آوری پسماند خشک و‌تر
            </span>
            <span className="hidden md:inline-block border-r border-emerald-700 h-3" />
            <span className="hidden md:flex items-center gap-1 text-emerald-200">
              <Phone className="w-3.5 h-3.5 text-emerald-300" />
              پشتیبانی بابل: ۰۱۱-۳۲۲۵۶۷۸۹
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenChecklistModal}
              className="flex items-center gap-1.5 bg-emerald-700/80 hover:bg-emerald-700 text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full transition-all border border-emerald-600/50 shadow-xs"
            >
              <FileCheck2 className="w-3.5 h-3.5 text-amber-300" />
              📋 چک‌لیست ساخت نیو اپ (کامل)
            </button>
            <button
              onClick={onOpenRewardsDrawer}
              className="flex items-center gap-1.5 bg-emerald-900/60 hover:bg-emerald-900 text-emerald-100 text-[11px] font-bold px-2.5 py-0.5 rounded-full transition-all border border-emerald-700/60"
            >
              <Wallet className="w-3.5 h-3.5 text-amber-400" />
              <span>کیف پول سبز:</span>
              <span className="text-amber-300 dir-ltr">{userPoints.toLocaleString('fa-IR')}</span>
              <span className="text-[10px]">امتیاز</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Name */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
              <Recycle className="w-7 h-7 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-2xl text-slate-900 tracking-tight">بازیافت</span>
                <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-md border border-emerald-200">
                  پسماند بابل
                </span>
              </div>
              <p className="text-[11px] text-emerald-600 font-medium">با هم برای آینده‌ای سبزتر بابل 🌿</p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#pickup" onClick={onOpenPickupModal} className="hover:text-emerald-600 transition-colors">
              درخواست جمع‌آوری
            </a>
            <a href="#centers" className="hover:text-emerald-600 transition-colors">
              مراكز بازیافت
            </a>
            <a href="#education" className="hover:text-emerald-600 transition-colors">
              آموزش بازیافت
            </a>
            <a href="#about" className="hover:text-emerald-600 transition-colors">
              درباره ما
            </a>
            <a href="#contact" className="hover:text-emerald-600 transition-colors">
              تماس با ما
            </a>
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenAiModal}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 transition-all border border-slate-200 hover:border-emerald-200"
            >
              <Sparkles className="w-4 h-4 text-emerald-600 animate-pulse" />
              تشخیص زباله با هوش مصنوعی
            </button>

            <button
              onClick={onOpenAuthModal}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 transition-colors border border-emerald-200"
            >
              <User className="w-4 h-4" />
              ورود / ثبت‌نام
            </button>

            <button
              onClick={onOpenPickupModal}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/25 transition-all active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              ثبت درخواست جمع‌آوری
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3">
          <nav className="flex flex-col gap-2 font-semibold text-slate-700 text-sm">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenPickupModal(); }}
              className="text-right py-2 px-3 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg"
            >
              درخواست جمع‌آوری
            </button>
            <a
              href="#centers"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg"
            >
              مراكز بازیافت بابل
            </a>
            <a
              href="#education"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg"
            >
              آموزش و تفکیک
            </a>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenChecklistModal(); }}
              className="text-right py-2 px-3 bg-amber-50 text-amber-800 rounded-lg font-bold flex items-center justify-between"
            >
              <span>چک‌لیست ساخت نیو اپ</span>
              <FileCheck2 className="w-4 h-4 text-amber-600" />
            </button>
          </nav>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAiModal(); }}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-emerald-50 text-emerald-800 font-bold text-xs rounded-xl border border-emerald-200"
            >
              <Sparkles className="w-4 h-4 text-emerald-600" />
              تشخیص هوشمند زباله با Gemini
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenPickupModal(); }}
              className="w-full py-3 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-md text-center"
            >
              ثبت درخواست آنلاین جمع‌آوری
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
