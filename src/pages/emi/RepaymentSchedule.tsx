import Container from "../../components/common/Container";
import { EMI_CARD_STYLE, T, serif, fmt } from "./emiCalculatorData";
import type { AmortizationRow } from "./emiMath";

interface RepaymentScheduleProps {
  rows: AmortizationRow[];
  amount: number;
  totalInterest: number;
}

const RepaymentSchedule = ({ rows, amount, totalInterest }: RepaymentScheduleProps) => (
  <div style={{ background: T.paper, borderTop: `1px solid ${T.line}` }}>
    <Container>
      <div className="px-4 py-10 md:px-8 md:py-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="text-2xl font-extrabold leading-tight md:text-3xl" style={{ ...serif, color: T.ink }}>
                Year-by-year repayment
              </h3>
              <p className="mt-1 text-sm" style={{ color: T.inkSoft }}>
                How much you repay each year, and how much is still owed.
              </p>
            </div>
            <span
              className="rounded-full px-3 py-1 text-[11px] font-bold tabular-nums"
              style={{ background: T.emeraldSoft, color: T.ink }}
            >
              {rows.length} {rows.length === 1 ? "year" : "years"}
            </span>
          </div>

          {/* Mobile: stacked year cards so no column is cut off */}
          <ul className="mt-5 space-y-2.5 sm:hidden">
            {rows.map((row) => (
              <li
                key={row.yr}
                className="rounded-2xl p-3.5"
                style={EMI_CARD_STYLE}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span
                    className="text-[11px] font-bold uppercase tracking-[0.14em]"
                    style={{ color: T.inkSoft }}
                  >
                    Year {row.yr}
                  </span>
                  <span className="text-right text-[13px] font-bold tabular-nums" style={{ color: T.navy }}>
                    <span className="mr-1.5 text-[10.5px] font-semibold uppercase tracking-wide" style={{ color: T.inkSoft }}>
                      Balance
                    </span>
                    {fmt(Math.round(row.balance))}
                  </span>
                </div>
                <dl className="mt-2.5 grid grid-cols-2 gap-2">
                  <div className="rounded-xl px-3 py-2" style={{ background: T.rowAlt }}>
                    <dt className="text-[10.5px] font-bold uppercase tracking-wide" style={{ color: T.inkSoft }}>
                      Principal
                    </dt>
                    <dd className="mt-0.5 text-[13.5px] font-bold tabular-nums" style={{ color: T.emerald }}>
                      {fmt(Math.round(row.yPrincipal))}
                    </dd>
                  </div>
                  <div className="rounded-xl px-3 py-2" style={{ background: T.rowAlt }}>
                    <dt className="text-[10.5px] font-bold uppercase tracking-wide" style={{ color: T.inkSoft }}>
                      Interest
                    </dt>
                    <dd className="mt-0.5 text-[13.5px] font-bold tabular-nums" style={{ color: T.rust }}>
                      {fmt(Math.round(row.yInterest))}
                    </dd>
                  </div>
                </dl>
              </li>
            ))}
            <li
              className="rounded-2xl border p-3.5"
              style={{ background: T.totalTint, borderColor: T.gold, boxShadow: T.cardShadow }}
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[11px] font-extrabold uppercase tracking-wide" style={{ color: T.ink }}>
                  Total
                </span>
                <span className="text-[10.5px] font-semibold uppercase tracking-wide" style={{ color: T.inkSoft }}>
                  Full repayment
                </span>
              </div>
              <dl className="mt-2.5 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-white/70 px-3 py-2">
                  <dt className="text-[10.5px] font-bold uppercase tracking-wide" style={{ color: T.inkSoft }}>
                    Principal
                  </dt>
                  <dd className="mt-0.5 text-[13.5px] font-extrabold tabular-nums" style={{ color: T.emerald }}>
                    {fmt(amount)}
                  </dd>
                </div>
                <div className="rounded-xl bg-white/70 px-3 py-2">
                  <dt className="text-[10.5px] font-bold uppercase tracking-wide" style={{ color: T.inkSoft }}>
                    Interest
                  </dt>
                  <dd className="mt-0.5 text-[13.5px] font-extrabold tabular-nums" style={{ color: T.rust }}>
                    {fmt(Math.round(totalInterest))}
                  </dd>
                </div>
              </dl>
            </li>
          </ul>

          {/* Tablet and desktop: full table */}
          <div
            className="mt-5 hidden overflow-x-auto overscroll-x-contain rounded-2xl sm:block"
            style={EMI_CARD_STYLE}
          >
            <table className="w-full min-w-125 border-collapse text-[13px] md:text-sm">
              <caption className="sr-only">
                Year-by-year repayment schedule with principal paid, interest paid and balance remaining.
              </caption>
              <thead>
                <tr style={{ background: T.navy }}>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-4 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wide text-white md:px-5"
                  >
                    Year
                  </th>
                  {["Principal", "Interest", "Balance"].map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className="whitespace-nowrap px-4 py-3.5 text-right text-[11px] font-semibold uppercase tracking-wide text-white md:px-5"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody
                style={{ "--emi-row-alt": T.rowAlt, "--emi-row-hover": T.rowHover } as React.CSSProperties}
              >
                {rows.map((row) => (
                  <tr
                    key={row.yr}
                    className="emi-schedule-row transition-colors motion-reduce:transition-none"
                    style={{ borderBottom: `1px solid ${T.line}` }}
                  >
                    <th
                      scope="row"
                      className="whitespace-nowrap px-4 py-3.5 text-left font-bold md:px-5"
                      style={{ color: T.ink }}
                    >
                      Year {row.yr}
                    </th>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right font-semibold tabular-nums md:px-5" style={{ color: T.emerald }}>
                      {fmt(Math.round(row.yPrincipal))}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right font-semibold tabular-nums md:px-5" style={{ color: T.rust }}>
                      {fmt(Math.round(row.yInterest))}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right font-bold tabular-nums md:px-5" style={{ color: T.navy }}>
                      {fmt(Math.round(row.balance))}
                    </td>
                  </tr>
                ))}
                <tr style={{ borderTop: `2px solid ${T.gold}`, background: T.totalTint }}>
                  <th
                    scope="row"
                    className="px-4 py-3.5 text-left text-[11px] font-extrabold uppercase tracking-wide md:px-5"
                    style={{ color: T.ink }}
                  >
                    Total
                  </th>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right font-extrabold tabular-nums md:px-5" style={{ color: T.emerald }}>
                    {fmt(amount)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right font-extrabold tabular-nums md:px-5" style={{ color: T.rust }}>
                    {fmt(Math.round(totalInterest))}
                  </td>
                  <td className="px-4 py-3.5 text-right font-extrabold md:px-5" style={{ color: T.inkSoft }}>—</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Container>
  </div>
);

export default RepaymentSchedule;
