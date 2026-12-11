import Modal from "../../../components/ui/Modal";

/** Confirm before the saved draft is permanently dropped. */
export const DiscardDraftModal = ({
  open,
  customerName,
  productName,
  discarding,
  onClose,
  onConfirm,
}: {
  open: boolean;
  customerName?: string;
  productName: string;
  discarding: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) => (
  <Modal
    open={open}
    onClose={onClose}
    labelledBy="discard-draft-confirm-title"
    maxWidth="max-w-md"
  >
    <div className="px-5 pt-5">
      <p className="text-[11px] font-extrabold uppercase tracking-widest text-red-600">
        Permanent action
      </p>
      <h2 id="discard-draft-confirm-title" className="mt-1 text-xl font-extrabold text-slate-900">
        Discard this draft?
      </h2>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        Once discarded, the saved draft for {customerName ?? "this customer"} will be
        permanently deleted and you will need to fill in the {productName} form again.
        Nothing has been sent to the lenders yet.
      </p>
    </div>
    <div className="mt-5 flex flex-col-reverse gap-2 border-t border-slate-100 px-5 py-4 sm:flex-row sm:justify-end">
      <button
        type="button"
        onClick={onClose}
        disabled={discarding}
        className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
      >
        Keep draft
      </button>
      <button
        type="button"
        onClick={onConfirm}
        disabled={discarding}
        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {discarding ? "Discarding…" : "Discard draft"}
      </button>
    </div>
  </Modal>
);
