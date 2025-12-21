import React, { useMemo } from "react";
import { startOfYear, endOfYear, eachMonthOfInterval, format } from "date-fns";



const YearlySummary = ({ habits, entries }) => {
  const summaryData = useMemo(() => {
    // Get all months in 2026
    const yearStart = startOfYear(new Date(2026, 0, 1));
    const yearEnd = endOfYear(new Date(2026, 0, 1));
    const months = eachMonthOfInterval({ start: yearStart, end: yearEnd });

    // Calculate completion percentage for each month
    const monthlyData = months.map((month) => {
      const monthStart = new Date(month.getFullYear(), month.getMonth(), 1);
      const monthEnd = new Date(month.getFullYear(), month.getMonth() + 1, 0);

      // Filter entries for this month
      const monthEntries = entries.filter((entry) => {
        const entryDate = new Date(entry.date);
        return entryDate >= monthStart && entryDate <= monthEnd;
      });

      const totalPossible =
        habits.length * (monthEnd.getDate() - monthStart.getDate() + 1);
      const completed = monthEntries.filter((entry) => entry.completed).length;

      return {
        month: format(month, "MMM"),
        completion: totalPossible > 0 ? (completed / totalPossible) * 100 : 0,
      };
    });

    // Calculate yearly stats
    const totalPossible = habits.length * 365; // Simplified, not accounting for leap year
    const completed = entries.filter((entry) => entry.completed).length;
    const yearlyCompletion =
      totalPossible > 0 ? (completed / totalPossible) * 100 : 0;

    return {
      monthlyData,
      yearlyCompletion,
    };
  }, [habits, entries]);
  return (
    <div className="bg-white p-6 shadow rounded-lg">
      <h2 className="text-lg font-medium text-gray-900 mb-4">
        2026 Yearly Summary
      </h2>

      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-500">
            Overall Completion
          </span>
          <span className="text-sm font-bold text-gray-900">
            {summaryData.yearlyCompletion.toFixed(1)}%
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full"
            style={{ width: `${summaryData.yearlyCompletion}%` }}
          ></div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-500">Monthly Breakdown</h3>
        <div className="grid grid-cols-6 gap-2">
          {summaryData.monthlyData.map((data, index) => (
            <div className="text-center" key={index}>
              <div className="text-xs text-gray-500">{data.month}</div>
              <div className="h-16 flex items-end justify-center">
                <div className="bg-[#4f46e5] rounded-t" style={{ height: `${data.completion}%`, width: "20px"}}></div>
              </div>
              <div className="text-xs text-gray-700">{data.completion.toFixed(0)}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default YearlySummary;
