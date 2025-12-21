import React from "react";
import { format } from "date-fns";

const DateColumn = ({ date }) => {
  if (!date) return null;

  return (
    <div className="text-xs">
      <div className="font-semibold">{format(date, "d")}</div>
      <div>{format(date, "EEE")}</div>
    </div>
  );
};

export default DateColumn;
