import React, { useContext } from 'react'
import { NotificationContext } from './NotificationContext'

const NotificationSettings = () => {
  const {
    notificationsEnabled,
    permissionStatus,
    reminderTime,
    toggleNotifications,
    updateReminderTime,
    requestPermission

  } = useContext(NotificationContext);

const handleToggleNotifications = async () => {
  if (permissionStatus === "denied") {
    alert(
      "Notifications are blocked in your browser. Please enable them in your browser settings."
    );
    return;
  }

  await toggleNotifications();
};

const handleTimeChange = (e) => {
  updateReminderTime(e.target.value);
};

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
          Notification Settings
        </h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">
                Enable Notifications
              </label>
              <p className="text-sm text-gray-500">
                Get daily reminders for your habits
              </p>
            </div>
            <button
              onClick={handleToggleNotifications}
              className={`relative inline-flex shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4f46e5] ${
                notificationsEnabled ? "bg-[#4f46e5]" : "bg-gray-200"
              }`}
            >
              <span
                className={`translate-x-0 inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200 ${
                  notificationsEnabled ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {permissionStatus === "default" && (
            <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
              <div className="flex">
                <div className="shrink-0">
                  <svg
                    className="h-5 w-5 text-blue-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>

                <div className="ml-3">
                  <p className="text-sm text-red-800">
                    Notifications are blocked. Please enable them in your
                    browser settings.
                  </p>
                </div>
              </div>
            </div>
          )}

          {notificationsEnabled && (
            <div>
              <label
                htmlFor="reminder-time"
                className="block text-sm font-medium text-gray-700"
              >
                Daily Reminder Time
              </label>
              <div className="mt-1">
                <input
                  id="reminder-time"
                  name="reminder-time"
                  type="time"
                  value={reminderTime}
                  onChange={handleTimeChange}
                  className="shadow-sm focus:ring-[#4f46e5] focus:border-[#4f46e5] block w-12xl sm:text-sm border-gray-300 rounded-md p-2"
                />
              </div>
              <p className="mt-2 text-sm text-gray-500">
                You'll receive a daily reminder at this time for each habit.
              </p>
            </div>
          )}

          <div className="border-t border-gray-200 pt-4">
            <h4 className="text-sm font-medium text-gray-900 mb-2">
              Notifications Types
            </h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li className="flex items-center">
                <svg
                  className="h-4 w-4 text-green-500 mr-2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Daily habit reminders
              </li>
              <li className="flex items-center">
                <svg
                  className="h-4 w-4 text-green-500 mr-2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Daily progress summary
              </li>
              <li className="flex items-center">
                <svg
                  className="h-4 w-4 text-green-500 mr-2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Streak milestones (every 7 days)
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotificationSettings