import React from 'react'
import { Link } from 'react-router-dom';

const QuickStats = ({ totalHabits, completedToday, monthlyCompletion, currentStreak }) => {
  return (
    <div className="bg-white p-6 shadow rounded-lg">
      <h2 className="text-lg font-medium text-gray-900 mb-4">Quick Stats</h2>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-500">
            Total Habits
          </span>
          <span className="text-sm font-bold text-gray-900">{totalHabits}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-500">
            Completed Today
          </span>
          <span className="text-sm font-bold text-gray-900">
            {completedToday}/{totalHabits}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-500">
            Monthly Completion
          </span>
          <span className="text-sm font-bold text-gray-900">
            {monthlyCompletion.toFixed(0)}%
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-500">
            Current Streak
          </span>
          <span className="text-sm font-bold text-gray-900">
            {currentStreak} days
          </span>
        </div>

        <div className="pt-4">
          <Link
            to="/analytics"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#4f46e5] hover:bg-[#6366f1] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4f46e5]"
          >
            View Analytics
          </Link>
        </div>
      </div>
    </div>
  );
}

export default QuickStats