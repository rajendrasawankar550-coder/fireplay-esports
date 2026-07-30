import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, ChevronRight, Zap } from 'lucide-react';

export const BannerSlider: React.FC = () => {
  const { banners } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!banners || banners.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % banners.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [banners]);

  if (!banners || banners.length === 0) return null;

  const currentBanner = banners[currentIndex];

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-orange-500/30 shadow-xl shadow-black/60 group">
      {/* Background Image with Dark Overlay */}
      <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-zinc-900">
        <img
          src={currentBanner.imageUrl}
          alt={currentBanner.title}
          className="w-full h-full object-cover transform scale-105 group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/90 via-transparent to-[#09090B]/40" />
      </div>

      {/* Banner Content */}
      <div className="absolute bottom-4 left-4 right-4 text-white z-10 flex flex-col items-start gap-1">
        {currentBanner.tag && (
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-600/90 text-white font-black text-[10px] tracking-wider uppercase shadow-md shadow-orange-600/30">
            <Zap className="w-3 h-3 fill-current" />
            {currentBanner.tag}
          </div>
        )}
        <h2 className="text-lg sm:text-2xl font-black tracking-wide text-white uppercase drop-shadow-md">
          {currentBanner.title}
        </h2>
        <p className="text-xs sm:text-sm text-zinc-300 font-medium drop-shadow">
          {currentBanner.subtitle}
        </p>
      </div>

      {/* Navigation Controls */}
      <button
        onClick={() => setCurrentIndex(prev => (prev === 0 ? banners.length - 1 : prev - 1))}
        className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/60 hover:bg-orange-600/80 text-white transition-all opacity-0 group-hover:opacity-100"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => setCurrentIndex(prev => (prev + 1) % banners.length)}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/60 hover:bg-orange-600/80 text-white transition-all opacity-0 group-hover:opacity-100"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-2 right-4 flex items-center gap-1.5 z-10">
        {banners.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1.5 rounded-full transition-all ${
              idx === currentIndex ? 'w-5 bg-orange-500' : 'w-1.5 bg-zinc-600 hover:bg-zinc-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
