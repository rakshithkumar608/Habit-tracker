import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import QuickStats from "./QuickStats";
import ProgressBar from "./ProgressBar";
import { getAuth } from "firebase/auth";
import { getHabits, getHabitEntries } from "../services/habitServices";
import {
  calculateCompletionPercentage,
  getCurrentStreak,
} from "../utils/streakUtils";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isToday,
} from "date-fns";
import { NotificationContext } from "../notifications/NotificationContext";

const DashboardHome = () => {
  const [habits, setHabits] = useState([]);
  const [todayEntries, setTodayEntries] = useState([]);
  const [monthlyCompletion, setMonthlyCompletion] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [loading, setLoading] = useState(true);
  const { showDailySummary, showStreakMilestone, scheduleReminders } =
    useContext(NotificationContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const auth = getAuth();
        const user = auth.currentUser;

        if (user) {
          const userHabits = await getHabits(user.uid);
          setHabits(userHabits);

          // Get today's entries
          const today = format(new Date(), "yyyy-MM-dd");
          const entries = await getHabitEntries(user.uid, today, today);
          setTodayEntries(entries);

          // Calculate monthly completion
          const now = new Date();
          const monthStart = startOfMonth(now);
          const monthEnd = endOfMonth(now);
          const monthDays = eachDayOfInterval({
            start: monthStart,
            end: monthEnd,
          });

          const monthEntries = await getHabitEntries(
            user.uid,
            format(monthStart, "yyyy-MM-dd"),
            format(monthEnd, "yyyy-MM-dd")
          );

          const completion = calculateCompletionPercentage(
            userHabits,
            monthEntries,
            monthDays.length
          );
          setMonthlyCompletion(completion);

          // Calculate current streak
          const streak = getCurrentStreak(userHabits, monthEntries);
          setCurrentStreak(streak);

          // Show notifications
          const completedToday = entries.filter((e) => e.completed).length;
          showDailySummary(completedToday, userHabits.length);
          showStreakMilestone(streak);
          scheduleReminders(userHabits);
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [showDailySummary, showStreakMilestone, scheduleReminders]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4f46e5]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome to Habit Tracker 2026
          </h1>
          <p className="mt-1 text-gray-600">
            Track your daily habits and build a better routine
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <QuickStats
          totalHabits={habits.length}
          completedToday={todayEntries.filter((e) => e.completed).length}
          monthlyCompletion={monthlyCompletion}
          currentStreak={currentStreak}
        />

        <div className="bg-white p-6 shadow rounded-lg">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            Monthly Progress
          </h2>
          <ProgressBar value={monthlyCompletion} />
        </div>
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium text-gray-900">
              Today's Habits
            </h2>
            <Link
              to={`/dashboard/2026/${format(new Date(), "MMMM").toLowerCase()}`}
              className="text-sm font-medium text-[#4f46e5] hover:text-[#6366f1]"
            >
              View Month
            </Link>
          </div>

          {habits.length === 0 ? (
            <div className="text-center py-6">
              <p className="text-gray-500">
                No habits yet. Create your first habit to get started!
              </p>
              <Link
                to={`/dashboard/2026/${format(
                  new Date(),
                  "MMMM"
                ).toLowerCase()}`}
                className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#4f46e5] hover:bg-[#6366f1] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4f46e5]"
              >
                Add Habit
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {habits.map((habit) => {
                const todayEntry = todayEntries.find(
                  (e) => e.habitId === habit.habitId
                );
                const isCompleted = todayEntry?.completed || false;

                return (
                  <div
                    key={habit.habitId}
                    className="flex items-center justify-between p-3 border border-gray-200 rounded-md"
                  >
                    <div className="flex items-center">
                      <div
                        className={`h-5 w-5 rounded border-2 ${
                          isCompleted
                            ? "bg-[#4f46e5] border-[#4f46e5]"
                            : "border-gray-300"
                        } flex items-center justify-center`}
                      >
                        {isCompleted && (
                          <svg
                            className="h-3 w-3 text-white"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </div>
                      <span
                        className={`ml-3 ${
                          isCompleted
                            ? "line-through text-gray-500"
                            : "text-gray-900"
                        }`}
                      >
                        {habit.title}
                      </span>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        isCompleted
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {isCompleted ? "Completed" : "Pending"}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
