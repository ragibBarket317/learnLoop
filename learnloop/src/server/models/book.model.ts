import { model, models, Schema, type HydratedDocument, type Model, type Types } from "mongoose";

export interface BookFileFields {
  _id: Types.ObjectId;
  publicId: string;
  version: number;
  cloudName: string;
  pages: number;
  startPage: number;
  originalName: string;
  bytes: number;
}

export interface BookFields {
  userId: Types.ObjectId;
  title: string;
  author: string | null;
  status: "reading" | "paused" | "finished";
  totalPages: number;
  pagesPerSection: number;
  currentPage: number;
  furthestPage: number;
  files: Types.DocumentArray<BookFileFields>;
  lastReadAt: Date | null;
  finishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const bookFileSchema = new Schema<BookFileFields>({
  publicId: { type: String, required: true },
  version: { type: Number, required: true },
  cloudName: { type: String, required: true },
  pages: { type: Number, required: true, min: 1 },
  startPage: { type: Number, required: true, min: 1 },
  originalName: { type: String, default: "" },
  bytes: { type: Number, default: 0 },
});

const bookSchema = new Schema<BookFields>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true },
    author: { type: String, trim: true, default: null },
    status: { type: String, enum: ["reading", "paused", "finished"], required: true, default: "reading" },
    totalPages: { type: Number, required: true, min: 1 },
    pagesPerSection: { type: Number, required: true, default: 10, min: 1 },
    currentPage: { type: Number, required: true, default: 1, min: 1 },
    furthestPage: { type: Number, required: true, default: 0, min: 0 },
    files: { type: [bookFileSchema], default: [] },
    lastReadAt: { type: Date, default: null },
    finishedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

bookSchema.index({ userId: 1, lastReadAt: -1 });

export type BookDocument = HydratedDocument<BookFields>;

export const Book = (models.Book as Model<BookFields>) || model<BookFields>("Book", bookSchema);
