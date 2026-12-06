import { model, models, Schema, type HydratedDocument, type Model, type Types } from "mongoose";

export interface PlanMilestoneFields {
  userId: Types.ObjectId;
  planId: Types.ObjectId;
  title: string;
  gate: string;
  order: number;
  targetDate: string | null;
  completedAt: Date | null;
  completedOn: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const planMilestoneSchema = new Schema<PlanMilestoneFields>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    planId: { type: Schema.Types.ObjectId, ref: "Plan", required: true },
    title: { type: String, required: true, trim: true },
    gate: { type: String, trim: true, default: "" },
    order: { type: Number, required: true },
    targetDate: { type: String, default: null },
    completedAt: { type: Date, default: null },
    completedOn: { type: String, default: null },
  },
  { timestamps: true },
);

planMilestoneSchema.index({ planId: 1, order: 1 });

export type PlanMilestoneDocument = HydratedDocument<PlanMilestoneFields>;

export const PlanMilestone =
  (models.PlanMilestone as Model<PlanMilestoneFields>) ||
  model<PlanMilestoneFields>("PlanMilestone", planMilestoneSchema, "plan_milestones");
