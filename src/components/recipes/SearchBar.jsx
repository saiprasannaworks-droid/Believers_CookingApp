// Icons
import { Search, X } from "lucide-react";

// Search input
function SearchBar({
  value,
  onChange,
  onClear,
  placeholder = "Search recipes by name, category, area, or ingredient...",
}) {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute left-4 top-1/2 z-[1] -translate-y-1/2 text-stone-400">
        <Search className="h-5 w-5" />
      </div>

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-3xl border border-stone-200 bg-white px-12 py-4 text-sm text-stone-800 shadow-sm outline-none transition placeholder:text-stone-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
      />

      {value ? (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-stone-500 transition hover:bg-stone-100 hover:text-stone-700"
        >
          <X className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
}

export default SearchBar;