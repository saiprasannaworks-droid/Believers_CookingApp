// Icons
import { Filter, RotateCcw } from "lucide-react";

// Filter controls
function FilterPanel({
  categoryValue,
  areaValue,
  ingredientValue,
  categoryOptions = [],
  areaOptions = [],
  ingredientOptions = [],
  onCategoryChange,
  onAreaChange,
  onIngredientChange,
  onResetFilters,
}) {
  return (
    <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-orange-600">
            <Filter className="h-4 w-4" />
            Filters
          </div>

          <h3 className="mt-2 text-2xl font-bold tracking-tight text-stone-900">
            Refine the recipe list
          </h3>

          <p className="mt-1 text-sm text-stone-600">
            Combine category, region, and ingredient to narrow down results.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetFilters}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm font-medium text-stone-700 transition hover:border-stone-400 hover:bg-stone-50"
        >
          <RotateCcw className="h-4 w-4" />
          Reset Filters
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <div>
          <label
            htmlFor="category-filter"
            className="mb-2 block text-sm font-semibold text-stone-700"
          >
            Category
          </label>

          <select
            id="category-filter"
            value={categoryValue}
            onChange={onCategoryChange}
            className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 shadow-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
          >
            <option value="">All Categories</option>
            {categoryOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="area-filter"
            className="mb-2 block text-sm font-semibold text-stone-700"
          >
            Region / Area
          </label>

          <select
            id="area-filter"
            value={areaValue}
            onChange={onAreaChange}
            className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 shadow-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
          >
            <option value="">All Areas</option>
            {areaOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="ingredient-filter"
            className="mb-2 block text-sm font-semibold text-stone-700"
          >
            Ingredient
          </label>

          <select
            id="ingredient-filter"
            value={ingredientValue}
            onChange={onIngredientChange}
            className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 shadow-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
          >
            <option value="">All Ingredients</option>
            {ingredientOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default FilterPanel;