import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import { getFirestore } from "firebase/app";
import {
  startOfMonth,
  endOfMonth,
  startOfYear,
  endOfYear,
  eachDayOfInterval,
  eachMonthOfInterval,
  format,
  parseISO,
} from "date-fns";

const db = getFirestore();

export const getMonthlyAnalytics = async (userId, year, month) => {
  try {
    // Get the start and end dates for the specified month
    const monthStart = startOfMonth(new Date(year, month));
    const monthEnd = endOfMonth(new Date(year, month));

    // Format dates for Firestore queries
    const startDateStr = format(monthStart, "yyyy-MM-dd");
    const endDateStr = format(monthEnd, "yyyy-MM-dd");

    // Get all habit entries for the user in the specified month
    const entriesQuery = query(
      collection(db, "habitEntries"),
      where("userId", "==", userId),
      where("date", ">=", startDateStr),
      where("date", "<=", endDateStr),
      orderBy("date")
    );

    const entriesSnapshot = await getDocs(entriesQuery);
    const entries = [];
    entriesSnapshot.forEach((doc) => {
      entries.push({ entryId: doc.id, ...doc.data() });
    });

    // Get all active habits for the user
    const habitsQuery = query(
      collection(db, "habits"),
      where("userId", "==", userId),
      where("isActive", "==", true)
    );

    const habitsSnapshot = await getDocs(habitsQuery);
    const habits = [];
    habitsSnapshot.forEach((doc) => {
      habits.push({ habitId: doc.id, ...doc.data() });
    });

    // Get all days in the month
    const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

    // Calculate daily data
    const dailyData = daysInMonth.map((day) => {
      const dayStr = format(day, "yyyy-MM-dd");
      const dayEntries = entries.filter((entry) => entry.date === dayStr);
      const totalHabits = habits.length;
      const completedTasks = dayEntries.filter(
        (entry) => entry.completed
      ).length;
      const completionPercentage =
        totalHabits > 0 ? (completedTasks / totalHabits) * 100 : 0;

      return {
        date: dayStr,
        totalHabits,
        completedTasks,
        missedTasks: totalHabits - completedTasks,
        completionPercentage,
      };
    });

    // Calculate monthly totals
    const totalHabits = habits.length;
    const totalPossibleTasks = totalHabits * daysInMonth.length;
    const completedTasks = entries.filter((entry) => entry.completed).length;
    const missedTasks = totalPossibleTasks - completedTasks;
    const completionPercentage =
      totalPossibleTasks > 0 ? (completedTasks / totalPossibleTasks) * 100 : 0;

    return {
      totalHabits,
      completedTasks,
      missedTasks,
      completionPercentage,
      dailyData,
    };
  } catch (error) {
    console.error("Error getting monthly analytics:", error);
    throw error;
  }
};

