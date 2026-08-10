import React, { useState } from 'react';
import { WASTE_CATEGORIES, BABOL_NEIGHBORHOODS } from '../data/babolData';
import { PickupRequest } from '../types';
import { 
  X, 
  Truck, 
  MapPin, 
  Calendar, 
  Clock, 
  Coins, 
  CheckCircle2, 
  ArrowRight,
  Plus,
  Minus,
  Trash2,
  Copy,
  Check
} from 'lucide-react';

interface PickupModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategoryId?: string;
  onSubmitSuccess: (request: PickupRequest) => void;
}

export const PickupModal: React.FC<PickupModalProps> = ({
  isOpen,
  onClose,
  initialCategoryId,
  onSubmitSuccess
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [neighborhood, setNeighborhood] = useState(BABOL_NEIGHBORHOODS[0]);
  const [address, setAddress] = useState('');
  const [pickupDate, setPickupDate] = useState('امروز (عصر)');
  const [timeSlot, setTimeSlot] = useState('۱۶:۰۰ الی ۱۹:۰۰');

  // Items selection state
  const [selectedItems, setSelectedItems] = useState<{ categoryId: string; categoryName: string; estimatedKg: number }[]>(() => {
    if (initialCategoryId) {
      const cat = WASTE_CATEGORIES.find(c => c.id === initialCategoryId);
      return [{ categoryId: initialCategoryId, categoryName: cat ? cat.name : 'پلاستیک', estimatedKg: 2 }];
    }
    return [{ categoryId: 'plastic', categoryName: 'پلاستیک', estimatedKg: 3 }];
  });

  const [submittedRequest, setSubmittedRequest] = useState<PickupRequest | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  if (!isOpen) return null;

  const handleAddItem = (catId: string) => {
    const cat = WASTE_CATEGORIES.find(c => c.id === catId);
    if (!cat) return;
    const existing = selectedItems.find(i => i.categoryId === catId);
    if (existing) {
      setSelectedItems(selectedItems.map(i => i.categoryId === catId ? { ...i, estimatedKg: i.estimatedKg + 1 } : i));
    } else {
      setSelectedItems([...selectedItems, { categoryId: catId, categoryName: cat.name, estimatedKg: 2 }]);
    }
  };

  const handleUpdateKg = (catId: string, delta: number) => {
    setSelectedItems(selectedItems.map(i => {
      if (i.categoryId === catId) {
        const newKg = Math.max(1, i.estimatedKg + delta);
        return { ...i, estimatedKg: newKg };
      }
      return i;
    }));
  };

  const handleRemoveItem = (catId: string) => {
    setSelectedItems(selectedItems.filter(i => i.categoryId !== catId));
  };

  // Calculate totals
  const totalPoints = selectedItems.reduce((acc, item) => {
    const cat = WASTE_CATEGORIES.find(c => c.id === item.categoryId);
    return acc + (cat ? cat.pointsPerKg * item.estimatedKg : 0);
  }, 0);

  const totalCash = selectedItems.reduce((acc, item) => {
    const cat = WASTE_CATEGORIES.find(c => c.id === item.categoryId);
    return acc + (cat ? cat.cashPerKg * item.estimatedKg : 0);
  }, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phone || !address) return;

    const trackingCode = 'BBL-' + Math.floor(100000 + Math.random() * 900000);
    const newReq: PickupRequest = {
      id: Date.now().toString(),
      trackingCode,
      customerName,
      phone,
      address,
      neighborhood,
      items: selectedItems,
      date: pickupDate,
      timeSlot,
      status: 'pending',
      totalPointsEarned: totalPoints,
      totalCashEarned: totalCash,
      createdAt: new Date().toLocaleDateString('fa-IR')
    };

    setSubmittedRequest(newReq);
    onSubmitSuccess(newReq);
    setStep(3);
  };

  const handleCopyCode = () => {
    if (submittedRequest) {
      navigator.clipboard.writeText(submittedRequest.trackingCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">ثبت درخواست جمع‌آوری پسماند بابل</h3>
              <p className="text-xs text-slate-500 font-medium">اعزام مامور وزن‌کشی و شارژ آنی کیف پول</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 text-slate-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        {step !== 3 && (
          <div className="flex items-center justify-between py-4 border-b border-slate-100 text-xs font-bold">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-emerald-700' : 'text-slate-400'}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] ${step >= 1 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                ۱
              </span>
              <span>نوع و وزن پسماند</span>
            </div>
            <div className="w-12 h-0.5 bg-slate-200" />
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-emerald-700' : 'text-slate-400'}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] ${step >= 2 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                ۲
              </span>
              <span>آدرس و زمان بابل</span>
            </div>
          </div>
        )}

        {/* Step 1: Select Items & Weight */}
        {step === 1 && (
          <div className="py-6 space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-2">
                افزودن انواع پسماند موجود:
              </label>
              <div className="flex flex-wrap gap-2">
                {WASTE_CATEGORIES.map((cat) => {
                  const isAdded = selectedItems.some(i => i.categoryId === cat.id);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleAddItem(cat.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
                        isAdded 
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs' 
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      {cat.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Items List */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-800">
                اقلام انتخاب شده و تخمین وزن (کیلوگرم):
              </label>
              {selectedItems.length === 0 ? (
                <div className="p-4 rounded-2xl bg-amber-50 text-amber-800 text-xs text-center border border-amber-200 font-medium">
                  لطفاً حداقل یک نوع پسماند را از بالا انتخاب کنید.
                </div>
              ) : (
                selectedItems.map((item) => (
                  <div key={item.categoryId} className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="font-bold text-xs text-slate-800">{item.categoryName}</span>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 bg-white px-2 py-1 rounded-xl border border-slate-200 text-xs font-bold">
                        <button 
                          type="button"
                          onClick={() => handleUpdateKg(item.categoryId, -1)}
                          className="p-1 text-slate-500 hover:text-slate-800"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-emerald-800 dir-ltr">{item.estimatedKg} کیلو</span>
                        <button 
                          type="button"
                          onClick={() => handleUpdateKg(item.categoryId, 1)}
                          className="p-1 text-slate-500 hover:text-slate-800"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button 
                        type="button"
                        onClick={() => handleRemoveItem(item.categoryId)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Points & Earnings Estimate */}
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-900">
                <span>پیش‌بینی پاداش کیف پول:</span>
                <span className="text-sm text-emerald-700 font-black">{totalPoints.toLocaleString('fa-IR')} امتیاز</span>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                <span>ارزش معادل نقدی:</span>
                <span className="font-bold text-slate-800">{totalCash.toLocaleString('fa-IR')} تومان</span>
              </div>
            </div>

            <button
              disabled={selectedItems.length === 0}
              onClick={() => setStep(2)}
              className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              مرحله بعدی: ثبت آدرس بابل
              <ArrowRight className="w-4 h-4 -scale-x-100" />
            </button>
          </div>
        )}

        {/* Step 2: Address & Date */}
        {step === 2 && (
          <form onSubmit={handleSubmit} className="py-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">نام و نام خانوادگی *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: علی حسینی"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">شماره همراه بابل *</label>
                <input
                  type="tel"
                  required
                  placeholder="0911XXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 dir-ltr text-right"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">محله بابل *</label>
              <select
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 bg-white"
              >
                {BABOL_NEIGHBORHOODS.map((n, i) => (
                  <option key={i} value={n}>{n}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">نشانی دقیق (خیابان، کوچه، پلاک) *</label>
              <textarea
                required
                rows={2}
                placeholder="مثال: خیابان امیرکبیر، کوچه شهید رجایی، پلاک ۱۲"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">زمان مراجعه مامور</label>
                <select
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 bg-white"
                >
                  <option value="امروز (عصر)">امروز (عصر)</option>
                  <option value="فردا (صبح)">فردا (صبح)</option>
                  <option value="فردا (عصر)">فردا (عصر)</option>
                  <option value="پس‌فردا">پس‌فردا</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">بازه زمانی</label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 bg-white"
                >
                  <option value="۰۹:۰۰ الی ۱۲:۰۰">۰۹:۰۰ الی ۱۲:۰۰</option>
                  <option value="۱۲:۰۰ الی ۱۵:۰۰">۱۲:۰۰ الی ۱۵:۰۰</option>
                  <option value="۱۶:۰۰ الی ۱۹:۰۰">۱۶:۰۰ الی ۱۹:۰۰</option>
                </select>
              </div>
            </div>

            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="py-3 px-5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
              >
                بازگشت
              </button>
              <button
                type="submit"
                className="flex-1 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all text-center"
              >
                تایید نهایی و ثبت درخواست
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Success Confirmation */}
        {step === 3 && submittedRequest && (
          <div className="py-8 text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-slate-900">درخواست شما با موفقیت ثبت شد! 🎉</h3>
              <p className="text-xs text-slate-500 mt-1">
                مامور جمع‌آوری پسماند بابل طبق زمان‌بندی انتخاب شده با شما تماس خواهد گرفت.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 max-w-sm mx-auto space-y-3 text-right">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="text-xs text-slate-500">کد پیگیری درخواست:</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-sm text-emerald-800 dir-ltr">{submittedRequest.trackingCode}</span>
                  <button 
                    onClick={handleCopyCode} 
                    className="text-xs text-slate-400 hover:text-emerald-600 p-1"
                    title="کپی کد"
                  >
                    {copiedCode ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex justify-between text-xs text-slate-700">
                <span>آدرس:</span>
                <span className="font-semibold text-slate-900">{submittedRequest.neighborhood}</span>
              </div>

              <div className="flex justify-between text-xs text-slate-700">
                <span>امتیاز هدیه تخمینی:</span>
                <span className="font-bold text-emerald-600">{submittedRequest.totalPointsEarned} امتیاز</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md"
            >
              متوجه شدم و بستن
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
