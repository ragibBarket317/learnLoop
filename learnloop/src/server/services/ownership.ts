import "server-only";

import { isValidObjectId, type Model, type Types } from "mongoose";

import { notFound } from "../http/app-error";

type OwnedFields = { userId: Types.ObjectId };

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
  if (!isValidObjectId(id)) throw notFound(`${label} not found.`);

  const document = await model.findOne({ _id: id, userId });
  if (!document) throw notFound(`${label} not found.`);

  return document;
}
