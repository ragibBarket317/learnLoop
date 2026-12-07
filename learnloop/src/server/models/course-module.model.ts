import { model, models, Schema, type HydratedDocument, type Model, type Types } from "mongoose";

// Named "CourseModule" because `module` is a reserved word in Node.js.
export interface CourseModuleFields {
  userId: Types.ObjectId;
  courseId: Types.ObjectId;
  title: string;
  order: number;
  targetDate: string | null;
  completedAt: Date | null;
  // True when the module was finished by its deadline and earned the on-time bonus XP.
  finishedOnTime: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const courseModuleSchema = new Schema<CourseModuleFields>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true },
    title: { type: String, required: true, trim: true },
    order: { type: Number, required: true },
    targetDate: { type: String, default: null },
    completedAt: { type: Date, default: null },
    finishedOnTime: { type: Boolean, required: true, default: false },
  },
  { timestamps: true },
);

courseModuleSchema.index({ courseId: 1, order: 1 });

courseModuleSchema.index({ userId: 1 });

export type CourseModuleDocument = HydratedDocument<CourseModuleFields>;

export const CourseModule =
  (models.CourseModule as Model<CourseModuleFields>) ||
  model<CourseModuleFields>("CourseModule", courseModuleSchema, "modules");
