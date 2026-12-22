/** Requests to the Express API from the browser, with the login token attached. */
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    /** Field name to message, for forms. */
    readonly details: Record<string, string> = {},
  ) {
    super(message);
  }
}

// Kept in memory only, so a script that reads storage finds nothing.
let token: { value: string; expiresAt: number } | undefined;
let pending: Promise<string | undefined> | undefined;

async function fetchToken() {
  const response = await fetch("/api/auth/token");
  if (!response.ok) return undefined;
  const { token: value } = (await response.json()) as { token: string };
  const payload = JSON.parse(atob(value.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
  token = { value, expiresAt: payload.exp * 1000 };
  return value;
}

/** Renews 30 seconds early. Requests that start together share one renewal. */
function getToken() {
  if (token && token.expiresAt - Date.now() > 30_000) return Promise.resolve(token.value);
  return (pending ??= fetchToken().finally(() => {
    pending = undefined;
  }));
}

/** Call on login and logout, so the next user never sends the previous user's token. */
export function clearToken() {
  token = undefined;
}

interface ApiResponse<T, M> {
  data: T;
  meta: M;
  message?: string;
}

export async function api<T, M = undefined>(
  path: string,
  {
    body,
    isPublic = false,
    ...options
  }: Omit<RequestInit, "body"> & { body?: unknown; isPublic?: boolean } = {},
): Promise<ApiResponse<T, M>> {
  const isForm = body instanceof FormData;

  const send = async () => {
    const headers = new Headers(options.headers);
    const value = isPublic ? undefined : await getToken();
    if (value) headers.set("Authorization", `Bearer ${value}`);
    if (body !== undefined && !isForm) headers.set("Content-Type", "application/json");
    return fetch(`${API_URL}/api${path}`, {
      ...options,
      headers,
      body: isForm ? body : body === undefined ? undefined : JSON.stringify(body),
    });
  };

  let response: Response;
  try {
    response = await send();
    if (response.status === 401 && !isPublic) {
      clearToken();
      response = await send();
    }
  } catch {
    throw new ApiError(0, "We could not reach the server. Check your connection and try again.");
  }

  const result = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(
      response.status,
      result?.message ?? "Something went wrong. Please try again.",
      result?.details,
    );
  }
  return result;
}
