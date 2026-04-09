import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FastAverageColor } from 'fast-average-color';
import { useCalendar } from '../hooks/useCalendar';
import Header from './Header';
import Grid from './Grid';
import NotesPanel from './NotesPanel';

const MONTH_IMAGES = {
  0: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1200&q=80",
  1: "https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=1200&q=80",
  2: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=80",
  3: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
  4: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=1200&q=80",
  5: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?auto=format&fit=crop&w=1200&q=80",
  6: "https://images.unsplash.com/photo-1476231682828-37e571bc172f?auto=format&fit=crop&w=1200&q=80",
  7: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1200&q=80",
  8: "https://images.unsplash.com/photo-1508804052814-cd3ba865a116?auto=format&fit=crop&w=1200&q=80",
  9: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1200&q=80",
  10: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
  11: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
};

export default function Calendar() {
  const cal = useCalendar();
  const { state: { currentMonth, themeColor, flipDirection, heroImage }, stopFlip, setThemeColor, setHeroImage } = cal;
  
  useEffect(() => {
    setHeroImage(MONTH_IMAGES[currentMonth.getMonth()]);
  }, [currentMonth.getMonth(), setHeroImage]);

  useEffect(() => {
    const fac = new FastAverageColor();
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.src = heroImage;
    img.onload = () => {
      fac.getColorAsync(img, { algorithm: 'dominant' })
        .then(color => setThemeColor(color.hex))
        .catch(e => console.log(e));
    };
    return () => fac.destroy();
  }, [heroImage, setThemeColor]);

  const flipVariants = {
    enter: (direction) => ({
      rotateX: direction > 0 ? -80 : 80,
      y: direction > 0 ? -30 : 30,
      rotateZ: direction > 0 ? -2 : 2,
      opacity: 0,
      scale: 0.88,
      filter: "blur(12px)"
    }),
    center: {
      rotateX: 0,
      y: 0,
      rotateZ: 0,
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.75,
        ease: [0.16, 1, 0.3, 1] // Ultra-smooth Apple-like elegant curve
      }
    },
    exit: (direction) => ({
      rotateX: direction > 0 ? 80 : -80,
      y: direction > 0 ? 30 : -30,
      rotateZ: direction > 0 ? 2 : -2,
      opacity: 0,
      scale: 0.88,
      filter: "blur(12px)",
      transition: { 
        duration: 0.35, 
        ease: [0.4, 0, 1, 1] // Crisp accelerating exit
      }
    })
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 sm:p-8 transition-colors duration-1000 ease-[cubic-bezier(0.2,0.8,0.2,1)] font-outfit"
      style={{ backgroundColor: `${themeColor}12` }}
    >
      <motion.div 
        layout
        className="relative w-full max-w-4xl flex flex-col md:flex-row shadow-2xl rounded-3xl overflow-hidden bg-white/95 backdrop-blur-2xl border border-white/50"
        style={{ boxShadow: `0 32px 80px -16px ${themeColor}30, inset 0 1px 1px rgba(255,255,255,0.8)` }}
      >
        <div className="absolute top-0 left-0 right-0 flex justify-evenly px-8 md:px-32 z-50 h-3 items-start pointer-events-none opacity-60 mix-blend-multiply">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="w-[5px] h-3.5 rounded-b-full shadow-inner bg-gradient-to-t from-black/20 to-black/5 border-x border-[#0000000a]"></div>
          ))}
        </div>

        <div className="w-full md:w-[320px] bg-white/50 border-b md:border-b-0 md:border-r border-black/[0.04] p-6 lg:p-8 flex flex-col z-10 shrink-0">
          <NotesPanel cal={cal} />
        </div>

        <div className="flex-1 flex flex-col relative z-20 bg-[#fdfdfd]" style={{ perspective: 1600 }}>
          <AnimatePresence custom={flipDirection} initial={false} mode="popLayout">
            <motion.div
              key={currentMonth.toISOString()}
              custom={flipDirection} variants={flipVariants} initial="enter" animate="center" exit="exit"
              onAnimationComplete={() => stopFlip()}
              className="flex-1 flex flex-col h-full transform-origin-top"
              style={{ transformOrigin: 'top center' }}
            >
              <Header cal={cal} />
              <div className="flex-1 flex flex-col px-6 pb-6 pt-4">
                <Grid cal={cal} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}