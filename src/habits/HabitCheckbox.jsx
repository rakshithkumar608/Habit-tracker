import React, { useState } from "react";
import { format } from "date-fns";

const HabitCheckbox = ({ habitId, date, completed, onToggle }) => {
  const [checked, setChecked] = useState(completed);
  const dateStr = format(date, "yyyy-MM-dd");

  const click = () => {
    setChecked(!checked);
    onToggle(habitId, dateStr, !checked);
  };

  return (
    <button
      onClick={click}
      className={`h-5 w-5 border rounded ${checked ? "bg-indigo-600" : ""}`}
    />
  );
};

export default HabitCheckbox;
