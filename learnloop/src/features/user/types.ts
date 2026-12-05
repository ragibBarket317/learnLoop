export type NotificationPreferences = {
  dailyReminder: boolean;
  deadlineAlerts: boolean;
  weeklyReport: boolean;
  emailEnabled: boolean;
};

export type User = {
  id: string;
  name: string;
  email: string;
  timezone: string;
  dailyGoal: number;
  xp: number;
  streak: {
    current: number;
    longest: number;
    freezesLeft: number;
  };
  notifications: NotificationPreferences;
  claudeConnected: boolean;
};
