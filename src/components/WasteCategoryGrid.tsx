import React, { useState } from 'react';
import { 
  WASTE_CATEGORIES 
} from '../data/babolData';
import { WasteCategory } from '../types';
import { 
  Info, 
  ChevronLeft, 
  Sparkles, 
  X, 
  CheckCircle2, 
  Coins 
} from 'lucide-react';

interface WasteCategoryGridProps {
  onOpenPickupWithCategory: (categoryId: string) => void;
}

export const WasteCategoryGrid: React.FC<WasteCategoryGridProps> = ({ onOpenPickupWithCategory }) => {
  const [selectedCategory, setSelectedCategory] = useState<WasteCategory | null>(null);

  return (
    <section className="py-16 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-3 border border-emerald-200">
            ♻️ تنوع پسماندهای قابل پذیرش
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            چه چیزهایی را می‌توانید بازیافت کنید؟ 📦
          </h2>
          <p className="text-slate-600 text-sm mt-2 font-medium">
            دسته‌بندی‌های استاندارد بازیافت شهری بابل. روی هر کدام کلیک کنید تا اطلاعات بیشتر و قیمت‌ها را مشاهده کنید.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WASTE_CATEGORIES.map((cat) => (
            <div 
              key={cat.id}
              className="bg-white rounded-3xl p-6 border border-slate-200 hover:border-emerald-300 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-xl text-xs font-extrabold ${cat.badgeBg} ${cat.textColor}`}>
                    سطل {cat.binColor}
                  </span>
                  <div className="text-xs text-slate-600 font-bold flex items-center gap-1">
                    <Coins className="w-3.5 h-3.5 text-amber-500" />
                    <span>{cat.pointsPerKg.toLocaleString('fa-IR')} امتیاز / کیلو</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-4 font-medium">
                  {cat.description}
                </p>

                {/* Example pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cat.examples.slice(0, 3).map((ex, idx) => (
                    <span key={idx} className="bg-slate-100 text-slate-600 text-[11px] font-medium px-2.5 py-1 rounded-lg">
                      {ex}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                <button
                  onClick={() => setSelectedCategory(cat)}
                  className="flex-1 flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
                >
                  <Info className="w-3.5 h-3.5 text-slate-500" />
                  اطلاعات بیشتر
                </button>
                <button
                  onClick={() => onOpenPickupWithCategory(cat.id)}
                  className="flex-1 flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-colors"
                >
                  ثبت بازیافت
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Category Info Detail Modal */}
      {selectedCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-200">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-xl text-xs font-bold ${selectedCategory.badgeBg} ${selectedCategory.textColor}`}>
                  سطل {selectedCategory.binColor}
                </span>
                <h3 className="text-xl font-bold text-slate-900">
                  دسته‌بندی {selectedCategory.name}
                </h3>
              </div>
              <button 
                onClick={() => setSelectedCategory(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-4 text-slate-700">
              <p className="text-sm font-medium leading-relaxed">
                {selectedCategory.description}
              </p>

              <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 space-y-2">
                <h4 className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                  <Coins className="w-4 h-4 text-emerald-600" />
                  نرخ پاداش و کیف پول سبز بابل:
                </h4>
                <div className="flex justify-between text-xs font-semibold text-emerald-800">
                  <span>امتیاز سبز:</span>
                  <span className="font-bold">{selectedCategory.pointsPerKg.toLocaleString('fa-IR')} امتیاز به ازای هر کیلو</span>
                </div>
                <div className="flex justify-between text-xs font-semibold text-emerald-800">
                  <span>معادل پاداش نقدی:</span>
                  <span className="font-bold">{selectedCategory.cashPerKg.toLocaleString('fa-IR')} تومان / کیلو</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-900 mb-2">موارد قابل پذیرش در این بخش:</h4>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {selectedCategory.examples.map((ex, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex gap-3">
              <button
                onClick={() => setSelectedCategory(null)}
                className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
              >
                بستن
              </button>
              <button
                onClick={() => {
                  const catId = selectedCategory.id;
                  setSelectedCategory(null);
                  onOpenPickupWithCategory(catId);
                }}
                className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md"
              >
                تحویل این پسماند
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
