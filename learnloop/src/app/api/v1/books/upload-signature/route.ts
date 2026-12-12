import { NextResponse } from "next/server";

import { authRoute } from "@/server/http/api-handler";
import { createUploadSignature } from "@/server/services/cloudinary.service";

/** Signs one upload so the browser can send the PDF straight to Cloudinary. Kept for the mobile app; the web uses /uploads/signature. */
export const POST = authRoute(async (_request, { user }) => {
  return NextResponse.json(createUploadSignature(user));
});
