import { ChevronDown, SlidersHorizontal, X } from "lucide-react";

const FilterSelect = ({
  id, label, allLabel, options, value, onChange,
}: {
  id: string;
  label: string;
  allLabel: string;
  options: string[];
  value: string;
  onChange: (next: string) => void;
}) => (
  <div className="min-w-0">
    <label htmlFor={id} className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
      {label}
    </label>
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full appearance-none rounded-xl border bg-white px-3.5 py-2.5 pr-9 text-sm font-semibold transition-colors focus:outline-none focus:border-(--brand-teal) focus:ring-2 focus:ring-(--brand-teal-33) ${value !== "All"
          ? "border-(--brand-teal) text-(--brand-navy)"
          : "border-(--form-field-border) text-slate-700 hover:border-slate-300"
          }`}
      >
        <option value="All">{allLabel}</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
    </div>
  </div>
);

const CareerFilters = ({
  departments, employmentTypes, experienceLevels,
  department, type, experience, hasActiveFilters,
  onDepartmentChange, onTypeChange, onExperienceChange, onClear,
}: {
  departments: string[];
  employmentTypes: string[];
  experienceLevels: string[];
  department: string;
  type: string;
  experience: string;
  hasActiveFilters: boolean;
  onDepartmentChange: (next: string) => void;
  onTypeChange: (next: string) => void;
  onExperienceChange: (next: string) => void;
  onClear: () => void;
}) => (
  <div className="mb-6 rounded-2xl border border-slate-200/80 bg-(--surface-muted) p-4 sm:p-5">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
        <SlidersHorizontal className="h-4 w-4 text-(--brand-navy)" aria-hidden="true" />
        Filter roles
      </p>
      {hasActiveFilters && (
        <button
          type="button"
          onClick={onClear}
          className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 transition-colors hover:border-(--brand-navy) hover:text-(--brand-navy) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
          Clear filters
        </button>
      )}
    </div>

    <div className="mt-3.5 grid gap-3 sm:grid-cols-3">
      {departments.length > 1 && (
        <FilterSelect
          id="career-filter-department"
          label="Department"
          allLabel="All roles"
          options={departments}
          value={department}
          onChange={onDepartmentChange}
        />
      )}
      {employmentTypes.length > 1 && (
        <FilterSelect
          id="career-filter-type"
          label="Job type"
          allLabel="All types"
          options={employmentTypes}
          value={type}
          onChange={onTypeChange}
        />
      )}
      {experienceLevels.length > 1 && (
        <FilterSelect
          id="career-filter-experience"
          label="Experience"
          allLabel="All levels"
          options={experienceLevels}
          value={experience}
          onChange={onExperienceChange}
        />
      )}
    </div>
  </div>
);

export default CareerFilters;
