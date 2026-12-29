const ABSOLUTE_API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://new-finance-back.onrender.com/api";

export const API_BASE_URL = import.meta.env.DEV ? "/api" : ABSOLUTE_API_BASE_URL;

export const API_DEFAULT_HEADERS = {
  "Content-Type": "application/json",
} as const;
