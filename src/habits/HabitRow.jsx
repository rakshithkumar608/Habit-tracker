import React from "react";
import HabitCheckbox from "./HabitCheckbox";
import { format } from "date-fns";

const HabitRow = ({ habit, monthDates, entries, onToggle }) => {
  return (
    <tr>
      <td className="sticky left-0 bg-white px-4 font-medium">{habit.title}</td>

      {monthDates.map((d, i) => (
        <td key={i} className="text-center">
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
