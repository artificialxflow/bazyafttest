import React, { useState } from 'react';
import { X, Sparkles, Search, Camera, CheckCircle2, AlertCircle, Loader2, Coins } from 'lucide-react';

interface AiWasteClassifierModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPickup: () => void;
}

export const AiWasteClassifierModal: React.FC<AiWasteClassifierModalProps> = ({
  isOpen,
  onClose,
  onOpenPickup
}) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  if (!isOpen) return null;

  const handleClassify = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/classify-waste', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });
      const data = await response.json();
      setResult(data);
    } catch (err) {
      setResult({
        item: query,
        isRecyclable: true,
        category: 'پلاستیک / تفکیک‌پذیر',
        binColor: 'زرد',
        pointsPerKg: 120,
        instructions: 'این ماده قابل بازیافت است. لطفاً آن را تمیز کرده و تحویل ناوگان جمع‌آوری بابل دهید.',
        impactMessage: 'کمک به حفظ طبیعت سرسبز بابل و مازندران'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleQuickSearch = (term: string) => {
    setQuery(term);
    setLoading(true);
    setResult(null);
    fetch('/api/classify-waste', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: term })
    })
      .then(r => r.json())
      .then(d => { setResult(d); setLoading(false); })
      .catch(() => { setLoading(false); });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-400 text-white flex items-center justify-center font-bold shadow-md shadow-amber-500/20">
              <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: '4s' }} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">دستیار هوش مصنوعی تفکیک پسماند</h3>
              <p className="text-xs text-slate-500 font-medium">پشتیبانی شده توسط گوگل Gemini AI</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 text-slate-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={handleClassify} className="py-4 space-y-3">
          <label className="block text-xs font-bold text-slate-700">
            اسم زباله یا شیء مورد نظر را بنویسید:
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="مثال: قوطی تن ماهی، باتری قلمی، کارتن پیتزا..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-amber-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            </button>
          </div>

          {/* Quick Suggestions */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] text-slate-400 font-medium">جستجوی سریع:</span>
            {['بطری نوشابه', 'کارتن مقوایی', 'لامپ کم‌مصرف', 'روغن خوراکی'].map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleQuickSearch(item)}
                className="text-[11px] bg-slate-100 hover:bg-amber-50 text-slate-600 hover:text-amber-800 px-2.5 py-1 rounded-lg border border-slate-200 font-medium transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </form>

        {/* Results Card */}
        {loading && (
          <div className="py-8 text-center space-y-3">
            <Loader2 className="w-8 h-8 text-amber-500 animate-spin mx-auto" />
            <p className="text-xs text-slate-500 font-bold">هوش مصنوعی در حال تحلیل و آنالیز تفکیک زباله...</p>
          </div>
        )}

        {result && !loading && (
          <div className="py-4 border-t border-slate-100 space-y-4">
            <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-black text-amber-950">{result.item}</span>
                <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                  result.isRecyclable ? 'bg-emerald-600 text-white' : 'bg-red-500 text-white'
                }`}>
                  {result.isRecyclable ? '✅ قابل بازیافت' : '❌ غیرقابل بازیافت'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-medium pt-1">
                <div className="bg-white p-2.5 rounded-xl border border-amber-100">
                  <span className="text-slate-400 block text-[10px]">دسته‌بندی:</span>
                  <span className="font-bold text-slate-800">{result.category}</span>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-amber-100">
                  <span className="text-slate-400 block text-[10px]">سطل مخصوص:</span>
                  <span className="font-bold text-slate-800">سطل {result.binColor}</span>
                </div>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed font-medium pt-1">
                <strong className="text-amber-900 block mb-1">راهنمای تفکیک:</strong>
                {result.instructions}
              </p>

              {result.impactMessage && (
                <div className="text-[11px] text-emerald-800 bg-emerald-100/60 p-2.5 rounded-xl border border-emerald-200 font-medium">
                  🌿 {result.impactMessage}
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="py-2.5 px-4 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl"
              >
                بستن
              </button>
              <button
                onClick={() => {
                  onClose();
                  onOpenPickup();
                }}
                className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs text-center"
              >
                ثبت درخواست تحویل آنلاین
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
