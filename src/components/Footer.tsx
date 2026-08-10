import React from 'react';
import { Recycle, Phone, Mail, MapPin, Instagram, Send, Linkedin, Twitter } from 'lucide-react';

interface FooterProps {
  onOpenChecklistModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenChecklistModal }) => {
  return (
    <footer id="contact" className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                <Recycle className="w-6 h-6" />
              </div>
              <span className="font-extrabold text-xl text-white">پسماند بابل</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-medium">
              ما پلی هستیم بین شما و چرخه بازیافت پسماند در شهر بابل. با هم برای آینده‌ای پاک‌تر، سبزتر و بدون زباله در استان زیبای مازندران تلاش می‌کنیم.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenChecklistModal}
                className="text-xs bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3 py-1.5 rounded-xl font-bold transition-colors"
              >
                📋 مشاهده چک‌لیست نیو اپ
              </button>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">دسترسی سریع</h4>
            <ul className="space-y-2 text-xs font-medium text-slate-400">
              <li><a href="#pickup" className="hover:text-emerald-400 transition-colors">درخواست جمع‌آوری</a></li>
              <li><a href="#centers" className="hover:text-emerald-400 transition-colors">مراكز بازیافت بابل</a></li>
              <li><a href="#education" className="hover:text-emerald-400 transition-colors">آموزش تفکیک پسماند</a></li>
              <li><a href="#about" className="hover:text-emerald-400 transition-colors">درباره پسماند بابل</a></li>
              <li><a href="#contact" className="hover:text-emerald-400 transition-colors">تماس با پشتیبانی</a></li>
            </ul>
          </div>

          {/* Col 3: Guide */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">راهنما و پشتیبانی</h4>
            <ul className="space-y-2 text-xs font-medium text-slate-400">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">سوالات متداول</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">قوانین و مقررات تحویل پسماند</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">حریم خصوصی کاربران</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">شرایط استفاده و امتیازدهی</a></li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">تماس با ما</h4>
            <ul className="space-y-3 text-xs font-medium text-slate-400">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="dir-ltr">۰۱۱-۳۲۲۵۶۷۸۹ / ۰۲۱-۱۲۳۴۵۶۷۸</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>info@pasmandbabol.ir</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>مازندران، بابل، خیابان انقلاب، پلاک ۱۳۳، واحد ۴</span>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-4">
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors">
                <Send className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 text-center text-xs text-slate-500 font-medium">
          <p>© تمامی حقوق متعلق به سامانه پسماند بابل (بابل‌سبز) است.</p>
        </div>

      </div>
    </footer>
  );
};
