import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { NextResponse } from "next/server";

import { clearUserDataCache } from "@/server/cache/user-data-cache";
import { connectDB } from "@/server/db/connect";
import { createMcpServer } from "@/server/mcp/create-mcp-server";
import { findUserByMcpToken } from "@/server/services/mcp-token.service";

export const maxDuration = 30;

function readBearerToken(request: Request) {
  const header = request.headers.get("authorization");
  return header?.startsWith("Bearer ") ? header.slice("Bearer ".length).trim() : null;
}

/**
 * MCP endpoint for Claude. Add it in Claude as a custom connector with the header
 * "Authorization: Bearer <token>" (create the token in Settings).
 * It is stateless: every request gets its own server, which fits Vercel functions.
 */
export async function POST(request: Request) {
  const token = readBearerToken(request);
  if (!token) {
    return NextResponse.json({ error: "Missing token." }, { status: 401 });
  }

  await connectDB();
  const user = await findUserByMcpToken(token);
  if (!user) {
    return NextResponse.json({ error: "This token is not valid. Create a new one in Settings." }, { status: 401 });
  }

  const server = createMcpServer(user);
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });

  await server.connect(transport);
  const response = await transport.handleRequest(request);

  // Claude's tools can change courses, plans and progress, so the web app must read fresh data.
  clearUserDataCache(user.id);
  return response;
}

export function GET() {
  return NextResponse.json({ error: "Use POST." }, { status: 405 });
}

export function DELETE() {
  return NextResponse.json({ error: "Use POST." }, { status: 405 });
}
