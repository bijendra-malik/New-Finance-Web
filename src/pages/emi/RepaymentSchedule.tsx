import Container from "../../components/common/Container";
import { T, serif, fmt } from "./emiCalculatorData";
import type { AmortizationRow } from "./emiMath";

interface RepaymentScheduleProps {
  rows: AmortizationRow[];
  amount: number;
  totalInterest: number;
}

const RepaymentSchedule = ({ rows, amount, totalInterest }: RepaymentScheduleProps) => (
  <div style={{ background: T.paper, borderTop: `1px solid ${T.line}` }}>
    <Container>
      <div className="px-4 py-10 md:px-8">
        <div className="mx-auto max-w-6xl">
          <h3 className="text-lg font-bold" style={{ ...serif, color: T.ink }}>Year-by-year repayment</h3>
          <p className="mt-1 text-sm" style={{ color: T.inkSoft }}>
            How much you repay each year, and how much is still owed.
          </p>

          <div className="mt-5 overflow-x-auto rounded-2xl" style={{ border: `1px solid ${T.line}` }}>
            <table className="w-full text-[13px] sm:text-sm">
              <thead>
                <tr style={{ background: T.navy }}>
                  {["Year", "Principal", "Interest", "Balance"].map((heading) => (
                    <th
                      key={heading}
                      className="whitespace-nowrap px-2 py-3 sm:px-4 text-left text-[10.5px] font-semibold uppercase tracking-wide text-white"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr
                    key={row.yr}
                    className="transition-colors"
                    style={{
                      background: index % 2 === 0 ? T.paper : "#F7FBFB",
                      borderBottom: `1px solid ${T.line}`,
                    }}
                  >
                    <td className="whitespace-nowrap px-2 py-3 sm:px-4 font-bold" style={{ color: T.ink }}>
                      Year {row.yr}
                    </td>
                    <td className="whitespace-nowrap px-2 py-3 sm:px-4 font-semibold tabular-nums" style={{ color: T.emerald }}>
                      {fmt(Math.round(row.yPrincipal))}
                    </td>
                    <td className="whitespace-nowrap px-2 py-3 sm:px-4 font-semibold tabular-nums" style={{ color: T.rust }}>
                      {fmt(Math.round(row.yInterest))}
                    </td>
                    <td className="whitespace-nowrap px-2 py-3 sm:px-4 font-bold tabular-nums" style={{ color: T.navy }}>
                      {fmt(Math.round(row.balance))}
                    </td>
                  </tr>
                ))}
                <tr style={{ borderTop: `2px solid ${T.gold}`, background: "#FBF7E6" }}>
                  <td className="px-2 py-3 sm:px-4 text-[10.5px] font-extrabold uppercase tracking-wide" style={{ color: T.ink }}>
                    Total
                  </td>
                  <td className="whitespace-nowrap px-2 py-3 sm:px-4 font-extrabold tabular-nums" style={{ color: T.emerald }}>
                    {fmt(amount)}
                  </td>
                  <td className="whitespace-nowrap px-2 py-3 sm:px-4 font-extrabold tabular-nums" style={{ color: T.rust }}>
                    {fmt(Math.round(totalInterest))}
                  </td>
                  <td className="px-2 py-3 sm:px-4 font-extrabold" style={{ color: T.inkSoft }}>—</td>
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
