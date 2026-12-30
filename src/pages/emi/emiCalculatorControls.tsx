import { useEffect, useRef, useState } from "react";
import { loanTypes, T } from "./emiCalculatorData";
import { Icon } from "./emiCalculatorIcons";

// ── Styled range slider ────────────────────────────────────────────────────────
export function Slider({
  value, min, max, step, onChange, color, ariaLabel,
}: { value: number; min: number; max: number; step: number; onChange: (n: number) => void; color: string; ariaLabel: string }) {
  const pct = max === min ? 0 : Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  return (
    <input
      type="range"
      aria-label={ariaLabel}
      min={min} max={max} step={step} value={value}
      onChange={e => onChange(Number(e.target.value))}
      className="emi-slider w-full cursor-pointer"
      style={{
        "--fill": `${pct}%`,
        "--track-color": color,
      } as React.CSSProperties}
    />
  );
}

const presetLine = (type: { id: string; rate: number; minTenure: number; maxTenure: number }) =>
  type.id === "custom"
    ? "Your own amount, rate and tenure"
    : `${type.rate}% p.a. · ${type.minTenure}–${type.maxTenure} yr`;

// ── Loan-type dropdown ────────────────────────────────────────────────────────
export function LoanTypePicker({
  value,
  onChange,
}: { value: string; onChange: (id: string) => void }) {
  const selected = loanTypes.find(l => l.id === value) ?? loanTypes[0];
  const selectedIndex = Math.max(0, loanTypes.findIndex(l => l.id === selected.id));
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(selectedIndex);
  const wrapRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector<HTMLElement>(`[data-idx="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  // Highlight the current choice each time the list is opened.
  const openList = () => {
    setActive(selectedIndex);
    setOpen(true);
  };

  const choose = (id: string) => {
    onChange(id);
    setOpen(false);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (!open) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        openList();
      }
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive(index => (index + step + loanTypes.length) % loanTypes.length);
      return;
    }
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setActive(event.key === "Home" ? 0 : loanTypes.length - 1);
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const next = loanTypes[active];
      if (next) choose(next.id);
    }
  };

  return (
    <div ref={wrapRef} className="relative w-full md:w-73 md:shrink-0">
      <button
        type="button"
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Loan type: ${selected.full}`}
        className="flex min-h-14 w-full cursor-pointer items-center gap-2.5 rounded-xl border bg-white px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2"
        style={{
          borderColor: open ? T.emerald : T.line,
          boxShadow: open ? `0 0 0 3px ${T.emeraldSoft}` : "none",
        }}
      >
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg [&>svg]:h-4.5 [&>svg]:w-4.5"
          style={{ background: T.cream, border: `1px solid ${T.line}`, color: T.navy }}
        >
          <Icon id={selected.id} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-bold leading-tight" style={{ color: T.ink }}>
            {selected.full}
          </span>
          <span className="mt-0.5 block truncate text-[10.5px]" style={{ color: T.inkSoft }}>
            {presetLine(selected)}
          </span>
        </span>
        <svg
          className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke={T.inkSoft}
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div
          ref={listRef}
          role="listbox"
          aria-label="Loan type"
          className="absolute inset-x-0 z-(--z-dropdown) mt-2 max-h-80 overflow-y-auto overscroll-contain rounded-2xl border bg-white p-1.5"
          style={{ borderColor: T.line, boxShadow: "0 26px 50px -26px rgba(4,78,116,0.45)" }}
        >
          {loanTypes.map((type, index) => {
            const isSelected = type.id === selected.id;
            const isActive = index === active;
            return (
              <button
                key={type.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                data-idx={index}
                onMouseEnter={() => setActive(index)}
                onClick={() => choose(type.id)}
                className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--brand-teal)"
                style={{ background: isActive ? T.cream : "transparent" }}
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg [&>svg]:h-4 [&>svg]:w-4"
                  style={{ background: isSelected ? T.emeraldSoft : T.cream, color: T.navy }}
                >
                  <Icon id={type.id} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[12.5px] font-bold leading-tight" style={{ color: T.ink }}>
                    {type.full}
                  </span>
                  <span className="mt-0.5 block truncate text-[10.5px]" style={{ color: T.inkSoft }}>
                    {presetLine(type)}
                  </span>
                </span>
                {isSelected && (
                  <svg
                    className="h-4 w-4 shrink-0"
                    fill="none"
                    stroke={T.emerald}
                    strokeWidth="2.4"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
