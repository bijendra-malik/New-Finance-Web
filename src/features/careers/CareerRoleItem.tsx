import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { CareerJob } from "../../api/careers";
import { careerApplyHref } from "./careerJob";
import CareerRoleDetails from "./CareerRoleDetails";

const APPLY_LINK =
  "inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-(--brand-navy) px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-(--brand-navy-deep) hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2 active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";

const CareerRoleItem = ({ role }: { role: CareerJob }) => (
  <article className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-(--shadow-xs) transition-colors duration-200 hover:border-(--brand-teal)/50 sm:p-6">
    <div className="flex-1">
      <CareerRoleDetails role={role} />
    </div>

    <footer className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
      <p className="flex items-center gap-2 text-xs font-semibold text-slate-500">
        <span
          aria-hidden="true"
          className={`h-2 w-2 shrink-0 rounded-full ${role.isAcceptingApplications ? "bg-(--brand-teal)" : "bg-slate-300"}`}
        />
        {role.isAcceptingApplications ? "Accepting applications" : "Applications closed"}
      </p>
      {role.isAcceptingApplications && (
        <Link to={careerApplyHref(role)} className={`${APPLY_LINK} w-full sm:w-auto`}>
          Apply now
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </footer>
  </article>
);

export default CareerRoleItem;
