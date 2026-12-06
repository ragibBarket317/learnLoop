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
  /** The secret never leaves the server: only the cloud name and the end of the key are shown. */
  cloudinary: {
    connected: boolean;
    cloudName?: string;
    apiKeyHint?: string;
  };
};
