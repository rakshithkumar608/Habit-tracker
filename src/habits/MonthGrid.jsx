import React, { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";
import { getHabitEntries, updateHabitEntry } from "../services/habitServices";
import { format } from "date-fns";
import DateColumn from "./DateColumn";
import HabitRow from "./HabitRow";

const MonthGrid = ({ habits, monthDates }) => {
  const [entries, setEntries] = useState({});
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // 🔥 handle resize
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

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

  /* ---------------- MOBILE VIEW (NO SCROLL) ---------------- */
  if (isMobile) {
    const visibleDates = monthDates.filter(Boolean).slice(0, 7); // first week

    return (
      <div className="space-y-4">
        {habits.map((habit) => (
          <div key={habit.habitId} className="bg-white rounded-lg shadow p-3">
            <h3 className="font-medium mb-2">{habit.title}</h3>

            <div className="grid grid-cols-7 gap-1">
              {visibleDates.map((d) => (
                <div key={format(d, "yyyy-MM-dd")} className="text-center">
                  <DateColumn date={d} />
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={
                      entries[habit.habitId]?.[format(d, "yyyy-MM-dd")] || false
                    }
                    onChange={(e) =>
                      toggle(
                        habit.habitId,
                        format(d, "yyyy-MM-dd"),
                        e.target.checked
                      )
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  /* ---------------- DESKTOP VIEW ---------------- */
  return (
    <div className="bg-white rounded shadow">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="sticky left-0 bg-white px-4 text-left">Habits</th>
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
