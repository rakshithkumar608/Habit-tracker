import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  isToday,
  isWeekend,
} from "date-fns";


export const getMonthDates = (year, month) => {
  const monthStart = startOfMonth(new Date(year, month));
  const monthEnd = endOfMonth(new Date(year, month));
  const dates = eachDayOfInterval({ start: monthStart, end: monthEnd});

  const firstDayOfWeek = getDay(monthStart);
  const emptyCells = Array(firstDayOfWeek).fill(null);

  return [...emptyCells, ...dates];
};

export const formatDateForDisplay = (date) => {
  return format(date, 'MMM d,YYYY');
};


export const formatDateForAPI = (date) => {
  return format(date, "yyyy-MM-dd");
};

export const isDateToday = (date) => {
  return isToday(date);
};

export const isDateWeekend = (date) => {
  return isWeekend(date);
};

export const getMonthName = (monthIndex) => {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return months[monthIndex];
};