export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

type RequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
};

function send(path: string, { method = "GET", body }: RequestOptions) {
  return fetch(`/api/v1${path}`, {
    method,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

async function refreshSession() {
  const response = await fetch("/api/v1/auth/refresh", { method: "POST" });
  return response.ok;
}

/**
 * Calls our own API from the browser.
 * If the access token has expired it refreshes it once and tries again.
 * Throws ApiError with a message that can be shown to the user.
 */
export async function api<T = unknown>(path: string, options: RequestOptions = {}): Promise<T> {
  let response = await send(path, options);

  if (response.status === 401 && !path.startsWith("/auth/")) {
    if (await refreshSession()) {
      response = await send(path, options);
    } else {
      // This runs outside React, so the Next.js router is not available here.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/logout");
    }
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new ApiError(response.status, data.error ?? "কিছু একটা গড়বড় হয়ে গেল 😵 আবার চেষ্টা করো।");
  }

  return data as T;
}

export function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "কিছু একটা গড়বড় হয়ে গেল 😵 আবার চেষ্টা করো।";
}
