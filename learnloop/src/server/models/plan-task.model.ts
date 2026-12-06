import { model, models, Schema, type HydratedDocument, type Model, type Types } from "mongoose";

export interface PlanTaskFields {
  userId: Types.ObjectId;
  planId: Types.ObjectId;
  milestoneId: Types.ObjectId;
  title: string;
  order: number;
  status: "todo" | "doing" | "done";
  completedAt: Date | null;
  completedOn: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const planTaskSchema = new Schema<PlanTaskFields>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    planId: { type: Schema.Types.ObjectId, ref: "Plan", required: true },
    milestoneId: { type: Schema.Types.ObjectId, ref: "PlanMilestone", required: true },
    title: { type: String, required: true, trim: true },
    order: { type: Number, required: true },
    status: { type: String, enum: ["todo", "doing", "done"], required: true, default: "todo" },
    completedAt: { type: Date, default: null },
    completedOn: { type: String, default: null },
  },
  { timestamps: true },
);

planTaskSchema.index({ planId: 1, order: 1 });
planTaskSchema.index({ milestoneId: 1, order: 1 });

export type PlanTaskDocument = HydratedDocument<PlanTaskFields>;

export const PlanTask =
  (models.PlanTask as Model<PlanTaskFields>) ||
  model<PlanTaskFields>("PlanTask", planTaskSchema, "plan_tasks");
