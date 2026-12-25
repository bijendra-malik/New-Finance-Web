import Modal from "../ui/Modal";
import FranchiseForm from "./FranchiseForm";
import FranchiseIcon from "./FranchiseIcon";
import useMediaQuery from "../../hooks/useMediaQuery";

interface FranchiseeApplicationModalProps {
  open: boolean;
  onClose: () => void;
  /** Currently selected plan — kept on the page so a plan card can pre-select it. */
  packageId: string | null;
  onPackageChange: (planId: string) => void;
}

const FranchiseeApplicationModal = ({
  open,
  onClose,
  packageId,
  onPackageChange,
}: FranchiseeApplicationModalProps) => {
  const isWide = useMediaQuery("(min-width: 1024px)");

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="franchisee-application-title"
      maxWidth="max-w-4xl"
    >
      {/* Header */}
      <div
        className="relative shrink-0 overflow-hidden px-5 py-4 sm:px-7 sm:py-5"
        style={{ background: "linear-gradient(125deg,#0b1730 0%,#123f6b 50%,#0f7ba8 78%,#17a08a 100%)" }}
      >
        <div className="pointer-events-none absolute -right-16 -top-20 h-44 w-44 rounded-full border-20 border-white/5" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-40 w-40 rounded-full border-16 border-white/5" />

        <div className="relative flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              style={{
                background: "rgba(242,242,49,0.14)",
                color: "var(--brand-yellow)",
                border: "1px solid rgba(242,242,49,0.4)",
              }}
            >
              <FranchiseIcon name="handshake" className="h-5.5 w-5.5" />
            </span>
            <div>
              <span className="flex items-center gap-2 text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-(--brand-yellow)">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-(--brand-yellow)" />
                Apply to Be a Franchisee
              </span>
              <h2
                id="franchisee-application-title"
                className="mt-1 text-[20px] font-extrabold leading-tight tracking-tight text-white sm:text-[24px]"
              >
                Franchisee Application
              </h2>
              <p className="mt-1 max-w-2xl text-[12.5px] leading-relaxed text-white/75">
                Share your details as they appear on official documents and pick a package duration.
                Fields marked * are required.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 cursor-pointer rounded-xl border border-white/25 bg-white/10 p-2 text-white/80 transition-colors hover:border-white/40 hover:bg-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Body */}
      <div
        className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6"
        style={{ background: "linear-gradient(180deg,#f8fbfd 0%,#eef6fa 100%)" }}
      >
        <FranchiseForm
          variant="franchisee"
          presentation={isWide ? "horizontal" : "stepped"}
          packageId={packageId ?? undefined}
          onPackageChange={onPackageChange}
        />
      </div>
    </Modal>
  );
};

export default FranchiseeApplicationModal;
