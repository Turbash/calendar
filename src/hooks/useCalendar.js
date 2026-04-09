import { useReducer, useEffect, useCallback, useMemo } from 'react';
import { isBefore, isAfter, format, getRangeKey } from '../utils/date';

const getInitialNotes = () => {
  try {
    return JSON.parse(localStorage.getItem('premium_cal_notes') || '{}');
  } catch {
    return {};
  }
};

const initialState = {
  currentMonth: new Date(new Date().getFullYear(), new Date().getMonth(), 1), // always start on the first of the month
  range: { start: null, end: null },
  hoverDate: null,
  notes: getInitialNotes(),
  themeColor: '#1847f0', // extracted color
  isFlipping: false,
  flipDirection: 1, // 1 forward, -1 backward
  heroImage: 'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&q=80&w=800'
};

function calendarReducer(state, action) {
  switch (action.type) {
    case 'SET_MONTH':
      return { 
        ...state, 
        currentMonth: action.payload.date, 
        isFlipping: true, 
        flipDirection: action.payload.direction 
      };
      
    case 'STOP_FLIP':
      return { ...state, isFlipping: false };

    case 'SELECT_DATE':
      const { date } = action.payload;
      
      // Toggle same date off
      if (state.range.start && !state.range.end && state.range.start.getTime() === date.getTime()) {
        return { ...state, range: { start: null, end: null } };
      }
      
      if (!state.range.start || (state.range.start && state.range.end)) {
        return { ...state, range: { start: date, end: null } };
      } else {
        if (isBefore(date, state.range.start)) {
          return { ...state, range: { start: date, end: state.range.start } };
        }
        return { ...state, range: { start: state.range.start, end: date } };
      }

    case 'SET_HOVER_DATE':
      return { ...state, hoverDate: action.payload };

    case 'SET_NOTE': {
      const newNotes = { ...state.notes, [action.payload.key]: action.payload.note };
      if (!action.payload.note.trim()) {
        delete newNotes[action.payload.key];
      }
      localStorage.setItem('premium_cal_notes', JSON.stringify(newNotes));
      return { ...state, notes: newNotes };
    }

    case 'CLEAR_RANGE':
      return { ...state, range: { start: null, end: null } };

    case 'SET_THEME_COLOR':
      return { ...state, themeColor: action.payload };
      
    case 'SET_HERO_IMAGE':
      return { ...state, heroImage: action.payload };

    default:
      return state;
  }
}

export function useCalendar() {
  const [state, dispatch] = useReducer(calendarReducer, initialState);

  const nextMonth = useCallback(() => {
    const next = new Date(state.currentMonth.getFullYear(), state.currentMonth.getMonth() + 1, 1);
    dispatch({ type: 'SET_MONTH', payload: { date: next, direction: 1 } });
  }, [state.currentMonth]);

  const prevMonth = useCallback(() => {
    const prev = new Date(state.currentMonth.getFullYear(), state.currentMonth.getMonth() - 1, 1);
    dispatch({ type: 'SET_MONTH', payload: { date: prev, direction: -1 } });
  }, [state.currentMonth]);

  const setHoverDate = useCallback((date) => dispatch({ type: 'SET_HOVER_DATE', payload: date }), []);
  const selectDate = useCallback((date) => dispatch({ type: 'SELECT_DATE', payload: { date } }), []);
  const setNote = useCallback((key, note) => dispatch({ type: 'SET_NOTE', payload: { key, note } }), []);
  const clearRange = useCallback(() => dispatch({ type: 'CLEAR_RANGE' }), []);
  const setThemeColor = useCallback((color) => dispatch({ type: 'SET_THEME_COLOR', payload: color }), []);
  const setHeroImage = useCallback((url) => dispatch({ type: 'SET_HERO_IMAGE', payload: url }), []);
  const stopFlip = useCallback(() => dispatch({ type: 'STOP_FLIP' }), []);
  
  // Memoized Range Helper
  const currentSelectionKey = useMemo(() => 
    getRangeKey(state.range.start, state.range.end),
    [state.range]
  );
  
  const currentNote = useMemo(() => 
    state.notes[currentSelectionKey] || '',
    [state.notes, currentSelectionKey]
  );

  return { 
    state, 
    nextMonth, 
    prevMonth, 
    setHoverDate, 
    selectDate, 
    setNote, 
    clearRange, 
    setThemeColor, 
    setHeroImage,
    stopFlip,
    currentSelectionKey,
    currentNote
  };
}