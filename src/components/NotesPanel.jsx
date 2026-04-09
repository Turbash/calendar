import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, differenceInDays } from 'date-fns';
import { BookOpen, X, Sparkles } from 'lucide-react';

const getContextLabel = (start, end) => {
  if (!start) return "";
  if (!end) return "Single Day Focus";
  const days = differenceInDays(end, start) + 1;
  const startDay = start.getDay();
  const endDay = end.getDay();
  if (days === 2 || days === 3) {
    if (startDay === 5 || startDay === 6 || endDay === 0) return "Weekend Plan";
    return "Short Stretch";
  }
  if (days === 7) return "Full Week Sprint";
  if (days > 7 && days <= 14) return "Two Week Arc";
  if (days > 14) return "Extended Horizon";
  return `${days}-Day Mission`;
};

export default function NotesPanel({ cal }) {
  const { state: { range, themeColor }, setNote, clearRange, currentSelectionKey, currentNote } = cal;
  
  const [localNote, setLocalNote] = useState(currentNote || "");
  
  useEffect(() => { setLocalNote(currentNote || ""); }, [currentNote]);

  const handleNoteChange = (e) => {
    setLocalNote(e.target.value);
    setNote(currentSelectionKey, e.target.value);
  };

  const isRange = range.start && range.end;
  const isSingle = range.start && !range.end;
  const isSelected = isRange || isSingle;
  const contextLabel = getContextLabel(range.start, range.end);
  
  return (
    <div className="w-full h-full flex flex-col relative">
      <div className="flex items-center justify-between mb-[28px] pb-4 border-b border-black/[0.06]">
        <div className="flex flex-col">
          <h2 className="font-space text-[10px] tracking-[0.2em] font-bold text-black/50 overflow-hidden">
            <span className="block">JOURNAL</span>
          </h2>
          <AnimatePresence mode="wait">
            {isSelected && (
              <motion.span 
                key="context" initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -10 }}
                className="text-[13px] font-cormorant italic font-medium leading-none mt-1"
                style={{ color: themeColor }}
              >
                {contextLabel}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!isSelected ? (
          <motion.div 
            key="empty" initial={{ opacity: 0, filter: "blur(4px)" }} animate={{ opacity: 1, filter: "blur(0px)", transition: { duration: 0.4 } }} exit={{ opacity: 0, filter: "blur(4px)", transition: { duration: 0.2 } }}
            className="flex-1 flex flex-col items-center justify-center text-center px-4 relative group cursor-default"
          >
            <motion.div 
              animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="w-[60px] h-[60px] rounded-full bg-black/[0.02] flex items-center justify-center text-black/20 mb-6 relative border border-black/[0.04]"
            >
              <Sparkles size={20} strokeWidth={1.5} />
              <div className="absolute inset-0 border border-black/5 rounded-full scale-125 opacity-0 group-hover:scale-[1.35] group-hover:opacity-100 transition-all duration-700 ease-out" />
            </motion.div>
            <p className="text-black/50 font-outfit text-[15px] font-medium tracking-tight">Select a date tier</p>
            <p className="text-black/30 font-outfit text-[13px] mt-1">to map out your timeline</p>
          </motion.div>
        ) : (
          <motion.div
            key="selected-note" initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 300, damping: 25 } }}
            exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
            className="flex flex-col flex-1 bg-white rounded-[20px] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.06)] border border-black/[0.04] overflow-hidden relative"
          >
            <div className="px-5 py-[18px] text-white flex justify-between items-start z-10 transition-colors duration-500" style={{ backgroundColor: themeColor }}>
              <div className="flex flex-col gap-1.5">
                <span className="font-space text-[9px] uppercase tracking-[0.1em] opacity-80 leading-none">
                  {isRange ? `${differenceInDays(range.end, range.start) + 1} Days Block` : 'Target'}
                </span>
                <span className="font-outfit font-medium text-[17px] leading-none tracking-tight">
                  {isRange ? `${format(range.start, 'MMM d')} \u2192 ${format(range.end, 'MMM d')}` : format(range.start, 'MMMM d, yyyy')}
                </span>
              </div>
              <button onClick={clearRange} className="p-[5px] bg-black/10 hover:bg-black/20 rounded-full transition-colors cursor-pointer text-white hover:scale-105 active:scale-95 mt-[-2px] mr-[-2px]">
                <X size={14} strokeWidth={2.5} />
              </button>
            </div>

            <div className="p-5 flex-1 flex flex-col relative bg-[#fcfcfc]">
              <textarea
                value={localNote} onChange={handleNoteChange} placeholder="Capture intelligence here..."
                className="w-full h-full min-h-[160px] bg-transparent resize-none outline-none font-outfit text-[14.5px] text-black/80 leading-[26px] placeholder:text-black/25 z-10 p-0"
              />
              <div className="absolute inset-0 pointer-events-none px-5 pt-[22px] flex flex-col overflow-hidden opacity-50">
                {[...Array(10)].map((_, i) => <div key={i} className="flex-none h-[26px] border-b border-black/[0.05]" />)}
              </div>
            </div>
            
            <div className="px-5 py-3.5 bg-white border-t border-black/[0.04] flex items-center justify-between text-[11px] text-black/40 font-medium tracking-wide">
              {localNote.length > 0 ? (
                <span className="flex items-center gap-1.5 text-black/60"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80 shadow-[0_0_8px_rgba(16,185,129,0.5)]" /> Synced</span>
              ) : <span>Drafting mode...</span>}
              <BookOpen size={14} className={localNote.length > 0 ? "text-black/40" : "text-black/15"} strokeWidth={1.5} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}