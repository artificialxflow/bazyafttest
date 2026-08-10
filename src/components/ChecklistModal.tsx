import React, { useState } from 'react';
import { 
  X, 
  FileCheck2, 
  Copy, 
  Check, 
  Layout, 
  Cpu, 
  Database, 
  Layers, 
  CheckCircle2, 
  Sparkles,
  Download
} from 'lucide-react';

interface ChecklistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ChecklistModal: React.FC<ChecklistModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'sections' | 'features' | 'tech' | 'names'>('overview');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const fullChecklistText = `
📌 چک‌لیست کامل و جامع پیاده‌سازی اپلیکیشن «پسماند بابل» (پلتفرم هوشمند مدیریت و بازیافت زباله)

نام پیشنهادی پروژه:
• نام اصلی: پسماند بابل (Pasmand Babol)
• نام برند جایگزین: بابل‌سبز (Babol Green / EcoBabol)
• شعار تبلیغاتی: «زباله را دور نریز؛ دوباره به چرخه برگردان ♻️»

۱. تکنولوژی و پشته پیشنهادی (Tech Stack):
----------------------------------------
• فریم‌ورک فرانت‌اند: React 19 + TypeScript + Vite
• استایل‌دهی: Tailwind CSS v4 + آیکون‌های Lucide React
• انیمیشن و کامپوننت‌ها: Motion (framer-motion)
• فونت و تایپوگرافی: Vazirmatn (وزیرمتن فارسی با جهت‌دهی RTL)
• نقشه تعاملی: Leaflet / OpenStreetMap برای نمایش مراکز بازیافت بابل
• هوش مصنوعی: Gemini AI API برای تشخیص نوع زباله و راهنمای تفکیک
• بک‌اند: Express.js (Node.js) جهت APIهای تفکیک و ثبت درخواست

۲. ساختار بخش‌های اصلی رابط کاربری (UI Sections Breakdown):
-----------------------------------------------------------
[ ] هدر و نوار بالایی (Header & Topbar):
    - لوگوی اختصاصی بازیافت بابل + شعار «با هم برای آینده‌ای سبزتر»
    - لینک‌های ناوبری: درخواست جمع‌آوری، مراکز بازیافت، آموزش، درباره ما، تماس با ما
    - دکمه‌های ورود/ثبت‌نام، تشخیص زباله با هوش مصنوعی و کیف‌پول سبز

[ ] بخش هیرو (Hero Section):
    - تیتر اصلی: «زباله را دور نریز؛ دوباره به چرخه برگردان ♻️»
    - توضیحات پلتفرم و دکمه‌های CTA اصلی (درخواست جمع‌آوری + پیدا کردن مرکز)
    - تصویر انیمیت‌شده کامیون و سطل‌های بازیافت رنگی
    - نشان آمار لحظه‌ای: «+۱۲۵,۰۰۰ کیلوگرم مواد بازیافت‌شده این ماه»
    - فیلترهای سریع دسته‌بندی پسماند (ارگانیک، فلز، پلاستیک، کاغذ، شیشه، الکترونیک)

[ ] فرآیند کار (How it Works):
    - گام ۱: انتخاب نوع و مقدار زباله
    - گام ۲: ثبت آدرس بابل و زمان دلخواه مراجعه
    - گام ۳: جمع‌آوری، وزن‌کشی و شارژ کیف‌پول

[ ] شبکه‌بندی انواع زباله‌های قابل بازیافت (Waste Categories):
    - کارت‌های پلاستیک، کاغذ و کارتن، فلز، شیشه، الکترونیک، وسایل حجم‌دار، ارگانیک
    - نمایش میزان امتیاز به ازای هر کیلو و رنگ سطل مربوطه
    - مودال اطلاعات بیشتر برای هر دسته

[ ] تفکیک مخاطبان (Audience Split):
    - برای افراد (شهروندان بابل): درخواست درب منزل، پاداش، گزارش اثر زیست‌محیطی
    - برای شرکت‌ها و پیمانکاران: دریافت سفارش‌ها، مدیریت رانندگان، گزارش درآمد

[ ] نقشه مراکز و غرفه‌های بازیافت بابل (Recycling Map):
    - نقشه تعاملی بابل با مارکرهای جغرافیایی
    - لیست مراکز (مرکز سبز امیرکبیر، البرز کاوه، اکو شریعتی، مدرس)
    - نمایش فاصله به کیلومتر، ساعات کاری، شماره تماس و دکمه مسیریابی

[ ] آمار و دستاوردهای کلان (Impact Metrics Banner):
    - +۲۵۰K کیلوگرم کاهش CO2
    - +۸۵۰ شرکت بازیافت همکار
    - +۱۲۵K کیلوگرم پسماند بازیافتی ماهانه
    - +۲۴K کاربر فعال شهری
    - +۳۲۰K درخواست موفق

[ ] نظرات کاربران و شرکت‌ها (Testimonials):
    - کارت‌های نظر با امتیاز، تصویر پروفایل و نقش کاربر

[ ] نوار اقدام پایانی (Bottom CTA) و فوتر کامل:
    - آدرس بابل (خیابان انقلاب)، شماره تماس پشتیبانی (۰۱۱-۳۲۲۵۶۷۸۹)، لینک‌ها و شبکه‌های اجتماعی

۳. امکانات عملکردی و تعاملی (Functional Features):
--------------------------------------------------
[ ] فرم پیشرفته ثبت درخواست آنلاین جمع‌آوری با انتخاب محلات بابل و تخمین وزن
[ ] تولید کد پیگیری یکتا برای هر درخواست (مانند BBL-849201)
[ ] سیستم کیف پول و باشگاه مشتریان سبز (تبدیل امتیاز به بن خرید رفاه، اتوبوس بابل یا واریز نقدی)
[ ] دستیار هوش مصنوعی Gemini جهت تشخیص زباله‌ها از روی متن یا عکس
[ ] سامانه ثبت‌نام شرکت‌های بازیافتی و پیمانکاران بابل
  `;

  const handleCopyText = () => {
    navigator.clipboard.writeText(fullChecklistText.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold shadow-md shadow-amber-500/20">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">چک‌لیست کامل توسعه اپلیکیشن «پسماند بابل»</h3>
              <p className="text-xs text-slate-500 font-medium">مستندات کامل جهت ارائه به تیم توسعه و New App</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyText}
              className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'کپی شد!' : 'کپی متن کامل چک‌لیست'}
            </button>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 text-slate-500">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-100 py-3 overflow-x-auto text-xs font-bold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3.5 py-1.5 rounded-xl whitespace-nowrap transition-colors ${
              activeTab === 'overview' ? 'bg-emerald-100 text-emerald-800' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            📋 خلاصه و اسامی پیشنهادی
          </button>
          <button
            onClick={() => setActiveTab('sections')}
            className={`px-3.5 py-1.5 rounded-xl whitespace-nowrap transition-colors ${
              activeTab === 'sections' ? 'bg-emerald-100 text-emerald-800' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            🎨 بخش‌های UI و طراحی
          </button>
          <button
            onClick={() => setActiveTab('features')}
            className={`px-3.5 py-1.5 rounded-xl whitespace-nowrap transition-colors ${
              activeTab === 'features' ? 'bg-emerald-100 text-emerald-800' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            ⚙️ امکانات عملکردی
          </button>
          <button
            onClick={() => setActiveTab('tech')}
            className={`px-3.5 py-1.5 rounded-xl whitespace-nowrap transition-colors ${
              activeTab === 'tech' ? 'bg-emerald-100 text-emerald-800' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            💻 تکنولوژی و APIها
          </button>
        </div>

        {/* Tab Content */}
        <div className="py-6 max-h-[420px] overflow-y-auto space-y-4 text-slate-700 text-xs sm:text-sm font-medium leading-relaxed">
          
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                <h4 className="font-extrabold text-emerald-900 text-sm mb-2">اسامی پیشنهادی برای پروژه:</h4>
                <ul className="space-y-1.5 text-xs text-emerald-800 font-semibold">
                  <li>🔹 <strong>پسماند بابل (Pasmand Babol):</strong> نام دقیق، بومی و رسمی</li>
                  <li>🔹 <strong>بابل‌سبز (Babol Green / EcoBabol):</strong> نام مدرن و استارتاپی</li>
                  <li>🔹 <strong>بازیافت بابل (Babol Recycling):</strong> نام کوتاه و تجاری</li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
                <h4 className="font-extrabold text-amber-950 text-sm mb-2">شعارها و پیام‌های برند:</h4>
                <p className="text-xs text-amber-900">
                  «زباله را دور نریز؛ دوباره به چرخه برگردان ♻️» <br />
                  «با هم برای آینده‌ای سبزتر و پاک‌تر در بابل»
                </p>
              </div>
            </div>
          )}

          {activeTab === 'sections' && (
            <div className="space-y-3">
              {[
                { title: '۱. هدر و منوی ناوبری', desc: 'شامل لوگو، شعار، شماره تماس بابل، لینک‌های ناوبری، دکمه ورود و کیف‌پول سبز' },
                { title: '۲. بخش هیرو (Hero Banner)', desc: 'کارت بنر کامیون بازیافت، تیتر اصلی، دکمه‌های ثبت درخواست و نقشه، و شمارنده +۱۴۰K کاربر' },
                { title: '۳. فرآیند ۳ گام کار', desc: 'انتخاب پسماند -> ثبت آدرس بابل -> جمع‌آوری و شارژ کیف پول' },
                { title: '۴. شبکه‌بندی انواع زباله‌ها', desc: '۷ دسته‌بندی اصلی پلاستیک، کاغذ، فلز، شیشه، الکترونیک، وسایل حجم‌دار و ارگانیک' },
                { title: '۵. تفکیک مخاطبان', desc: 'بخش ویژه افراد (شهروندان) و بخش ویژه شرکت‌ها و پیمانکاران بازیافت بابل' },
                { title: '۶. نقشه مراکز و خدمات بابل', desc: 'نقشه تعاملی همراه با لیست غرفه‌های امیرکبیر، مدرس، کاوه و شریعتی' },
                { title: '۷. آمار و دستاوردهای سبز', desc: 'نوار سبز تیره شامل میزان CO2، تعداد کاربران و وزن بازیافتی' },
                { title: '۸. نظرات کاربران و فوتر جامع', desc: 'کارت‌های نظر شهروندان و فوتر کامل شامل آدرس بابل، قوانین و شبکه اجتماعی' }
              ].map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-slate-900 text-xs">{item.title}</h5>
                    <p className="text-[11px] text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'features' && (
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <h5 className="font-bold text-slate-900 text-xs">۱. فرم هوشمند درخواست جمع‌آوری:</h5>
                <p className="text-[11px] text-slate-600">
                  قابلیت تعیین نوع پسماند، محاسبه خودکار تخمین وزن، انتخاب محلات بابل (امیرکبیر، مدرس، شریعتی...) و صادر کردن کد پیگیری یکتا.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <h5 className="font-bold text-slate-900 text-xs">۲. دستیار هوشمند Gemini AI:</h5>
                <p className="text-[11px] text-slate-600">
                  امکان تایپ اسم زباله یا آپلود عکس برای دریافت راهنمای کامل تفکیک، سطل مربوطه و امتیاز هدیه.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <h5 className="font-bold text-slate-900 text-xs">۳. باشگاه مشتریان و کیف پول سبز:</h5>
                <p className="text-[11px] text-slate-600">
                  شارژ حساب کاربر با تحویل پسماند و امکان تبدیل امتیاز به کارت تخفیف یا تسویه حساب نقدی.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'tech' && (
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-slate-900 text-slate-200 font-mono text-xs dir-ltr space-y-2">
                <div>Framework: React 19 + TypeScript + Vite</div>
                <div>Styling: Tailwind CSS v4 + Lucide Icons</div>
                <div>Typography: Vazirmatn Persian Font (RTL)</div>
                <div>Backend: Express.js API + @google/genai</div>
                <div>Maps: Leaflet / OpenStreetMap Integration</div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
          <span className="text-[11px] text-slate-400 font-medium">پسماند بابل - آماده اجرا در فرانت‌اند و بک‌اند</span>
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
          >
            بستن چک‌لیست
          </button>
        </div>

      </div>
    </div>
  );
};
