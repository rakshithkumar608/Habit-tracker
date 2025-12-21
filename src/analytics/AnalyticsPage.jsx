import React, { useEffect, useState } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { getHabits, listenToHabitEntries } from "../services/habitServices";
import { format, subMonths } from "date-fns";
import LineChart from "./LineChart";
import BarChart from "./BarChart";
import MonthlySummary from "./MonthlySummary";
import YearlySummary from "./YearlySummary";

const AnalyticsPage = () => {
  const [habits, setHabits] = useState([]);
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(new Date());

  useEffect(() => {
    const auth = getAuth();
    let unsubscribe;

    const loadData = async (user) => {
      const userHabits = await getHabits(user.uid);
      setHabits(userHabits);

      const now = new Date();
      const sixMonthsAgo = subMonths(now, 6);

      unsubscribe = listenToHabitEntries(
        user.uid,
        format(sixMonthsAgo, "yyyy-MM-dd"),
        format(now, "yyyy-MM-dd"),
        setEntries
      );

      setLoading(false);
    };

    const unlistenAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        loadData(user);
      } else {
        setLoading(false);
      }
    });

    return () => {
      unlistenAuth();
      if (unsubscribe) unsubscribe();
    };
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
      <div className="bg-white shadow rounded-lg p-6">
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-gray-600 mt-1">
          Track your progress and identify patterns
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 shadow rounded-lg">
          <h2 className="text-lg font-medium mb-4">Daily Completion Trend</h2>
          <LineChart habits={habits} entries={entries} />
        </div>

        <div className="bg-white p-6 shadow rounded-lg">
          <h2 className="text-lg font-medium mb-4">Habit Performance</h2>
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
};

export default AnalyticsPage;
