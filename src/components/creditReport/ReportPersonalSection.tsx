import { CreditCard, IdCard, Mail, Phone, User } from "lucide-react";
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
              <span className="flex min-w-0 flex-col gap-0.5">
                {details.emails.map((email) => (
                  <span key={email} className="min-w-0 break-all">
                    {email}
                  </span>
                ))}
              </span>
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
              <span className="flex min-w-0 flex-col gap-0.5">
                {details.phones.map((phone) => (
                  <span key={phone} className="min-w-0 wrap-break-word">
                    {phone}
                  </span>
                ))}
              </span>
            </span>
          ) : (
            dash
          )
        }
      />
      {details.voterId && <InfoRow label="Voter ID" value={details.voterId} />}
      {details.socialId && <InfoRow label="Social ID" value={details.socialId} />}
    </div>
  </section>
);

export const ReportAddressList = ({ details }: ReportPersonalSectionProps) => (
  <div className="min-w-0 border-t border-slate-100 px-4 py-4 sm:px-7">
    {details.addresses.length === 0 ? (
      <p className="mt-2 text-[13px] text-slate-500">No address is listed in this report.</p>
    ) : (
      <div className="mt-2.5 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50 text-[11px] font-extrabold uppercase tracking-[0.08em] text-slate-600">
              <th scope="col" className="px-4 py-2.5">Address</th>
              <th scope="col" className="px-4 py-2.5">Type</th>
              <th scope="col" className="px-4 py-2.5">Residence</th>
              <th scope="col" className="px-4 py-2.5">Region / Pincode</th>
              <th scope="col" className="px-4 py-2.5">Reported By</th>
              <th scope="col" className="px-4 py-2.5">Reported On</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white text-[13px]">
            {details.addresses.map((address, index) => (
              <tr key={`${address.line}-${index}`} className="align-top transition-colors hover:bg-slate-50/70">
                <td className="max-w-sm px-4 py-3 font-bold leading-snug text-slate-800 wrap-break-word">
                  {show(address.line)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {address.addressType ? (
                    <span className="inline-flex items-center gap-1 rounded-xl bg-(--brand-teal-14) px-2.5 py-1 text-[10px] font-extrabold uppercase leading-snug tracking-[0.06em] text-(--brand-navy)">
                      {address.addressType}
                      {address.addressTypeCode && (
                        <span className="font-mono text-[10px] font-bold text-slate-500">
                          ({address.addressTypeCode})
                        </span>
                      )}
                    </span>
                  ) : (
                    dash
                  )}
                </td>
                <td className="px-4 py-3 font-semibold text-slate-700 whitespace-nowrap">
                  {address.residenceCode || address.residenceCodeCode ? (
                    <>
                      {show(address.residenceCode)}
                      {address.residenceCodeCode && (
                        <span className="ml-1 font-mono text-[11px] font-semibold text-slate-500">
                          ({address.residenceCodeCode})
                        </span>
                      )}
                    </>
                  ) : (
                    dash
                  )}
                </td>
                <td className="px-4 py-3 font-semibold text-slate-600 whitespace-nowrap">
                  {[address.region, address.pincode].filter(Boolean).join(" · ") || dash}
                </td>
                <td className="px-4 py-3 font-semibold text-slate-700">
                  {show(address.reportedBy)}
                </td>
                <td className="px-4 py-3 font-semibold text-slate-600 whitespace-nowrap">
                  {address.reportedDate ? formatReportDate(address.reportedDate) : dash}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </div>
);
