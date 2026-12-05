import { NextResponse } from "next/server";

import { authRoute } from "@/server/http/api-handler";
import { createMcpToken, revokeMcpToken } from "@/server/services/mcp-token.service";

/** Creates a new token for the Claude connector. The old token stops working. */
export const POST = authRoute(async (_request, { user }) => {
  const token = await createMcpToken(user);
  return NextResponse.json({ token });
});

export const DELETE = authRoute(async (_request, { user }) => {
  await revokeMcpToken(user);
  return NextResponse.json({ ok: true });
});