export const getYearlyAnalytics = async (userId, year) => {
  try {
    // Get the start and end dates for the specified year
    const yearStart = startOfYear(new Date(year, 0, 1));
    const yearEnd = endOfYear(new Date(year, 0, 1));

    // Format dates for Firestore queries
    const startDateStr = format(yearStart, "yyyy-MM-dd");
    const endDateStr = format(yearEnd, "yyyy-MM-dd");

    // Get all habit entries for the user in the specified year
    const entriesQuery = query(
      collection(db, "habitEntries"),
      where("userId", "==", userId),
      where("date", ">=", startDateStr),
      where("date", "<=", endDateStr),
      orderBy("date")
    );

    const entriesSnapshot = await getDocs(entriesQuery);
    const entries = [];
    entriesSnapshot.forEach((doc) => {
      entries.push({ entryId: doc.id, ...doc.data() });
    });

    // Get all active habits for the user
    const habitsQuery = query(
      collection(db, "habits"),
      where("userId", "==", userId),
      where("isActive", "==", true)
    );

    const habitsSnapshot = await getDocs(habitsQuery);
    const habits = [];
    habitsSnapshot.forEach((doc) => {
      habits.push({ habitId: doc.id, ...doc.data() });
    });

    // Get all months in the year
    const monthsInYear = eachMonthOfInterval({
      start: yearStart,
      end: yearEnd,
    });

    // Calculate monthly data
    const monthlyData = monthsInYear.map((month) => {
      const monthStart = startOfMonth(month);
      const monthEnd = endOfMonth(month);
      const monthStartStr = format(monthStart, "yyyy-MM-dd");
      const monthEndStr = format(monthEnd, "yyyy-MM-dd");

      const monthEntries = entries.filter(
        (entry) => entry.date >= monthStartStr && entry.date <= monthEndStr
      );

      const daysInMonth = eachDayOfInterval({
        start: monthStart,
        end: monthEnd,
      });
      const totalHabits = habits.length;
      const totalPossibleTasks = totalHabits * daysInMonth.length;
      const completedTasks = monthEntries.filter(
        (entry) => entry.completed
      ).length;
      const missedTasks = totalPossibleTasks - completedTasks;
      const completionPercentage =
        totalPossibleTasks > 0
          ? (completedTasks / totalPossibleTasks) * 100
          : 0;

      return {
        month: format(month, "MMM"),
        monthIndex: month.getMonth(),
        totalHabits,
        completedTasks,
        missedTasks,
        completionPercentage,
      };
    });

    // Calculate yearly totals
    const totalHabits = habits.length;
    const totalPossibleTasks = totalHabits * 365; // Simplified, not accounting for leap year
    const completedTasks = entries.filter((entry) => entry.completed).length;
    const missedTasks = totalPossibleTasks - completedTasks;
    const completionPercentage =
      totalPossibleTasks > 0 ? (completedTasks / totalPossibleTasks) * 100 : 0;

    return {
      totalHabits,
      completedTasks,
      missedTasks,
      completionPercentage,
      monthlyData,
    };
  } catch (error) {
    console.error("Error getting yearly analytics:", error);
    throw error;
  }
};

// Additional helper function to get habit-specific analytics
export const getHabitAnalytics = async (
  userId,
  habitId,
  startDate,
  endDate
) => {
  try {
    // Format dates for Firestore queries
    const startDateStr = format(startDate, "yyyy-MM-dd");
    const endDateStr = format(endDate, "yyyy-MM-dd");

    // Get all entries for the specific habit in the date range
    const entriesQuery = query(
      collection(db, "habitEntries"),
      where("userId", "==", userId),
      where("habitId", "==", habitId),
      where("date", ">=", startDateStr),
      where("date", "<=", endDateStr),
      orderBy("date")
    );

    const entriesSnapshot = await getDocs(entriesQuery);
    const entries = [];
    entriesSnapshot.forEach((doc) => {
      entries.push({ entryId: doc.id, ...doc.data() });
    });

    // Get the habit details
    const habitDoc = await getDocs(
      query(collection(db, "habits"), where("habitId", "==", habitId))
    );

    let habit = null;
    habitDoc.forEach((doc) => {
      habit = { habitId: doc.id, ...doc.data() };
    });

    // Calculate analytics
    const totalDays = eachDayOfInterval({
      start: startDate,
      end: endDate,
    }).length;
    const completedDays = entries.filter((entry) => entry.completed).length;
    const missedDays = totalDays - completedDays;
    const completionPercentage =
      totalDays > 0 ? (completedDays / totalDays) * 100 : 0;

    // Calculate streaks
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;

    // Sort entries by date
    entries.sort((a, b) => a.date.localeCompare(b.date));

    entries.forEach((entry) => {
      if (entry.completed) {
        tempStreak++;
        if (tempStreak > longestStreak) {
          longestStreak = tempStreak;
        }
        // Check if this is the most recent entry
        if (entry.date === format(new Date(), "yyyy-MM-dd")) {
          currentStreak = tempStreak;
        }
      } else {
        tempStreak = 0;
      }
    });

    return {
      habit,
      totalDays,
      completedDays,
      missedDays,
      completionPercentage,
      currentStreak,
      longestStreak,
      entries,
    };
  } catch (error) {
    console.error("Error getting habit analytics:", error);
    throw error;
  }
};
