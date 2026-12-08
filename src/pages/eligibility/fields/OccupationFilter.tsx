interface Props {
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  label?: string;
}

/** Pill-style occupation selector shared by every eligibility product and the co-applicant block. */
const OccupationFilter = ({ value, options, onChange, label = "Occupation" }: Props) => {
  if (options.length === 0) return null;
  return (
    <div>
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-(--brand-dark)">{label}</p>
      <div
        role="group"
        aria-label={label}
        className="flex flex-col gap-1.5 rounded-xl bg-slate-100 p-1 sm:flex-row sm:flex-wrap"
      >
        {options.map((option) => {
          const active = option === value;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              aria-pressed={active}
              className={`flex-1 cursor-pointer rounded-lg px-3 py-2 text-[12px] font-bold transition-all ${active ? "bg-white text-(--brand-navy) shadow-sm" : "text-slate-500 hover:text-slate-700"
                }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default OccupationFilter;
