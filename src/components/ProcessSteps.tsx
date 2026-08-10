import React from 'react';
import { MousePointerClick, CalendarDays, Truck, ArrowLeft } from 'lucide-react';

export const ProcessSteps: React.FC = () => {
  const steps = [
    {
      number: '۱',
      title: 'نوع زباله را انتخاب کنید',
      description: 'نوع و مقدار تقریبی زباله قابل بازیافت (پلاستیک، کاغذ، فلز و...) را مشخص کنید.',
      icon: MousePointerClick,
      color: 'bg-emerald-100 text-emerald-700 border-emerald-200'
    },
    {
      number: '۲',
      title: 'آدرس و زمان را ثبت کنید',
      description: 'مکان دقیق در شهر بابل و زمان مناسب جهت مراجعه مامور جمع‌آوری را انتخاب کنید.',
      icon: CalendarDays,
      color: 'bg-teal-100 text-teal-700 border-teal-200'
    },
    {
      number: '۳',
      title: 'جمع‌آوری و بازیافت',
      description: 'تیم جمع‌آوری پسماند بابل مراجعه کرده، وزن‌کشی انجام می‌دهد و کیف پول شما شارژ می‌شود.',
      icon: Truck,
      color: 'bg-blue-100 text-blue-700 border-blue-200'
    }
  ];

  return (
    <section className="py-16 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold mb-3 border border-emerald-100">
            🌿 فرآیند ساده و سریع
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            فرآیند کار چگونه است؟ 🌱
          </h2>
          <p className="text-slate-500 text-sm mt-2 font-medium">
            در سه گام ساده پسماندهای خشک خود را تحویل دهید و پاداش بگیرید
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div 
                key={idx}
                className="relative bg-slate-50 hover:bg-emerald-50/40 p-6 rounded-3xl border border-slate-200 hover:border-emerald-200 transition-all group"
              >
                {/* Number Badge */}
                <div className="absolute top-4 left-4 w-9 h-9 rounded-full bg-slate-900 text-white font-black flex items-center justify-center text-sm shadow-sm group-hover:bg-emerald-600 transition-colors">
                  {step.number}
                </div>

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 border ${step.color} shadow-xs`}>
                  <Icon className="w-7 h-7 stroke-[2]" />
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-emerald-800 transition-colors">
                  {step.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                  {step.description}
                </p>

                {/* Arrow Connector for Desktop */}
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute -left-4 top-1/2 -translate-y-1/2 z-10 text-slate-300">
                    <ArrowLeft className="w-6 h-6" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
