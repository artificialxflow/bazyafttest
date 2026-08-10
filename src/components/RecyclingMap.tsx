import React, { useState, useEffect } from 'react';
import { BABOL_RECYCLING_CENTRES } from '../data/babolData';
import { RecyclingCenter } from '../types';
import { MapPin, Navigation, Phone, Clock, Star, Search } from 'lucide-react';

export const RecyclingMap: React.FC = () => {
  const [selectedCenter, setSelectedCenter] = useState<RecyclingCenter>(BABOL_RECYCLING_CENTRES[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCenters = BABOL_RECYCLING_CENTRES.filter(c => 
    c.name.includes(searchQuery) || c.address.includes(searchQuery) || c.neighborhood.includes(searchQuery)
  );

  return (
    <section id="centers" className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-3 border border-emerald-200">
            📍 شعب و غرفه‌های فعال بابل
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            نقشه مراکز و خدمات بازیافت بابل 🗺️
          </h2>
          <p className="text-slate-600 text-sm mt-2 font-medium">
            موقعیت مکانی غرفه‌ها و ایستگاه‌های تحویل حضوری پسماند در شهر بابل
          </p>
        </div>

        {/* Map and Centers List Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Right Side: List of Centers (RTL) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Search Box */}
            <div className="relative">
              <input
                type="text"
                placeholder="جستجو در محلات بابل (امیرکبیر، مدرس، کاوه...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-10 py-3 rounded-2xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-emerald-500 shadow-xs"
              />
              <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 right-3.5" />
            </div>

            {/* Centers List */}
            <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
              {filteredCenters.map((center) => {
                const isSelected = selectedCenter.id === center.id;
                return (
                  <div
                    key={center.id}
                    onClick={() => setSelectedCenter(center)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      isSelected 
                        ? 'bg-emerald-50/90 border-emerald-500 shadow-sm ring-1 ring-emerald-500' 
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                          isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}>
                          <MapPin className="w-4 h-4" />
                        </div>
                        <h4 className="font-bold text-slate-900 text-sm">{center.name}</h4>
                      </div>
                      
                      <span className="text-xs font-extrabold text-emerald-700 bg-emerald-100/80 px-2.5 py-1 rounded-lg">
                        {center.distanceKm.toLocaleString('fa-IR')} کیلومتر
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 font-medium mb-3 line-clamp-1">
                      {center.address}
                    </p>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-100 pt-2">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {center.workingHours}
                      </span>
                      <span className="flex items-center gap-1 text-amber-600 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {center.rating.toLocaleString('fa-IR')}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Left Side: Interactive Map Visualizer */}
          <div className="lg:col-span-7">
            <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-md">
              
              {/* Map Canvas Frame */}
              <div className="relative w-full h-[400px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                {/* Simulated OpenStreetMap Interactive View for Babol */}
                <iframe 
                  title="نقشه مراکز بازیافت بابل"
                  width="100%" 
                  height="100%" 
                  frameBorder="0" 
                  scrolling="no" 
                  marginHeight={0} 
                  marginWidth={0} 
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=52.65,36.52,52.71,36.58&layer=mapnik&marker=${selectedCenter.lat},${selectedCenter.lng}`}
                  className="w-full h-full grayscale-[0.2] contrast-[1.05]"
                />

                {/* Floating Active Center Overlay Card */}
                <div className="absolute bottom-4 right-4 left-4 sm:right-4 sm:left-auto sm:max-w-xs bg-slate-900/90 backdrop-blur-md text-white p-4 rounded-2xl shadow-xl border border-slate-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded border border-emerald-500/30">
                      ایستگاه فعال تحویل
                    </span>
                    <span className="text-xs text-amber-300 font-bold flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-300" />
                      {selectedCenter.rating}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white mb-1">{selectedCenter.name}</h3>
                  <p className="text-[11px] text-slate-300 mb-3">{selectedCenter.address}</p>

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                    <a
                      href={`tel:${selectedCenter.phone}`}
                      className="flex-1 py-1.5 px-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[11px] font-bold text-center flex items-center justify-center gap-1"
                    >
                      <Phone className="w-3 h-3 text-emerald-400" />
                      تماس
                    </a>
                    <a
                      href={`https://maps.google.com/?q=${selectedCenter.lat},${selectedCenter.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-1.5 px-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-[11px] font-bold text-center flex items-center justify-center gap-1"
                    >
                      <Navigation className="w-3 h-3" />
                      مسیریابی
                    </a>
                  </div>
                </div>

              </div>

              {/* Map Footer Note */}
              <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-2 font-medium">
                <span>📍 تمام غرفه‌های بابل دارای ترازوهای استاندارد وزن‌کشی الکترونیکی هستند</span>
                <span className="text-emerald-700 font-bold">پشتیبانی: ۰۱۱-۳۲۲۵۶۷۸۹</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
