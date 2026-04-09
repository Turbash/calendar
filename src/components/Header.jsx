import React from 'react';
import { format } from '../utils/date';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';

export default function Header({ cal }) {
  const { state: { currentMonth, heroImage, themeColor }, nextMonth, prevMonth } = cal;

  return (
    <div className="relative h-64 w-full flex-shrink-0 transition-all overflow-hidden bg-gray-100 rounded-tr-3xl">
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
      
      {/* Controls & Nav */}
      <div className="absolute inset-x-0 top-0 p-6 flex justify-between items-start text-white/90">
        <button 
          onClick={prevMonth}
          className="p-2 backdrop-blur-md bg-white/10 hover:bg-white/20 rounded-full transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextMonth}
          className="p-2 backdrop-blur-md bg-white/10 hover:bg-white/20 rounded-full transition-colors"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Date Display */}
      <div className="absolute bottom-6 left-8 text-white drop-shadow-md">
        <div className="text-sm font-space uppercase tracking-widest opacity-80 mb-1">
          {format(currentMonth, 'yyyy')}
        </div>
        <div className="text-6xl font-cormorant italic font-medium tracking-tight">
          {format(currentMonth, 'MMMM')}
        </div>
      </div>

      {/* SVG Wave */}
      <svg className="absolute bottom-0 left-0 w-full h-6 translate-y-[1px]" preserveAspectRatio="none" viewBox="0 0 1440 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0,32 L1440,32 L1440,16 C1200,32 960,0 720,0 C480,0 240,32 0,16 L0,32 Z" fill="#ffffff" opacity="0.6"/>
        <path d="M0,32 L1440,32 L1440,24 C1200,40 960,8 720,8 C480,8 240,40 0,24 L0,32 Z" fill="#ffffff"/>
      </svg>
    </div>
  );
}