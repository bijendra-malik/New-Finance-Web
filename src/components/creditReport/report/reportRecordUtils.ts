import { asRecord, asText } from "../../../utils/objects";

export const asList = (value: unknown): unknown[] =>
  Array.isArray(value) ? value : value == null ? [] : [value];

export const stripPrefix = (text: string): string => text.replace(/^(explain|factor)\s*:\s*/i, "").trim();

export const recordList = (value: unknown): Record<string, unknown>[] =>
  asList(value)
    .map((item) => asRecord(item))
    .filter((item): item is Record<string, unknown> => item !== null);

/** Every object inside the response, in breadth-first order. */
export const allRecords = (root: unknown): Record<string, unknown>[] => {
  const found: Record<string, unknown>[] = [];
  const queue: unknown[] = [root];
  const seen = new Set<unknown>();
  for (let index = 0; index < queue.length; index += 1) {
    const current = queue[index];
    if (current === null || typeof current !== "object" || seen.has(current)) continue;
    seen.add(current);
    if (Array.isArray(current)) {
      queue.push(...current);
      continue;
    }
    const record = current as Record<string, unknown>;
    found.push(record);
    for (const value of Object.values(record)) {
      if (value !== null && typeof value === "object") queue.push(value);
    }
  }
  return found;
};

/** First non-empty text stored under any of the given keys, at any depth. */
export const searchText = (records: readonly Record<string, unknown>[], keys: readonly string[]): string => {
  for (const key of keys) {
    for (const record of records) {
      const text = asText(record[key]);
      if (text) return text;
    }
  }
  return "";
};

/** Every value stored under any of the given keys, at any depth. */
export const searchValues = (
  records: readonly Record<string, unknown>[],
  keys: readonly string[],
): unknown[] => {
  const values: unknown[] = [];
  for (const key of keys) {
    for (const record of records) {
      if (key in record) values.push(...asList(record[key]));
    }
  }
  return values;
};

export const firstText = (value: unknown, keys: readonly string[]): string => {
  const record = asRecord(value);
  if (!record) return "";
  for (const key of keys) {
    const text = asText(record[key]);
    if (text) return text;
  }
  return "";
};

export const normalizeTextList = (values: readonly unknown[], keys: readonly string[]): string[] => {
  const out: string[] = [];
  for (const value of values) {
    const text = typeof value === "string" || typeof value === "number"
      ? asText(value)
      : firstText(value, keys);
    if (text && !out.includes(text)) out.push(text);
  }
  return out;
};

export const textAt = (record: Record<string, unknown> | null, ...path: string[]): string => {
  let current: unknown = record;
  for (const key of path) current = asRecord(current)?.[key];
  return asText(current);
};

export const readFactorText = (texts: readonly unknown[]): string => {
  const cleaned = texts.map((entry) => asText(entry)).filter(Boolean);
  const explain = cleaned.find((entry) => /^explain\s*:/i.test(entry)) ?? cleaned[0] ?? "";
  return stripPrefix(explain);
};
