import React from 'react';
import { UserCheck, Building2, CheckCircle, ArrowLeft } from 'lucide-react';

interface AudienceSplitProps {
  onOpenPickupModal: () => void;
  onOpenCompanyModal: () => void;
}

export const AudienceSplit: React.FC<AudienceSplitProps> = ({ 
  onOpenPickupModal, 
  onOpenCompanyModal 
}) => {
  return (
    <section className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Individuals Card */}
          <div className="bg-gradient-to-br from-emerald-50/80 to-teal-50/40 p-8 rounded-3xl border border-emerald-100/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
                  <UserCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-md">
                    مخصوص شهروندان بابل
                  </span>
                  <h3 className="text-2xl font-black text-slate-900 mt-1">
                    برای افراد 🏡
                  </h3>
                </div>
              </div>

              <h4 className="text-lg font-extrabold text-slate-800 mb-4">
                بازیافت را ساده‌تر تجربه کنید
              </h4>

              <ul className="space-y-3 mb-8 text-sm text-slate-700 font-medium">
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>درخواست جمع‌آوری در درب منزل یا محل کار در بابل</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>مشاهده نزدیک‌ترین غرفه‌ها و مراکز تحویل پسماند بابل</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>پیگیری لحظه‌ای وضعیت اعزام راننده و ناوگان</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>کسب امتیاز و پاداش کیف‌پول برای خریدهای شهری</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>گزارش شفاف میزان اثرگذاری و کاهش گاز CO2</span>
                </li>
              </ul>
            </div>

            <button
              onClick={onOpenPickupModal}
              className="w-full sm:w-auto self-start px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
            >
              همین حالا شروع کنید
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

          {/* Companies Card */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 rounded-3xl border border-slate-700 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-600/20">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-blue-300 bg-blue-900/80 border border-blue-700 px-2.5 py-0.5 rounded-md">
                    شرکت‌های بازیافت و پیمانکاران
                  </span>
                  <h3 className="text-2xl font-black text-white mt-1">
                    برای شرکت‌ها 🏢
                  </h3>
                </div>
              </div>

              <h4 className="text-lg font-extrabold text-blue-200 mb-4">
                کسب‌وکار بازیافتی خود را گسترش دهید
              </h4>

              <ul className="space-y-3 mb-8 text-sm text-slate-300 font-medium">
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>دریافت هوشمند سفارش‌های جمع‌آوری پسماند در تمام مناطق بابل</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>مدیریت هوشمند رانندگان، خودروهای ناوگان و مسیربندی</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>ثبت ظرفیت پذیرش مواد و تفکیک انباری</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>گزارش کامل درآمد، وزنی و عملکرد ماهانه</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>داشبورد اختصاصی و مدیریتی حرفه‌ای</span>
                </li>
              </ul>
            </div>

            <button
              onClick={onOpenCompanyModal}
              className="w-full sm:w-auto self-start px-8 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
            >
              ثبت‌نام شرکت‌ها
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
