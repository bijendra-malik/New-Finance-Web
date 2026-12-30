import type { RefObject } from "react";
import { Upload } from "lucide-react";
import { RESUME_EXTENSIONS, RESUME_MAX_BYTES } from "../../constants/careersForm";
import { FieldError, FieldLabel } from "./CareerFormField";

const MAX_RESUME_MB = Math.round(RESUME_MAX_BYTES / (1024 * 1024));

const formatFileSize = (bytes: number): string =>
  bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;

const ACTION_LINK =
  "cursor-pointer rounded-lg text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2";

const CareerResumeField = ({
  resume, error, onFile, onRemove, fileRef,
}: {
  resume: File | null;
  error?: string;
  onFile: (file: File | undefined) => void;
  onRemove: () => void;
  fileRef: RefObject<HTMLInputElement | null>;
}) => {
  const errorId = error ? "career-resume-error" : undefined;
  return (
    <div>
      <FieldLabel htmlFor="career-resume">Resume</FieldLabel>
      <input
        ref={fileRef}
        id="career-resume"
        type="file"
        accept={RESUME_EXTENSIONS.join(",")}
        className="sr-only"
        onChange={(e) => onFile(e.target.files?.[0])}
      />
      {resume ? (
        <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-(--surface-muted) px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-800">{resume.name}</p>
            <p className="text-xs text-slate-500">Attached · {formatFileSize(resume.size)}</p>
          </div>
          <div className="flex shrink-0 items-center gap-4 sm:gap-3">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className={`${ACTION_LINK} text-(--brand-navy) hover:underline`}
            >
              Change
            </button>
            <button
              type="button"
              onClick={onRemove}
              className={`${ACTION_LINK} text-(--form-error-text) hover:underline`}
            >
              Remove
            </button>
          </div>
        </div>
      ) : (
        <label
          htmlFor="career-resume"
          className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed px-4 py-7 text-center transition-colors focus-within:ring-2 focus-within:ring-(--brand-teal-33) hover:border-(--brand-teal) hover:bg-(--brand-teal-14) ${
            error ? "border-red-400" : "border-slate-300"
          }`}
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-(--brand-navy-14) text-(--brand-navy)">
            <Upload className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold text-slate-700">Click to upload resume</span>
          <span className="text-[11px] text-slate-500">PDF, DOC or DOCX (max {MAX_RESUME_MB} MB)</span>
        </label>
      )}
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
};

export default CareerResumeField;
