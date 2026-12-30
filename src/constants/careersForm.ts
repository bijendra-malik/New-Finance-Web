/** Careers form constants — open roles now come from the backend API. */

export const OPEN_APPLICATION = "Open application";

export const EXPERIENCE_LEVELS = [
  "Fresher",
  "Less than 1 year",
  "1-2 years",
  "2-5 years",
  "5+ years",
] as const;

/** "Tell us about yourself" is capped at 200 characters. */
export const ABOUT_MAX_LENGTH = 200;

/** Uploads are capped at 3 MB. */
export const RESUME_MAX_BYTES = 3 * 1024 * 1024;
export const RESUME_MAX_MB = Math.round(RESUME_MAX_BYTES / (1024 * 1024));
export const RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;
