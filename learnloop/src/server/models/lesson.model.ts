import { model, models, Schema, type HydratedDocument, type Model, type Types } from "mongoose";

/** A PDF or image the user uploaded to their own Cloudinary account, to revise the lesson later. */
export interface LessonFileFields {
  _id: Types.ObjectId;
  publicId: string;
  version: number;
  cloudName: string;
  format: string;
  pages: number;
  bytes: number;
  originalName: string;
  uploadedAt: Date;
}

export interface LessonFields {
  userId: Types.ObjectId;
  courseId: Types.ObjectId;
  moduleId: Types.ObjectId;
  title: string;
  order: number;
  status: "not_started" | "in_progress" | "done";
  completedAt: Date | null;
  completedOn: string | null;
  notes: string;
  files: Types.DocumentArray<LessonFileFields>;
  createdAt: Date;
  updatedAt: Date;
}

const lessonFileSchema = new Schema<LessonFileFields>({
  publicId: { type: String, required: true },
  version: { type: Number, required: true },
  cloudName: { type: String, required: true },
  format: { type: String, required: true },
  pages: { type: Number, required: true, min: 1 },
  bytes: { type: Number, default: 0 },
  originalName: { type: String, default: "" },
  uploadedAt: { type: Date, default: () => new Date() },
});

const lessonSchema = new Schema<LessonFields>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    courseId: { type: Schema.Types.ObjectId, ref: "Course", required: true },
    moduleId: { type: Schema.Types.ObjectId, ref: "CourseModule", required: true },
    title: { type: String, required: true, trim: true },
    order: { type: Number, required: true },
    status: {
      type: String,
      enum: ["not_started", "in_progress", "done"],
      required: true,
      default: "not_started",
    },
    completedAt: { type: Date, default: null },
    completedOn: { type: String, default: null },
    notes: { type: String, default: "" },
    files: { type: [lessonFileSchema], default: [] },
  },
  { timestamps: true },
);

lessonSchema.index({ courseId: 1, order: 1 });
lessonSchema.index({ moduleId: 1, order: 1 });
lessonSchema.index({ userId: 1, status: 1 });

export type LessonDocument = HydratedDocument<LessonFields>;

export const Lesson =
  (models.Lesson as Model<LessonFields>) || model<LessonFields>("Lesson", lessonSchema);
