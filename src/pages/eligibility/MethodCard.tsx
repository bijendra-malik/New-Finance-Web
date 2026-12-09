import type { ComponentType } from "react";
import { formatINRRounded } from "../../utils/formatters";
import { SERIF } from "./formState";

export interface MethodBadge {
  label: string;
  tone?: "primary" | "muted";
}

const MethodCard = ({
  icon: Icon,
  title,
  value,
  badge,
  empty,
  highlight = false,
  inputs,
}: {
  icon?: ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  value: number;
  badge?: MethodBadge;
  empty?: string;
  highlight?: boolean;
  inputs?: readonly string[];
}) => (
  <article
    className={`flex flex-col rounded-xl border bg-white p-4 ${
      highlight ? "border-(--brand-teal) ring-1 ring-(--brand-teal-33)" : "border-(--border-subtle)"
    }`}
  >
    <div className="flex min-w-0 items-center gap-2.5">
      {Icon && (
        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-(--surface-tint) text-(--brand-teal-deep)"
        >
          <Icon className="h-4 w-4" strokeWidth={2} />
        </span>
      )}
      <h3 className="min-w-0 text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-500">{title}</h3>
    </div>

    {empty ? (
      <p className="mt-3 text-[12.5px] leading-5 text-slate-500">{empty}</p>
    ) : (
      <div className="mt-3 flex flex-wrap items-end justify-between gap-x-2 gap-y-1">
        <p className="text-[22px] font-bold leading-none tabular-nums text-(--brand-navy)" style={SERIF}>
          {formatINRRounded(value)}
        </p>
        {badge && (
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-widest ${
              badge.tone === "primary"
                ? "bg-(--surface-tint) text-(--brand-teal-deep)"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            {badge.label}
          </span>
        )}
      </div>
    )}

    {inputs && inputs.length > 0 && (
      <p className="mt-auto pt-2.5 text-[11px] leading-4 text-slate-400">
        <span className="font-semibold text-slate-500">Uses:</span> {inputs.join(" · ")}
      </p>
    )}
  </article>
);

export default MethodCard;
