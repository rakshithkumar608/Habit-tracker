import React, { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";
import { getHabitEntries, updateHabitEntry } from "../services/habitServices";
import { format } from "date-fns";
import DateColumn from "./DateColumn";
import HabitRow from "./HabitRow";

const MonthGrid = ({ habits, monthDates }) => {
  const [entries, setEntries] = useState({});

  useEffect(() => {
    const load = async () => {
      const auth = getAuth();
      const user = auth.currentUser;
      if (!user || habits.length === 0) return;

      const validDates = monthDates.filter(Boolean);
      const start = format(validDates[0], "yyyy-MM-dd");
      const end = format(validDates.at(-1), "yyyy-MM-dd");

      const data = await getHabitEntries(user.uid, start, end);

      const map = {};
      habits.forEach((h) => (map[h.habitId] = {}));
      data.forEach((e) => (map[e.habitId][e.date] = e.completed));

      setEntries(map);
    };

    load();
  }, [habits, monthDates]);

  const toggle = async (habitId, date, value) => {
    const auth = getAuth();
    const user = auth.currentUser;
    if (!user) return;

    await updateHabitEntry(user.uid, habitId, date, value);
    setEntries((p) => ({
      ...p,
      [habitId]: { ...p[habitId], [date]: value },
    }));
  };

  return (
    <div className="overflow-x-auto bg-white rounded shadow">
      <table className="min-w-225 w-full">
        <thead>
          <tr>
            <th className="sticky left-0 bg-white px-4">Habits</th>
            {monthDates.map((d, i) => (
              <th key={i}>
                <DateColumn date={d} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {habits.map((h) => (
            <HabitRow
              key={h.habitId}
              habit={h}
              monthDates={monthDates}
              entries={entries[h.habitId] || {}}
              onToggle={toggle}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MonthGrid;
