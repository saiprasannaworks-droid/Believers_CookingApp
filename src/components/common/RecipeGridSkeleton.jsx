// Card skeleton used while recipe lists are loading
function RecipeGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-5">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm"
        >
          <div className="aspect-[4/3] animate-pulse bg-stone-200" />

          <div className="p-5">
            <div className="flex gap-2">
              <div className="h-6 w-24 animate-pulse rounded-full bg-stone-200" />
              <div className="h-6 w-20 animate-pulse rounded-full bg-stone-200" />
            </div>

            <div className="mt-4 h-5 w-3/4 animate-pulse rounded bg-stone-200" />
            <div className="mt-3 h-4 w-1/2 animate-pulse rounded bg-stone-200" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default RecipeGridSkeleton;