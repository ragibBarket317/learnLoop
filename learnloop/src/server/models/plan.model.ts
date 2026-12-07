import { model, models, Schema, type HydratedDocument, type Model, type Types } from "mongoose";

export interface PlanFields {
  userId: Types.ObjectId;
  title: string;
  goal: string;
  context: string;
  status: "active" | "paused" | "completed" | "archived";
  startDate: string;
  targetDate: string | null;
  weeklyHours: number | null;
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const planSchema = new Schema<PlanFields>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true },
    goal: { type: String, trim: true, default: "" },
    context: { type: String, default: "" },
    status: {
      type: String,
      enum: ["active", "paused", "completed", "archived"],
      required: true,
      default: "active",
    },
    startDate: { type: String, required: true },
    targetDate: { type: String, default: null },
    weeklyHours: { type: Number, default: null },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

planSchema.index({ userId: 1, updatedAt: -1 });

export type PlanDocument = HydratedDocument<PlanFields>;

export const Plan = (models.Plan as Model<PlanFields>) || model<PlanFields>("Plan", planSchema);
