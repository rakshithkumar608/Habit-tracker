import React from "react";
import HabitCheckbox from "./HabitCheckbox";
import { format } from "date-fns";

const HabitRow = ({ habit, monthDates, entries, onToggle }) => {
  return (
    <tr className="border-0">
      {/* Habit name column */}
      <td className="sticky left-0 bg-white px-4 py-2 font-medium border-0">
        {habit.title}
      </td>

      {monthDates.map((d, i) => (
        <td key={i} className="text-center py-2 border-0">
          {d && (
            <HabitCheckbox
              habitId={habit.habitId}
              date={d}
              completed={entries[format(d, "yyyy-MM-dd")] || false}
              onToggle={onToggle}
            />
          )}
        </td>
      ))}
    </tr>
  );
};

export default HabitRow;
