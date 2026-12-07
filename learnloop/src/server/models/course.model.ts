import { model, models, Schema, type HydratedDocument, type Model, type Types } from "mongoose";

export interface CourseFields {
  userId: Types.ObjectId;
  title: string;
  author: string | null;
  sourceUrl: string | null;
  status: "draft" | "active" | "paused" | "completed";
  startDate: string;
  targetEndDate: string | null;
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const courseSchema = new Schema<CourseFields>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true },
    author: { type: String, trim: true, default: null },
    sourceUrl: { type: String, trim: true, default: null },
    status: {
      type: String,
      enum: ["draft", "active", "paused", "completed"],
      required: true,
      default: "active",
    },
    startDate: { type: String, required: true },
    targetEndDate: { type: String, default: null },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

courseSchema.index({ userId: 1, status: 1, createdAt: 1 });

export type CourseDocument = HydratedDocument<CourseFields>;

export const Course =
  (models.Course as Model<CourseFields>) || model<CourseFields>("Course", courseSchema);
