import React from 'react';
import { Truck, Building, ArrowLeft } from 'lucide-react';

interface BottomCTAProps {
  onOpenPickupModal: () => void;
  onOpenCompanyModal: () => void;
}

export const BottomCTA: React.FC<BottomCTAProps> = ({ 
  onOpenPickupModal, 
  onOpenCompanyModal 
}) => {
  return (
    <section className="py-16 bg-gradient-to-b from-slate-50 to-emerald-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative overflow-hidden bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl text-center border border-emerald-700">
          
          {/* Decorative Pattern Background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-400/10 rounded-full blur-2xl" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              از امروز بازیافت را ساده‌تر شروع کن! ♻️
            </h2>

            <p className="text-emerald-100 text-sm sm:text-base leading-relaxed font-medium">
              با چند کلیک ساده، زباله‌های قابل بازیافت خود را ثبت کنید و به آینده‌ای سبزتر در بابل و مازندران کمک کنید.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                onClick={onOpenPickupModal}
                className="flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-900 font-extrabold text-sm shadow-md transition-all active:scale-95"
              >
                <Truck className="w-5 h-5 text-emerald-600" />
                درخواست جمع‌آوری
              </button>

              <button
                onClick={onOpenCompanyModal}
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-950/80 hover:bg-emerald-950 text-emerald-100 font-bold text-sm border border-emerald-700/80 transition-all"
              >
                <Building className="w-5 h-5 text-emerald-400" />
                ثبت مرکز / شرکت بازیافت
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
