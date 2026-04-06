import type { ApiResponse } from "@/types/api";

type ApiErrorPayload = {
  message?: string;
  error?: string;
  statusCode?: number;
  status?: boolean | number | string;
  data?: unknown;
};

export class ApiError extends Error {
  status: number;
  payload?: unknown;

  constructor(message: string, status: number, payload?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.payload = payload;
  }
}

const normalizeBaseUrl = (value: string) => {
  const trimmed = value.trim();
  const withoutDocs = trimmed.replace(/\/?docs\/?$/, "");
  return withoutDocs.replace(/\/+$/, "");
};

const getApiBaseUrl = () => {
  const raw = process.env.NEXT_PUBLIC_BACKEND_API_URL;

  if (!raw) {
    throw new Error("Missing NEXT_PUBLIC_BACKEND_API_URL.");
  }

  return normalizeBaseUrl(raw);
};

type ApiFetchOptions = RequestInit & {
  json?: unknown;
  timeout?: number;
};

export const apiFetch = async <T>(
  path: string,
  init?: ApiFetchOptions,
): Promise<ApiResponse<T>> => {
  const baseUrl = getApiBaseUrl();

  const url = path.startsWith("http")
    ? path
    : `${baseUrl}${path.startsWith("/") ? "" : "/"}${path}`;

  const headers = new Headers(init?.headers);

  headers.set("accept", headers.get("accept") ?? "application/json");

  let body = init?.body;

  if (init && "json" in init) {
    headers.set("content-type", "application/json");
    body = JSON.stringify(init.json);
  }

  const controller = new AbortController();
  const timeout = init?.timeout ?? 15000;

  const timeoutId = setTimeout(() => controller.abort(), timeout);

  let res: Response;

  try {
    res = await fetch(url, {
      ...init,
      headers,
      body,
      credentials: "include",
      signal: controller.signal,
    });
  } catch (err) {
    clearTimeout(timeoutId);

    if (err instanceof DOMException && err.name === "AbortError") {
      throw new ApiError("Request timeout", 408);
    }

    throw new ApiError("Network request failed", 0);
  }

  clearTimeout(timeoutId);

  let json: unknown;
  try {
    json = await res.json();
  } catch {
    json = undefined;
  }

  if (!res.ok) {
    const payload = json as ApiErrorPayload | string | unknown;

    const message =
      (typeof payload === "object" && payload !== null
        ? ((payload as ApiErrorPayload).message ??
          (payload as ApiErrorPayload).error ??
          ((payload as { message?: unknown }).message as string | undefined))
        : undefined) ??
      (typeof payload === "string" && payload.trim() ? payload : undefined) ??
      `Request failed (${res.status})`;

    throw new ApiError(message, res.status, payload);
  }

  if (!json || typeof json !== "object") {
    throw new ApiError("Invalid API response", res.status, json);
  }

  const wrapped = json as {
    status: boolean | number | string;
    message: string;
    data: T;
  };

  return wrapped as ApiResponse<T>;
};
