import React, { useEffect, useState, useContext, useMemo } from "react";
import { useParams } from "react-router-dom";
import { getAuth } from "firebase/auth";
import { getHabits } from "../services/habitServices";
import MonthGrid from "./MonthGrid";
import AddHabitModal from "./AddHabitModal";
import { startOfMonth, endOfMonth, eachDayOfInterval, getDay } from "date-fns";
import { NotificationContext } from "../notifications/NotificationContext";

const MONTH_MAP = {
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  november: 10,
  december: 11,
};

const MonthView = () => {
  const { month } = useParams();
  const year = 2026;

  const [habits, setHabits] = useState([]);
  const [monthDates, setMonthDates] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);

  const { scheduleReminders } = useContext(NotificationContext);

  // ✅ SAFE month number
  const monthNumber = useMemo(() => {
    if (!month) return null;
    return MONTH_MAP[month.toLowerCase()];
  }, [month]);

  // ✅ Generate dates ONCE per month
  useEffect(() => {
    if (monthNumber === null || monthNumber === undefined) return;

    const start = startOfMonth(new Date(year, monthNumber));
    const end = endOfMonth(start);
    const days = eachDayOfInterval({ start, end });
    const empty = Array(getDay(start)).fill(null);

    setMonthDates([...empty, ...days]);
  }, [monthNumber, year]);

  // ✅ Fetch habits ONLY
  useEffect(() => {
    const loadHabits = async () => {
      const auth = getAuth();
      const user = auth.currentUser;
      if (!user) return;

      const data = await getHabits(user.uid);
      setHabits(data);
      scheduleReminders(data);
    };

    loadHabits();
  }, [scheduleReminders]);

  // ✅ Optimistic-safe save
  const handleSaveHabit = (habit, tempId) => {
    setHabits((prev) => {
      if (tempId) {
        return prev.map((h) => (h.habitId === tempId ? habit : h));
      }
      return [...prev, habit];
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold capitalize">
          {month} {year}
        </h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-indigo-600 text-white rounded"
        >
          Add Habit
        </button>
      </div>

      {/* ✅ dates NEVER disappear */}
      <MonthGrid habits={habits} monthDates={monthDates} />

      {showAddModal && (
        <AddHabitModal
          onClose={() => setShowAddModal(false)}
          onSave={handleSaveHabit}
        />
      )}
    </div>
  );
};

export default MonthView;
