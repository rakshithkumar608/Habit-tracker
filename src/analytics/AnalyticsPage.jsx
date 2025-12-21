import { getAuth } from 'firebase/auth';
import React, { useEffect, useState } from 'react'
import { getHabitEntries, getHabits } from '../services/habitServices';
import { format, subMonths } from 'date-fns';
import LineChart from "./LineChart.jsx";
import BarChart from "./BarChart";
import MonthlySummary from "./MonthlySummary";
import YearlySummary from "./YearlySummary";

const AnalyticsPage = () => {
  const [habits, setHabits] = useState([]);
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(new Date());

  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        const auth = getAuth();
        const user = auth.currentUser;

        if (user) {
          const userHabits = await getHabits(user.uid);
          setHabits(userHabits);

          const now = new Date();
          const sixMonthAgo = subMonths(now, 6);

          const monthEntries = await getHabitEntries(
            user.uid,
            format(sixMonthAgo, "yyyy-MM-dd"),
            format(now, "yyyy-MM-dd")
          );
          setEntries(monthEntries);
        }
      } catch (error) {
        console.error("Error fetching analytics data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalyticsData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }
  return (
    <div className="space-y-6">
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="mt-11 text-gray-600">
            Track your progress and identify patterns
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 shadow rounded-lg">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            Daily Completion Trend
          </h2>
          <LineChart habits={habits} entries={entries} />
        </div>

        <div className="bg-white p-6 shadow rounded-lg">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            Habit Performance
          </h2>
          <BarChart habits={habits} entries={entries} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MonthlySummary
          habits={habits}
          entries={entries}
          selectedMonth={selectedMonth}
          onMonthChange={setSelectedMonth}
        />

        <YearlySummary habits={habits} entries={entries} />
      </div>
    </div>
  );
}

export default AnalyticsPage