import { model, models, Schema, type HydratedDocument, type Model, type Types } from "mongoose";

export interface PlanLogFields {
  userId: Types.ObjectId;
  planId: Types.ObjectId;
  kind: "decision" | "update" | "checkin" | "note";
  text: string;
  createdAt: Date;
  updatedAt: Date;
}

const planLogSchema = new Schema<PlanLogFields>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    planId: { type: Schema.Types.ObjectId, ref: "Plan", required: true },
    kind: {
      type: String,
      enum: ["decision", "update", "checkin", "note"],
      required: true,
      default: "note",
    },
    text: { type: String, required: true },
  },
  { timestamps: true },
);

planLogSchema.index({ planId: 1, createdAt: -1 });

export type PlanLogDocument = HydratedDocument<PlanLogFields>;

export const PlanLog =
  (models.PlanLog as Model<PlanLogFields>) ||
  model<PlanLogFields>("PlanLog", planLogSchema, "plan_logs");
