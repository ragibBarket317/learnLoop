import { model, models, Schema, type HydratedDocument, type Model, type Types } from "mongoose";

// Stores badges (type "badge") and module or course awards.
// `refId` is the module or course id; it is empty for badges.
export interface AwardFields {
  userId: Types.ObjectId;
  type: "badge" | "module" | "course";
  key: string;
  refId: string;
  title: string;
  courseTitle: string;
  lessonsCount: number;
  daysTaken: number;
  earnedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const awardSchema = new Schema<AwardFields>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["badge", "module", "course"], required: true },
    key: { type: String, required: true },
    refId: { type: String, default: "" },
    title: { type: String, required: true },
    courseTitle: { type: String, default: "" },
    lessonsCount: { type: Number, default: 0 },
    daysTaken: { type: Number, default: 0 },
    earnedAt: { type: Date, required: true, default: () => new Date() },
  },
  { timestamps: true },
);

awardSchema.index({ userId: 1, type: 1, key: 1, refId: 1 }, { unique: true });

export type AwardDocument = HydratedDocument<AwardFields>;

export const Award = (models.Award as Model<AwardFields>) || model<AwardFields>("Award", awardSchema);
