// Icons
import { ChevronLeft, ChevronRight } from "lucide-react";

// Pagination control
function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = [];

  // Keeps the page range compact while still showing context
  const getVisiblePages = () => {
    const visible = new Set([1, totalPages, currentPage]);

    if (currentPage - 1 > 1) visible.add(currentPage - 1);
    if (currentPage + 1 < totalPages) visible.add(currentPage + 1);
    if (currentPage - 2 > 1) visible.add(currentPage - 2);
    if (currentPage + 2 < totalPages) visible.add(currentPage + 2);

    return [...visible].sort((a, b) => a - b);
  };

  const visiblePages = getVisiblePages();

  visiblePages.forEach((page, index) => {
    pages.push(page);

    const nextPage = visiblePages[index + 1];
    if (nextPage && nextPage - page > 1) {
      pages.push("ellipsis-" + page);
    }
  });

  return (
    <div className="mt-10 flex flex-col items-center gap-4">
      <div className="rounded-3xl border border-stone-200 bg-white px-4 py-3 shadow-sm">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-center gap-2 rounded-2xl border border-stone-200 px-4 text-sm font-medium text-stone-700 transition hover:border-stone-300 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ChevronLeft className="h-4 w-4" />
            Prev
          </button>

          {pages.map((item) =>
            typeof item === "number" ? (
              <button
                key={item}
                type="button"
                onClick={() => onPageChange(item)}
                aria-current={currentPage === item ? "page" : undefined}
                className={[
                  "inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-center rounded-2xl px-4 text-sm font-semibold transition",
                  currentPage === item
                    ? "bg-orange-600 text-white shadow-sm"
                    : "border border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50",
                ].join(" ")}
              >
                {item}
              </button>
            ) : (
              <span
                key={item}
                className="inline-flex h-11 min-w-[44px] items-center justify-center text-sm font-medium text-stone-400"
              >
                ...
              </span>
            )
          )}

          <button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-center gap-2 rounded-2xl border border-stone-200 px-4 text-sm font-medium text-stone-700 transition hover:border-stone-300 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <p className="text-sm text-stone-500">
        Page <span className="font-semibold text-stone-700">{currentPage}</span> of{" "}
        <span className="font-semibold text-stone-700">{totalPages}</span>
      </p>
    </div>
  );
}

export default Pagination;