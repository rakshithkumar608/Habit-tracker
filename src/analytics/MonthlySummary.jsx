import React, { useMemo } from 'react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns'

const MonthlySummary = ({ habits, entries, selectedMonth, onMonthChange }) => {
  const summaryData = useMemo(() => {
    const monthStart = startOfMonth(selectedMonth);
    const monthEnd = endOfMonth(selectedMonth);
    const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd});

    const monthEntries = entries.filter(entry => {
      const entryDate = new Date(entry.date);
      return entryDate >= monthStart && entryDate <= monthEnd;
    });

    const totalTasks = habits.length * monthDays.length;
    const completedTasks = monthEntries.filter(entry => entry.completed).length;
    const missedTasks = totalTasks - completedTasks;
    const completionPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

    return {
      totalTasks,
      completedTasks,
      missedTasks,
      completionPercentage,
      monthName: format(selectedMonth, "MMMM yyyy"),
    };
  }, [habits, entries, selectedMonth]);

  const handlePrevMonth = () => {
    const prevMonth = new Date(selectedMonth);
    prevMonth.setMonth(prevMonth.getMonth() - 1);
    onMonthChange(prevMonth);
  };

  const handleNextMonth = () => {
    const nextMonth = new Date(selectedMonth);
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    onMonthChange(nextMonth);
  };

  return (
    <div className="bg-white p-6 shadow rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-medium text-gray-900">Monthly Summary</h2>
        <div className="flex items-center">
          <button
            onClick={handlePrevMonth}
            className="p-1 rounded-full hover:bg-gray-100"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </button>
          <span className="mx-2 text-sm font-medium">
            {summaryData.monthName}
          </span>
          <button
            onClick={handleNextMonth}
            className="p-1 rounded-full hover:bg-gray-100"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-500">Total Tasks</span>
          <span className="text-sm font-bold text-gray-900">
            {summaryData.totalTasks}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-500">Missed</span>
          <span className="text-sm font-bold text-red-600">
            {summaryData.missedTasks}
          </span>
        </div>

        <div className="pt-2 border-t border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-500">
              Completion Rate
            </span>
            <span className="text-sm font-bold text-gray-900">
              {summaryData.completionPercentage.toFixed(1)}%
            </span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full"
              style={{ width: `${summaryData.completionPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MonthlySummary