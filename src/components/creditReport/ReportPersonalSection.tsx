import { Calendar, CreditCard, IdCard, Mail, MapPin, Phone, User } from "lucide-react";
import { InfoRow } from "./ReportSection";
import { dash, formatReportDate, show } from "./reportDetailsUi";
import type { CreditReportDetails } from "./report/reportTypes";

interface ReportPersonalSectionProps {
  details: CreditReportDetails;
}

const initialsFor = (fullName: string): string =>
  fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase() || "—";

export const ReportPersonalIdentity = ({ details }: ReportPersonalSectionProps) => (
  <section aria-labelledby="report-personal-title" className="min-w-0">
    <div className="flex min-w-0 items-start gap-3.5">
      <span
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-base font-extrabold text-white shadow-[0_10px_24px_-14px_rgba(7,35,56,0.6)]"
        style={{
          background: "linear-gradient(135deg, var(--brand-navy) 0%, var(--brand-teal) 100%)",
        }}
        aria-hidden="true"
      >
        {initialsFor(details.fullName)}
      </span>
      <div className="min-w-0">
        <h3
          id="report-personal-title"
          className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-500"
        >
          Personal Information
        </h3>
        <p className="mt-1 wrap-break-word text-xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-2xl">
          {show(details.fullName)}
        </p>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] font-semibold text-slate-600">
          <span>Date of birth {formatReportDate(details.dateOfBirth)}</span>
          <span aria-hidden="true" className="text-slate-300">
            •
          </span>
          <span className="inline-flex items-center gap-1">
            <User className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            {show(details.gender)}
          </span>
        </p>
      </div>
    </div>

    <div className="mt-4 grid min-w-0 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
      <InfoRow
        label="PAN"
        value={
          details.pan ? (
            <span className="flex min-w-0 max-w-full items-start gap-1.5">
              <CreditCard className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              <span className="min-w-0 wrap-break-word">{details.pan}</span>
            </span>
          ) : (
            dash
          )
        }
      />
      <InfoRow
        label="CKYC ID"
        value={
          details.ckycId ? (
            <span className="flex min-w-0 max-w-full items-start gap-1.5">
              <IdCard className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              <span className="min-w-0 wrap-break-word">{details.ckycId}</span>
            </span>
          ) : (
            dash
          )
        }
      />
      <InfoRow
        label="Email"
        value={
          details.emails.length ? (
            <span className="flex min-w-0 max-w-full items-start gap-1.5">
              <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              <span className="min-w-0 break-all">{details.emails.join(", ")}</span>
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
            <span className="flex min-w-0 max-w-full items-start gap-1.5">
              <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              <span className="min-w-0 wrap-break-word">{details.phones.join(", ")}</span>
            </span>
          ) : (
            dash
          )
        }
      />
    </div>
  </section>
);

export const ReportAddressList = ({ details }: ReportPersonalSectionProps) => (
  <div className="min-w-0 border-t border-slate-100 px-4 py-4 sm:px-7">
    <div className="flex items-center justify-between gap-2">
      <h4 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
        Addresses on record
      </h4>
      {details.addresses.length > 0 && (
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10.5px] font-extrabold text-slate-600">
          {details.addresses.length}
        </span>
      )}
    </div>

    {details.addresses.length === 0 ? (
      <p className="mt-2 text-[13px] text-slate-500">No address is listed in this report.</p>
    ) : (
      <ul className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
        {details.addresses.map((address, index) => (
          <li
            key={`${address.line}-${index}`}
            className="flex min-w-0 items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2.5 sm:px-3.5 sm:py-3"
          >
            <MapPin className="mt-0.5 hidden h-4 w-4 shrink-0 text-(--brand-teal-deep) sm:block" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                {address.addressType && (
                  <span className="inline-flex max-w-full items-center gap-1 rounded-xl bg-(--brand-teal-14) px-2.5 py-1 text-left text-[10px] font-extrabold uppercase leading-snug tracking-[0.06em] text-(--brand-navy)">
                    {address.addressType}
                    {address.addressTypeCode && (
                      <span className="font-mono text-[10px] font-bold text-slate-500">
                        ({address.addressTypeCode})
                      </span>
                    )}
                  </span>
                )}
                {(address.residenceCode || address.residenceCodeCode) && (
                  <span className="inline-flex max-w-full items-center gap-1 rounded-xl bg-white px-2.5 py-1 text-left text-[10.5px] font-bold leading-snug text-slate-600 ring-1 ring-slate-200">
                    Residence code {show(address.residenceCode)}
                    {address.residenceCodeCode && (
                      <span className="font-mono text-[10px] font-bold text-slate-500">
                        ({address.residenceCodeCode})
                      </span>
                    )}
                  </span>
                )}
                {address.reportedBy && (
                  <span className="inline-flex max-w-full items-center rounded-xl bg-white px-2.5 py-1 text-left text-[10.5px] font-bold leading-snug text-slate-600 ring-1 ring-slate-200">
                    Reported by {address.reportedBy}
                  </span>
                )}
                {address.reportedDate && (
                  <span className="inline-flex max-w-full items-center gap-1 rounded-xl bg-white px-2.5 py-1 text-left text-[10.5px] font-bold leading-snug text-slate-600 ring-1 ring-slate-200">
                    <Calendar className="h-3 w-3 shrink-0 text-slate-400" aria-hidden="true" />
                    Reported {formatReportDate(address.reportedDate)}
                  </span>
                )}
              </div>
              <p className="mt-1.5 wrap-break-word text-[13px] font-bold leading-snug text-slate-800">
                {show(address.line)}
              </p>
              <p className="mt-1 text-[11px] font-semibold text-slate-500">
                {[
                  address.region && `Region ${address.region}`,
                  address.pincode && `Pincode ${address.pincode}`,
                ]
                  .filter(Boolean)
                  .join(" · ") || dash}
              </p>
            </div>
          </li>
        ))}
      </ul>
    )}
  </div>
);
