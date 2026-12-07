import { model, models, Schema, type HydratedDocument, type Model } from "mongoose";

export interface UserFields {
  name: string;
  email: string;
  passwordHash: string;
  timezone: string;
  dailyGoal: number;
  // In the user's own words, why they are learning. Shown on the dashboard and in come-back emails.
  motivation: string;
  // How the user wants Claude to teach, in their own words. Sent to Claude with every lesson.
  teachingStyle: string;
  xp: number;
  streak: {
    current: number;
    longest: number;
    lastGoalDate: string | null;
    freezesLeft: number;
  };
  notifications: {
    dailyReminder: boolean;
    deadlineAlerts: boolean;
    weeklyReport: boolean;
    emailEnabled: boolean;
  };
  tokenVersion: number;
  passwordReset: {
    tokenHash: string | null;
    expiresAt: Date | null;
  };
  // Hash of the personal token Claude uses to connect through MCP.
  mcpTokenHash: string | null;
  // The user's own Cloudinary account, used to store book PDFs. The secret is encrypted.
  cloudinary: {
    cloudName: string | null;
    apiKey: string | null;
    apiSecretEncrypted: string | null;
  };
  // The user's own Resend account, used to send their emails. The API key is encrypted.
  resend: {
    apiKeyEncrypted: string | null;
    apiKeyHint: string | null;
    from: string | null;
  };
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<UserFields>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    timezone: { type: String, required: true, default: "Asia/Dhaka" },
    dailyGoal: { type: Number, required: true, default: 1, min: 1, max: 10 },
    motivation: { type: String, trim: true, default: "" },
    teachingStyle: { type: String, trim: true, default: "" },
    xp: { type: Number, required: true, default: 0 },
    streak: {
      current: { type: Number, required: true, default: 0 },
      longest: { type: Number, required: true, default: 0 },
      lastGoalDate: { type: String, default: null },
      freezesLeft: { type: Number, required: true, default: 1 },
    },
    notifications: {
      dailyReminder: { type: Boolean, required: true, default: true },
      deadlineAlerts: { type: Boolean, required: true, default: true },
      weeklyReport: { type: Boolean, required: true, default: true },
      emailEnabled: { type: Boolean, required: true, default: true },
    },
    tokenVersion: { type: Number, required: true, default: 0 },
    passwordReset: {
      tokenHash: { type: String, default: null },
      expiresAt: { type: Date, default: null },
    },
    mcpTokenHash: { type: String, default: null, index: { sparse: true } },
    cloudinary: {
      cloudName: { type: String, trim: true, default: null },
      apiKey: { type: String, trim: true, default: null },
      apiSecretEncrypted: { type: String, default: null },
    },
    resend: {
      apiKeyEncrypted: { type: String, default: null },
      apiKeyHint: { type: String, default: null },
      from: { type: String, trim: true, default: null },
    },
  },
  { timestamps: true },
);

export type UserDocument = HydratedDocument<UserFields>;

export const User = (models.User as Model<UserFields>) || model<UserFields>("User", userSchema);
