import { model, models, Schema, type HydratedDocument, type Model, type Types } from "mongoose";

// One document per user per day. `date` is a "YYYY-MM-DD" key in the user's timezone.
export interface DailyActivityFields {
  userId: Types.ObjectId;
  date: string;
  lessonsDone: number;
  pagesRead: number;
  xpEarned: number;
  goalMet: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const dailyActivitySchema = new Schema<DailyActivityFields>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: String, required: true },
    lessonsDone: { type: Number, required: true, default: 0 },
    pagesRead: { type: Number, required: true, default: 0 },
    xpEarned: { type: Number, required: true, default: 0 },
    goalMet: { type: Boolean, required: true, default: false },
  },
  { timestamps: true },
);

dailyActivitySchema.index({ userId: 1, date: 1 }, { unique: true });

export type DailyActivityDocument = HydratedDocument<DailyActivityFields>;

export const DailyActivity =
  (models.DailyActivity as Model<DailyActivityFields>) ||
  model<DailyActivityFields>("DailyActivity", dailyActivitySchema);
