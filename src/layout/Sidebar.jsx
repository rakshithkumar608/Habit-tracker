import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();

  const months = [
    { name: "January", path: "/dashboard/2026/january" },
    { name: "February", path: "/dashboard/2026/february" },
    { name: "March", path: "/dashboard/2026/march" },
    { name: "April", path: "/dashboard/2026/april" },
    { name: "May", path: "/dashboard/2026/may" },
    { name: "June", path: "/dashboard/2026/june" },
    { name: "July", path: "/dashboard/2026/july" },
    { name: "August", path: "/dashboard/2026/august" },
    { name: "September", path: "/dashboard/2026/september" },
    { name: "October", path: "/dashboard/2026/october" },
    { name: "November", path: "/dashboard/2026/november" },
    { name: "December", path: "/dashboard/2026/december" },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden" onClick={onClose}>
          <div className="absolute inset-0 bg-gray-600 opacity-75"></div>
        </div>
      )}

      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:inset-0`}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b md:hidden">
          <span className="text-xl font-bold text-[#4f46e5]">
            Habit Tracker
          </span>
          <button
            onClick={onClose}
            className="p-2 rounded-md text-gray-600 hover:text-gray-500 hover:bg-[#059669]"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="flex flex-col h-full pt-5 pb-4 overflow-y-auto">
          <div className="flex items-center shrink-0 px-4">
            <h2 className="text-lg font-semibold text-gray-800">2026 Months</h2>
          </div>

          <nav className="mt-5 flex-1 px-2 space-y-1">
            {months.map((month) => (
              <Link
                key={month.name}
                to={month.path}
                className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                  isActive(month.path)
                    ? "bg-[#4f46e5] text-black"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
                onClick={() => onClose()}
              >
                {month.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}

export default Sidebar