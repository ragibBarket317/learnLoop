import { NextResponse } from "next/server";

import { authRoute } from "@/server/http/api-handler";
import { createUploadSignature } from "@/server/services/cloudinary.service";

/** Signs one upload so the browser can send a file (book PDF or lesson file) straight to Cloudinary. */
export const POST = authRoute(async (_request, { user }) => {
  return NextResponse.json(createUploadSignature(user));
});
