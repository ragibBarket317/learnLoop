import { model, models, Schema, type HydratedDocument, type Model } from "mongoose";

export interface UserFields {
  name: string;
  email: string;
  passwordHash: string;
  timezone: string;
  dailyGoal: number;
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
  },
  { timestamps: true },
);

export type UserDocument = HydratedDocument<UserFields>;

export const User = (models.User as Model<UserFields>) || model<UserFields>("User", userSchema);
