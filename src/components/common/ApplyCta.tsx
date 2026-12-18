import { useContext } from "react";
import { ApplyModalContext } from "../../context/applyModalContext";

/** Inline application button that opens the shared application pop-up. */
export const ApplyCta = ({
  label = "Apply Now",
  note,
}: {
  label?: string;
  note?: string;
}) => {
  const openApply = useContext(ApplyModalContext);
  return (
    <div className="flex flex-col items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center">
      <button
        type="button"
        onClick={openApply}
        className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:brightness-110"
        style={{ background: "linear-gradient(120deg, var(--brand-navy), var(--brand-teal))" }}
      >
        {label}
      </button>
      {note ? <p className="text-sm text-gray-600">{note}</p> : null}
    </div>
  );
};
