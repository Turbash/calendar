import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, addMonths, subMonths, isSameMonth, isSameDay, isWithinInterval, isBefore, isAfter, eachDayOfInterval, format, formatISO } from "date-fns";

export const getGridDays = (currentDate) => {
  const start = startOfWeek(startOfMonth(currentDate), { weekStartsOn: 1 });
  // Always get exactly 6 weeks (42 days)
  let end = endOfWeek(endOfMonth(currentDate), { weekStartsOn: 1 });
  const days = eachDayOfInterval({ start, end });
  
  while (days.length < 42) {
    const lastDate = days[days.length - 1];
    days.push(new Date(lastDate.getFullYear(), lastDate.getMonth(), lastDate.getDate() + 1));
  }
  
  return days.slice(0, 42); // ensure strict 6 rows x 7 cols
};

export const getRangeKey = (start, end) => {
  if (!start) return null;
  if (!end) return format(start, 'yyyy-MM-dd');
  return `range_${format(start, 'yyyy-MM-dd')}_${format(end, 'yyyy-MM-dd')}`;
};

export { format, formatISO, isSameMonth, isSameDay, isWithinInterval, isBefore, isAfter, addMonths, subMonths };