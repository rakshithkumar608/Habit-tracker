import { format, subDays, differenceInDays, parseISO } from "date-fns";

export const getCurrentStreak = (habits, entries) => {
  if (habits.length === 0 || entries.length === 0) return 0;

  // Get today's date
  const today = new Date();
  const todayStr = format(today, "yyyy-MM-dd");

  // Check if all habits were completed today
  const todayEntries = entries.filter((entry) => entry.date === todayStr);
  const completedToday = todayEntries.filter((entry) => entry.completed).length;

  if (completedToday !== habits.length) {
    // If not all habits were completed today, check yesterday
    const yesterday = subDays(today, 1);
    const yesterdayStr = format(yesterday, "yyyy-MM-dd");

    const yesterdayEntries = entries.filter(
      (entry) => entry.date === yesterdayStr
    );
    const completedYesterday = yesterdayEntries.filter(
      (entry) => entry.completed
    ).length;

    if (completedYesterday !== habits.length) {
      return 0; // No streak
    }
  }

  // Calculate streak by checking backwards from today
  let streak = 0;
  let currentDate = today;

  while (true) {
    const dateStr = format(currentDate, "yyyy-MM-dd");
    const dayEntries = entries.filter((entry) => entry.date === dateStr);
    const completed = dayEntries.filter((entry) => entry.completed).length;

    if (completed === habits.length) {
      streak++;
      currentDate = subDays(currentDate, 1);
    } else {
      break;
    }
  }

  return streak;
};

export const getLongestStreak = (habits, entries) => {
  if (habits.length === 0 || entries.length === 0) return 0;

  // Get all unique dates from entries
  const uniqueDates = [...new Set(entries.map((entry) => entry.date))].sort();

  let longestStreak = 0;
  let currentStreak = 0;

  for (const dateStr of uniqueDates) {
    const dayEntries = entries.filter((entry) => entry.date === dateStr);
    const completed = dayEntries.filter((entry) => entry.completed).length;

    if (completed === habits.length) {
      currentStreak++;
      longestStreak = Math.max(longestStreak, currentStreak);
    } else {
      currentStreak = 0;
    }
  }

  return longestStreak;
};

export const calculateCompletionPercentage = (habits, entries, totalDays) => {
  if (habits.length === 0 || totalDays === 0) return 0;

  const totalPossible = habits.length * totalDays;
  const completed = entries.filter((entry) => entry.completed).length;

  return (completed / totalPossible) * 100;
};
