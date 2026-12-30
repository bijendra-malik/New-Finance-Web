import { ChevronLeft, ChevronRight } from "lucide-react";

const pageBtnCls = (active = false) =>
  `inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-xl border px-3 text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 ${active
    ? "border-(--brand-navy) bg-(--brand-navy) text-white shadow-xs"
    : "border-slate-200 bg-white text-slate-600 hover:border-(--brand-teal) hover:text-(--brand-navy)"
  }`;

const CareerPagination = ({
  currentPage, totalPages, firstIndex, lastIndex, total, onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  firstIndex: number;
  lastIndex: number;
  total: number;
  onPageChange: (page: number) => void;
}) => {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Roles pagination" className="mt-6 flex flex-wrap items-center justify-between gap-3">
      <p className="text-xs font-medium text-slate-500">
        Showing {firstIndex}–{lastIndex} of {total} roles
      </p>
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          aria-label="Previous page"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className={pageBtnCls()}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
          <button
            key={number}
            type="button"
            aria-label={`Page ${number}`}
            aria-current={number === currentPage ? "page" : undefined}
            onClick={() => onPageChange(number)}
            className={pageBtnCls(number === currentPage)}
          >
            {number}
          </button>
        ))}
        <button
          type="button"
          aria-label="Next page"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className={pageBtnCls()}
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
};

export default CareerPagination;
