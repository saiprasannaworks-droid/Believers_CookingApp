// Icons
import { SearchX } from "lucide-react";

// Empty state block
function EmptyState({
  title = "No recipes found",
  description = "Try a different search or filter.",
}) {
  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 bg-white p-8 text-center shadow-sm">
      <div className="empty-state-icon flex h-16 w-16 items-center justify-center rounded-full bg-orange-50">
        <SearchX className="h-8 w-8 text-orange-600" />
      </div>

      <h3 className="mt-5 text-2xl font-bold tracking-tight text-stone-900">
        {title}
      </h3>

      <p className="mt-3 max-w-md text-sm leading-6 text-stone-600">
        {description}
      </p>
    </div>
  );
}

export default EmptyState;