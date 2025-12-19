import React, { createContext, useEffect, useState } from 'react'
import notificationService from '../services/notificationService';

export const NotificationContext = createContext();

const NotificationProvider = ({ children }) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [reminderTime, setReminderTime] = useState("09:00");
  const [permissionStatus, setPermissionStatus] = useState('default');

  useEffect(() => {
    const status = notificationService.getPermission();
    setPermissionStatus(status);
    setNotificationsEnabled(status === "granted");


    const savedTime = localStorage.getItem("habitReminderTime");
    if (savedTime) {
      setReminderTime(savedTime);
    }

    const savedEnabled = localStorage.getItem("notificationsEnabled");
    if (savedEnabled !== null) {
      setNotificationsEnabled(savedEnabled == "true");
    }
  }, []);

  const requestPermission = async () => {
    const granted = await notificationService.requestPermission();
    setPermissionStatus(granted ? "granted" : "denied");
    setNotificationsEnabled(granted);
    return granted;
  };

  const toggleNotifications = async () => {
    if (permissionStatus !== 'granted') {
      const granted = await requestPermission();
      if (!granted) return false;
  }

  const newState = !notificationsEnabled;
  setNotificationsEnabled(newState);
  localStorage.setItem('notificationsEnabled', newState.toString());
  return newState;
};

const updateReminderTime = (newTime) => {
  setReminderTime(newTime);
  localStorage.setItem("habitReminderTime", newTime);
};

const showDailySummary = (completed, total) => {
  if (notificationsEnabled) {
    notificationService.showDailySummary(completed, total);
  }
};

const showStreakMilestone = (streak) => {
  if (notificationsEnabled && streak > 0 && streak % 7 === 0) {
    notificationService.showStreakMilestone(streak);
  }
};

const scheduleReminders = (habits) => {
  if (notificationsEnabled && habits.length > 0) {
    notificationService.scheduleDailyReminders(habits, reminderTime);
  }
};

const value = {
  notificationsEnabled,
  permissionStatus,
  reminderTime,
  toggleNotifications,
  updateReminderTime,
  showDailySummary,
  showStreakMilestone,
  scheduleReminders,
  requestPermission
};

  return (
    <NotificationContext.Provider value={value}>
            {children}
    </NotificationContext.Provider>
  )
}

export default NotificationProvider;