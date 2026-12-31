import { Calendar, Mail, MapPin, Phone, User } from "lucide-react";
import { InfoRow, ReportSection } from "./ReportSection";
import { dash, formatReportDate, show } from "./reportDetailsUi";
import type { CreditReportDetails } from "./creditReportDetails";

interface ReportPersonalSectionProps {
  details: CreditReportDetails;
}

/** Identity details and addresses from the bureau report. */
const ReportPersonalSection = ({ details }: ReportPersonalSectionProps) => (
  <ReportSection title="Personal Information">
    <div className="mb-4 flex flex-wrap items-center gap-2 text-[11.5px] font-bold text-slate-500">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-(--brand-teal-14) px-2.5 py-0.5 text-(--brand-navy)">
        <User className="h-3.5 w-3.5" aria-hidden="true" />
        Bureau score {details.scoreValue || dash}
      </span>
      {details.scoreName && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5">
          {details.scoreName}
        </span>
      )}
      {details.generatedAt && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          Generated {formatReportDate(details.generatedAt)}
        </span>
      )}
    </div>

    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
      <InfoRow label="Full name" value={show(details.fullName)} />
      <InfoRow label="Date of birth" value={formatReportDate(details.dateOfBirth)} />
      <InfoRow label="Gender" value={show(details.gender)} />
      <InfoRow label="PAN" value={show(details.pan)} />
      <InfoRow
        label="Email"
        value={
          details.emails.length ? (
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              {details.emails.join(", ")}
            </span>
          ) : (
            dash
          )
        }
      />
      <InfoRow
        label="Phone"
        value={
          details.phones.length ? (
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              {details.phones.join(", ")}
            </span>
          ) : (
            dash
          )
        }
      />
    </div>

    <h4 className="mt-5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
      Addresses on record
    </h4>
    {details.addresses.length === 0 ? (
      <p className="mt-2 text-[13px] text-slate-500">No address is listed in this report.</p>
    ) : (
      <ul className="mt-2 space-y-2">
        {details.addresses.map((address, index) => (
          <li
            key={`${address.line}-${index}`}
            className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5"
          >
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-(--brand-teal-deep)" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-[13px] font-bold leading-snug text-slate-800">{show(address.line)}</p>
              <p className="mt-0.5 text-[11.5px] font-semibold text-slate-500">
                {[
                  address.region && `Region ${address.region}`,
                  address.pincode && `Pincode ${address.pincode}`,
                  address.reportedDate && `Reported ${formatReportDate(address.reportedDate)}`,
                ]
                  .filter(Boolean)
                  .join(" · ") || dash}
              </p>
            </div>
          </li>
        ))}
      </ul>
    )}
  </ReportSection>
);

export default ReportPersonalSection;
