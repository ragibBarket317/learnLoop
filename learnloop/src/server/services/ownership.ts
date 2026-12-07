import "server-only";

import { isValidObjectId, type Model, type Types } from "mongoose";

import { notFound } from "../http/app-error";

type OwnedFields = { userId: Types.ObjectId };

const BANGLA_LABELS: Record<string, string> = {
  Book: "বইটা",
  Course: "কোর্সটা",
  Lesson: "লেসনটা",
  "Log entry": "লগের লেখাটা",
  Milestone: "মাইলস্টোনটা",
  Module: "মডিউলটা",
  Plan: "প্ল্যানটা",
  Task: "কাজটা",
};

function notFoundMessage(label: string) {
  return `${BANGLA_LABELS[label] ?? label} খুঁজে পাওয়া গেল না।`;
}

/**
 * Loads a document that belongs to the user.
 * Someone else's id gives the same "not found" as a wrong id.
 */
export async function findOwned<T extends OwnedFields>(
  model: Model<T>,
  id: string,
  userId: Types.ObjectId,
  label: string,
) {
  if (!isValidObjectId(id)) throw notFound(notFoundMessage(label));

  const document = await model.findOne({ _id: id, userId });
  if (!document) throw notFound(notFoundMessage(label));

  return document;
}
