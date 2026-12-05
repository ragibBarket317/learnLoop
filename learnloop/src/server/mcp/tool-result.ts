import "server-only";

import { ZodError } from "zod";

import { AppError } from "../http/app-error";

type ToolResult = {
  content: { type: "text"; text: string }[];
  isError?: boolean;
};

export function textResult(lines: (string | false | null | undefined)[]): ToolResult {
  const text = lines.filter((line) => typeof line === "string").join("\n");
  return { content: [{ type: "text", text }] };
}

/**
 * Runs a tool and turns known errors (like "Lesson not found.") into a message
 * Claude can read, instead of a failed request.
 */
export async function runTool(run: () => Promise<ToolResult>): Promise<ToolResult> {
  try {
    return await run();
  } catch (error) {
    if (error instanceof AppError) {
      return { content: [{ type: "text", text: error.message }], isError: true };
    }

    if (error instanceof ZodError) {
      const message = error.issues[0]?.message ?? "Invalid input.";
      return { content: [{ type: "text", text: message }], isError: true };
    }

    console.error("[mcp]", error);
    return { content: [{ type: "text", text: "Something went wrong on the server." }], isError: true };
  }
}
