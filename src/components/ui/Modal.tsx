import { useEffect, useInsertionEffect, useRef } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { cx } from "./cx";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
  maxWidth?: string;
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[contenteditable='true']",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

const openModalStack: symbol[] = [];

const getFocusableElements = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter((element) => {
    if (element.getAttribute("aria-hidden") === "true") return false;
    if (element.closest("[hidden], [inert]")) return false;
    return element.getClientRects().length > 0;
  });

const Modal = ({ open, onClose, labelledBy, children, maxWidth = "max-w-lg" }: ModalProps) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  // Runs before autoFocus and layout effects, so the opener is still the active element.
  useInsertionEffect(() => {
    if (!open) return;
    const active = document.activeElement;
    previouslyFocusedRef.current = active instanceof HTMLElement ? active : null;
  }, [open]);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    const modalId = Symbol("modal");
    openModalStack.push(modalId);
    const isTopModal = () => openModalStack[openModalStack.length - 1] === modalId;
    const previouslyFocused = previouslyFocusedRef.current;

    if (!dialog.contains(document.activeElement)) {
      dialog.focus({ preventScroll: true });
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (!isTopModal()) return;

      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getFocusableElements(dialog);
      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus({ preventScroll: true });
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (!dialog.contains(active) || active === dialog) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    // If focus lands outside the open dialog for any reason, pull it back inside.
    const onFocusIn = (event: FocusEvent) => {
      if (!isTopModal()) return;
      if (event.target instanceof Node && !dialog.contains(event.target)) {
        dialog.focus({ preventScroll: true });
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
      const stackIndex = openModalStack.indexOf(modalId);
      if (stackIndex !== -1) openModalStack.splice(stackIndex, 1);

      if (!previouslyFocused?.isConnected) return;
      const remainingDialogs = Array.from(
        document.querySelectorAll<HTMLElement>('[role="dialog"][aria-modal="true"]'),
      ).filter((root) => root !== dialog);
      const previousIsInRemainingDialog = remainingDialogs.some((root) =>
        root.contains(previouslyFocused),
      );
      if (remainingDialogs.length === 0 || previousIsInRemainingDialog) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [open]);

  useBodyScrollLock(open);

  if (!open) return null;

  return createPortal(
    <>
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-sm"
        style={{ zIndex: "var(--z-backdrop)" }}
        onClick={onClose}
      />
      <div
        className="fixed inset-0 flex items-start justify-center overflow-y-auto p-3 sm:items-center sm:p-4"
        style={{ zIndex: "var(--z-modal)" }}
      >
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
          tabIndex={-1}
          className={cx(
            "relative flex max-h-[94dvh] w-full min-w-0 flex-col overflow-hidden rounded-2xl bg-white shadow-2xl outline-none",
            maxWidth,
          )}
        >
          {children}
        </div>
      </div>
    </>,
    document.body,
  );
};

export default Modal;
