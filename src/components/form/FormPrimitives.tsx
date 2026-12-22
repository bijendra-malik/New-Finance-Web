import type { ReactNode } from "react";
import { THEME as C } from "../../constants/theme";

export const FormCard = ({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) => (
  <div className="bg-(--form-card-bg) rounded-(--form-card-radius) shadow-sm overflow-hidden mb-5" style={{ border: `1px solid ${C.teal22}` }}>
    <div className="px-6 py-4 border-b" style={{ background: `linear-gradient(90deg,${C.teal14},${C.navy14})`, borderColor: `${C.teal20}` }}>
      <h2 className="text-base font-bold uppercase tracking-wide" style={{ color: C.dark }}>{title}</h2>
      <p className="text-xs mt-0.5" style={{ color: C.gray }}>{subtitle}</p>
    </div>
    <div className="p-(--form-card-pad)">{children}</div>
  </div>
);

export const FieldLabel = ({ label, required }: { label: string; required?: boolean }) => (
  <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: C.dark }}>
    {label}{required && <span className="text-red-500 ml-0.5">*</span>}
  </label>
);

export const FieldError = ({ msg, id }: { msg?: string; id?: string }) => msg
  ? <p id={id} className="text-xs text-red-500 mt-1">{msg}</p> : null;
