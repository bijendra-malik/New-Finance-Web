import { useContext } from "react";
import { ApplyModalContext } from "../../context/applyModalContext";
import Button from "../ui/Button";

export const ApplyCta = ({
  label = "Apply Now",
  note,
}: {
  label?: string;
  note?: string;
}) => {
  const openApply = useContext(ApplyModalContext);
  return (
    <div className="flex flex-col items-start gap-4 rounded-2xl border border-(--brand-navy)/12 bg-sky-50/60 p-5 sm:flex-row sm:items-center">
      <Button type="button" onClick={openApply} className="shrink-0">
        {label}
      </Button>
      {note ? <p className="text-sm leading-relaxed text-slate-600">{note}</p> : null}
    </div>
  );
};
