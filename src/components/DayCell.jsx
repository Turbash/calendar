import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';
import { isSameDay, isSameMonth, isWithinInterval, isBefore, format } from '../utils/date';

export default function DayCell({ date, cal, index }) {
  const { state: { currentMonth, range, hoverDate, themeColor, notes }, setHoverDate, selectDate } = cal;

  const isCurrentMonth = useMemo(() => isSameMonth(date, currentMonth), [date, currentMonth]);
  const isToday = useMemo(() => isSameDay(date, new Date()), [date]);
  const isStart = useMemo(() => range.start && isSameDay(date, range.start), [date, range.start]);
  const isEnd = useMemo(() => range.end && isSameDay(date, range.end), [date, range.end]);
  
  const inRange = useMemo(() => {
    if (!range.start || !range.end) return false;
    return isWithinInterval(date, { start: range.start, end: range.end });
  }, [date, range.start, range.end]);

  const inHoverRange = useMemo(() => {
    if (!range.start || range.end || !hoverDate || isSameDay(date, range.start)) return false;
    const start = range.start;
    const end = hoverDate;
    if (isBefore(end, start)) return isWithinInterval(date, { start: end, end: start });
    return isWithinInterval(date, { start: start, end: end });
  }, [date, range.start, range.end, hoverDate]);

  const hasNote = useMemo(() => !!notes[format(date, 'yyyy-MM-dd')], [notes, date]);

  const isLeftEdge = index % 7 === 0;
  const isRightEdge = index % 7 === 6;
  const baseColor = themeColor || '#1847f0';

  const itemVariants = {
    enter: { opacity: 0, scale: 0.9 },
    center: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 350, damping: 25 } }
  };

  return (
    <motion.button
      variants={itemVariants}
      onClick={() => selectDate(date)}
      onMouseEnter={() => setHoverDate(date)}
      onMouseLeave={() => setHoverDate(null)}
      whileHover={{ zIndex: 40, transition: { duration: 0.12, ease: "easeOut" } }}
      whileTap={{ scale: 0.94, transition: { duration: 0.08 } }}
      className={cn(
        "relative flex items-center justify-center w-full h-full select-none outline-none group cursor-pointer",
        !isCurrentMonth && "text-black/20",
        isCurrentMonth && "text-black/70"
      )}
    >
      <div 
        className={cn(
          "absolute inset-y-[2px] transition-colors duration-200 ease-out z-0",
          (isStart && !isEnd && (hoverDate || range.end)) ? "right-0 left-[50%]" : "",
          (isEnd && !isStart) ? "left-0 right-[50%]" : "",
          (inRange && !isStart && !isEnd) ? "inset-x-0" : "", 
          (inHoverRange && !inRange && !isStart) ? "inset-x-0" : "",
          (isLeftEdge || isStart) && "rounded-l-[14px]",
          (isRightEdge || isEnd) && "rounded-r-[14px]"
        )}
        style={{
          backgroundColor: (inRange || (isStart && range.end) || isEnd) ? `${baseColor}18` : 
                           (inHoverRange || (isStart && hoverDate)) ? 'rgba(0,0,0,0.03)' : 'transparent',
        }}
      />

      <div 
        className={cn(
          "relative z-10 w-[36px] h-[36px] flex items-center justify-center rounded-xl text-[13.5px] font-medium transition-all duration-[220ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.14]",
          isToday && !isStart && !isEnd && "text-black/90 shadow-[inset_0_0_0_1.5px_currentColor]",
          !isStart && !isEnd && !inRange && !inHoverRange && "group-hover:bg-black/5 group-hover:text-black",
          (isStart || isEnd) && "text-white shadow-md scale-[1.08] group-hover:scale-[1.12]",
          inRange && !isStart && !isEnd && "text-black/80 font-semibold"
        )}
        style={{
          backgroundColor: (isStart || isEnd) ? baseColor : undefined,
          boxShadow: (isStart || isEnd) ? `0 6px 16px -4px ${baseColor}80` : undefined,
        }}
      >
        {format(date, 'd')}
      </div>

      {hasNote && (
        <div 
          className={cn(
            "absolute top-[6px] right-[50%] translate-x-[11px] w-[5px] h-[5px] rounded-full z-20 transition-transform scale-100 group-hover:scale-125",
            (isStart || isEnd) ? "bg-white/90 shadow-sm" : "bg-amber-400"
          )}
        />
      )}
    </motion.button>
  );
}