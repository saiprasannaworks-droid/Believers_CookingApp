// Icons
import { X } from "lucide-react";

// Active filter summary
function ActiveFilters({
  searchText,
  selectedCategory,
  selectedArea,
  selectedIngredient,
  onClearSearch,
  onClearCategory,
  onClearArea,
  onClearIngredient,
  onClearAll,
}) {
  const hasActiveFilters =
    searchText || selectedCategory || selectedArea || selectedIngredient;

  if (!hasActiveFilters) {
    return null;
  }

  return (
    <div className="mt-6 rounded-3xl border border-stone-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-stone-500">
            Active Filters
          </h3>
          <p className="mt-1 text-sm text-stone-600">
            Remove a single filter or clear everything at once.
          </p>
        </div>

        <button
          type="button"
          onClick={onClearAll}
          className="inline-flex items-center justify-center rounded-2xl border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-stone-400 hover:bg-stone-50"
        >
          Clear All
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        {searchText ? (
          <button
            type="button"
            onClick={onClearSearch}
            className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-sm font-medium text-orange-700 transition hover:bg-orange-100"
          >
            Search: {searchText}
            <X className="h-4 w-4" />
          </button>
        ) : null}

        {selectedCategory ? (
          <button
            type="button"
            onClick={onClearCategory}
            className="inline-flex items-center gap-2 rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-200"
          >
            Category: {selectedCategory}
            <X className="h-4 w-4" />
          </button>
        ) : null}

        {selectedArea ? (
          <button
            type="button"
            onClick={onClearArea}
            className="inline-flex items-center gap-2 rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-200"
          >
            Area: {selectedArea}
            <X className="h-4 w-4" />
          </button>
        ) : null}

        {selectedIngredient ? (
          <button
            type="button"
            onClick={onClearIngredient}
            className="inline-flex items-center gap-2 rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-200"
          >
            Ingredient: {selectedIngredient}
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default ActiveFilters;