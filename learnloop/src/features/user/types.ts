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
  /** Why the user is learning, in their own words. Empty when not set. */
  motivation: string;
  /** How Claude should teach, in the user's own words. Empty when not set. */
  teachingStyle: string;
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
  /** The user's own Resend account for emails. Like Cloudinary, the key itself never leaves the server. */
  resend: {
    connected: boolean;
    apiKeyHint?: string;
    from?: string;
  };
};
