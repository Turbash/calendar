import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { getGridDays } from '../utils/date';
import DayCell from './DayCell';

const WEEKDAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

const containerVariants = {
  enter: { opacity: 0 },
  center: { 
    opacity: 1,
    transition: { staggerChildren: 0.015, delayChildren: 0.05 }
  },
  exit: { opacity: 0 }
};

export default function Grid({ cal }) {
  const { state: { currentMonth } } = cal;
  const days = useMemo(() => getGridDays(currentMonth), [currentMonth]);

  return (
    <div className="flex-1 flex flex-col h-full font-outfit text-sm">
      <div className="grid grid-cols-7 mb-2 px-1">
        {WEEKDAYS.map((day) => (
          <div key={day} className="text-center text-[10px] font-space uppercase tracking-[0.15em] text-black/30 font-medium">
            {day}
          </div>
        ))}
      </div>
      <motion.div 
        variants={containerVariants} initial="enter" animate="center" exit="exit"
        className="flex-1 grid grid-cols-7 grid-rows-6 gap-y-1 relative z-10 w-full h-full min-h-[360px] isolation-auto px-1"
      >
        {days.map((date, i) => (
          <DayCell key={date.toISOString()} date={date} cal={cal} index={i} />
        ))}
      </motion.div>
    </div>
  );
}