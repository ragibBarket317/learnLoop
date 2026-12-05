import { model, models, Schema, type HydratedDocument, type Model, type Types } from "mongoose";

export interface NotificationFields {
  userId: Types.ObjectId;
  type: "reminder" | "deadline" | "award" | "report";
  title: string;
  body: string;
  href: string | null;
  read: boolean;
  emailedAt: Date | null;
  dedupeKey: string;
  createdAt: Date;
  updatedAt: Date;
}

const notificationSchema = new Schema<NotificationFields>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["reminder", "deadline", "award", "report"], required: true },
    title: { type: String, required: true },
    body: { type: String, required: true },
    href: { type: String, default: null },
    read: { type: Boolean, required: true, default: false },
    emailedAt: { type: Date, default: null },
    // Stops the same reminder from being created twice, e.g. "daily:2026-12-01".
    dedupeKey: { type: String, required: true },
  },
  { timestamps: true },
);

notificationSchema.index({ userId: 1, createdAt: -1 });
notificationSchema.index({ userId: 1, dedupeKey: 1 }, { unique: true });

export type NotificationDocument = HydratedDocument<NotificationFields>;

export const Notification =
  (models.Notification as Model<NotificationFields>) ||
  model<NotificationFields>("Notification", notificationSchema);
