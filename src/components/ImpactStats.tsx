import React from 'react';
import { Leaf, Building2, Scale, Users, CheckCircle2 } from 'lucide-react';

export const ImpactStats: React.FC = () => {
  const stats = [
    {
      value: '+۲۵۰K',
      label: 'کیلوگرم CO2 کاهش در این ماه',
      icon: Leaf,
      color: 'text-emerald-300'
    },
    {
      value: '+۸۵۰',
      label: 'شرکت بازیافت همکار',
      icon: Building2,
      color: 'text-teal-300'
    },
    {
      value: '+۱۲۵K',
      label: 'کیلوگرم مواد بازیافت‌شده در این ماه',
      icon: Scale,
      color: 'text-amber-300'
    },
    {
      value: '+۲۴K',
      label: 'کاربر فعال شهر بابل و استان',
      icon: Users,
      color: 'text-cyan-300'
    },
    {
      value: '+۳۲۰K',
      label: 'درخواست موفق جمع‌آوری',
      icon: CheckCircle2,
      color: 'text-emerald-200'
    }
  ];

  return (
    <section className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-900 text-white py-14 shadow-inner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/40 backdrop-blur-xs transition-all hover:bg-white/10"
              >
                <div className="w-10 h-10 mx-auto rounded-xl bg-emerald-800/60 border border-emerald-600/40 flex items-center justify-center mb-3">
                  <Icon className={`w-5 h-5 ${item.color}`} />
                </div>

                <div className="text-2xl sm:text-3xl font-black text-white dir-ltr mb-1 tracking-tight">
                  {item.value}
                </div>

                <p className="text-xs text-emerald-200 font-medium leading-snug">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
