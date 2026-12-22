import axios from "axios";

export interface ApiFailure {
  message: string;
  fieldErrors?: Record<string, string>;
}

interface ErrorBody {
  message?: unknown;
  errors?: unknown;
}

const toFieldErrors = (errors: unknown): Record<string, string> | undefined => {
  if (Array.isArray(errors)) {
    const mapped: Record<string, string> = {};
    for (const item of errors) {
      if (!item || typeof item !== "object") continue;
      const { path, msg } = item as { path?: unknown; msg?: unknown };
      if (typeof path === "string" && path && typeof msg === "string" && msg) {
        mapped[path] = msg;
      }
    }
    return Object.keys(mapped).length > 0 ? mapped : undefined;
  }

  if (errors && typeof errors === "object") {
    const entries = Object.entries(errors as Record<string, unknown>).filter(
      (entry): entry is [string, string] => typeof entry[1] === "string",
    );
    return entries.length > 0 ? Object.fromEntries(entries) : undefined;
  }

  return undefined;
};

/** Turn an Axios error body into a message and optional field errors. */
export const readApiFailure = (error: unknown, fallback: string): ApiFailure => {
  if (axios.isAxiosError(error)) {
    const body = error.response?.data as ErrorBody | undefined;
    return {
      message: typeof body?.message === "string" && body.message ? body.message : fallback,
      fieldErrors: toFieldErrors(body?.errors),
    };
  }
  if (error instanceof Error && error.message) {
    return { message: error.message };
  }
  return { message: fallback };
};
