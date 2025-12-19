class NotificationService {
  constructor() {
    this.permission = "default";
    this.checkPermission();
  }

  //Check if notifications are supported and permission status
  checkPermission() {
    if (!("Notification" in window)) {
      console.log("This browser does not support notifications");
      return false;
    }
    this.permission = Notification.permission;
    return true;
  }

  //Request permission for notifications
  async requestPermission() {
    if (!this.checkPermission()) return false;

    if (this.permission === "granted") return true;

    try {
      const permission = await Notification.requestPermission();
      this.permission = permission;
      return permission == "granted";
    } catch (error) {
      console.error("Error requesting notification permission:", error);
      return false;
    }
  }

  // show a notification
  show(title, options = {}) {
    if (this.permission !== "granted") {
      console.log("Notification permission not granted");
      return false;
    }

    const notificationOptions = {
      icon: "/favicon.ico",
      badge: "/favicon.ico",
      ...options,
    };

    try {
      const notification = new Notification(title, notificationOptions);

      setTimeout(() => {
        notification.close();
      }, 5000);

      // Handle click on notification
      notification.onclick = () => {
        window.focus();
        notification.close();
        if (options.onClick) {
          options.onClick();
        }
      };

      return notification;
    } catch (error) {
      console.error("Error showing notification:", error);
      return false;
    }
  }

  // Schedule daily reminders for habits
  scheduleDailyReminders(habits, time = "09:00") {
    this.scheduleDailyReminders();

    habits.forEach((habit) => {
      const reminderTime = this.parseTime(time);
      const now = new Date();

      const reminderDate = new Date();
      reminderDate.setHours(reminderTime.hours, reminderTime.minutes, 0, 0);

      if (reminderDate <= now) {
        reminderDate.setDate(reminderDate.getDate() + 1);
      }
      const timeUntilReminder = reminderDate - now;

      setTimeout(() => {
        this.showHabitReminder(habit);
        setInterval(() => {
          this.showHabitReminder(habit);
        }, 24 * 60 * 60 * 1000);
      }, timeUntilReminder);
    });
  }

  // Show a reminder for a specific habit
  showHabitReminder(habit) {
    this.show(`Habit Reminder: ${habit.title}`, {
      body: `Don't forget to complete your habit: ${habit.title}`,
      icon: "/favicon.ico",
      tag: `habit-${habit.habitId}`,
      onClick: () => {
        const today = new Date();
        const monthName = today
          .toLocaleString("default", { month: "long" })
          .toLowerCase();
        window.location.href = `/dashboard/2026/${monthName}`;
      },
    });
  }
  // Show daily summary notification
  showDailySummary(completed, total) {
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    const message =
      completed === total
        ? "Great job! You completed all your habits today! 🎉"
        : `You completed ${completed} out of ${total} habits today (${percentage}%)`;

    this.show("Daily Habit Summary", {
      body: message,
      icon: "/favicon.ico",
      tag: "daily-summary",
    });
  }

  // Show streak milestone notification
  showStreakMilestone(streak) {
    this.show(`🔥 ${streak} Day Streak!`, {
      body: `Amazing! You've maintained your habit streak for ${streak} days!`,
      icon: "/favicon.ico",
      tag: "streak-milestone",
    });
  }

  // Parse time string (HH:MM) to object
  parseTime(timeString) {
    const [hours, minutes] = timeString.split(":").map(Number);
    return { hours, minutes };
  }

  // Clear all scheduled reminders
  clearDailyReminders() {
    // In a real implementation, you'd track and clear the timeout/interval IDs
    console.log("Clearing daily reminders");
  }

  // Get permission status
  getPermission() {
    return this.permission;
  }
} 

// Create and export singleton instance
export const notificationService = new NotificationService();
export default notificationService;