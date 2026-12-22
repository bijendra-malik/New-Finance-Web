/** Shared request helpers for the Vite dev middleware and Vercel functions. */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ApiResult {
  status: number;
  body: Record<string, unknown> & { success: boolean; message: string };
}

export const fail = (status: number, message: string): ApiResult => ({
  status,
  body: { success: false, message },
});

export const asRecord = (body: unknown): Record<string, unknown> =>
  body && typeof body === "object" ? (body as Record<string, unknown>) : {};

export const readString = (body: Record<string, unknown>, key: string): string => {
  const value = body[key];
  return typeof value === "string" ? value.trim() : "";
};
