import {
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  Clock,
  GraduationCap,
  MapPin,
  UserCheck,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { CareerJob } from "../../api/careers";
import { formatPublishedDate } from "./careerJob";

interface RoleFact {
  icon: LucideIcon;
  label: string;
  value: string;
  wide?: boolean;
}

const roleFacts = (role: CareerJob): RoleFact[] => {
  const facts: RoleFact[] = [
    { icon: MapPin, label: "Location", value: role.location, wide: true },
    { icon: Wallet, label: "Salary", value: role.salaryLabel },
    { icon: Briefcase, label: "Experience", value: role.experience },
    { icon: Building2, label: "Work mode", value: role.workMode },
    { icon: CalendarDays, label: "Working days", value: role.workingDays },
    { icon: Clock, label: "Work timing", value: role.workTiming },
    { icon: GraduationCap, label: "Education", value: role.educationQualification, wide: true },
    { icon: UserCheck, label: "Gender preference", value: role.genderPreferenceLabel },
  ];
  return facts.filter((fact) => fact.value !== "");
};

const Fact = ({ icon: Icon, label, value, wide = false }: RoleFact) => (
  <div className={`flex items-start gap-2.5 ${wide ? "sm:col-span-2" : ""}`}>
    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-(--brand-navy) ring-1 ring-slate-200/80">
      <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
    </span>
    <div className="min-w-0">
      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">{label}</p>
      <p className="mt-0.5 wrap-break-word text-[13px] font-semibold leading-snug text-slate-800">{value}</p>
    </div>
  </div>
);

const CareerRoleDetails = ({
  role, titleAs = "h3", titleId,
}: {
  role: CareerJob;
  titleAs?: "h2" | "h3";
  titleId?: string;
}) => {
  const posted = formatPublishedDate(role.publishedAt);
  const facts = roleFacts(role);
  const Heading = titleAs;

  return (
    <>
      <header>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {role.department && (
              <span className="rounded-full bg-(--brand-navy-14) px-2.5 py-0.5 text-[11px] font-bold text-(--brand-navy)">
                {role.department}
              </span>
            )}
            {role.employmentType && (
              <span className="rounded-full bg-(--brand-teal-14) px-2.5 py-0.5 text-[11px] font-bold text-(--brand-teal-deep)">
                {role.employmentType}
              </span>
            )}
          </div>
          {posted && (
            <span className="text-[11px] font-medium text-slate-400">Posted {posted}</span>
          )}
        </div>
        <Heading id={titleId} className="mt-3 wrap-break-word text-base font-extrabold leading-snug tracking-tight text-slate-900 sm:text-lg">
          {role.title}
        </Heading>
      </header>

      {role.description && (
        <p className="mt-2 wrap-break-word text-sm leading-relaxed text-slate-600">{role.description}</p>
      )}

      {facts.length > 0 && (
        <div className="mt-4 grid grid-cols-1 gap-x-4 gap-y-3.5 rounded-xl border border-slate-100 bg-(--surface-muted) p-3.5 sm:grid-cols-2 sm:p-4">
          {facts.map((fact) => (
            <Fact key={fact.label} {...fact} />
          ))}
        </div>
      )}

      {role.requirements.length > 0 && (
        <div className="mt-4">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
            Requirements
          </h4>
          <ul className="mt-2 grid gap-1.5 text-[13px] leading-relaxed text-slate-600">
            {role.requirements.map((requirement, index) => (
              <li key={`${requirement}-${index}`} className="flex gap-2">
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-(--brand-teal-deep)"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                <span>{requirement}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {role.skills.length > 0 && (
        <div className="mt-4">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
            Skills
          </h4>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {role.skills.map((skill, index) => (
              <li
                key={`${skill}-${index}`}
                className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default CareerRoleDetails;
