// React
import { useEffect, useState } from "react";

// Icons
import { CheckCircle2, Heart, Trash2 } from "lucide-react";

// Floating toast feedback for favorite actions
function FavoriteToast() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let hideTimer;

    const handleFeedback = (event) => {
      const { type, recipe, timestamp } = event.detail || {};

      setToast({
        id: timestamp || Date.now(),
        type,
        recipe,
      });

      hideTimer = window.setTimeout(() => {
        setToast(null);
      }, 2400);
    };

    window.addEventListener("favorite-feedback", handleFeedback);

    return () => {
      window.removeEventListener("favorite-feedback", handleFeedback);
      if (hideTimer) {
        window.clearTimeout(hideTimer);
      }
    };
  }, []);

  if (!toast?.recipe) {
    return null;
  }

  const isAdded = toast.type === "added";

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[100] flex justify-center px-4">
      <div
        key={toast.id}
        className={[
          "favorite-toast pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-2xl border px-4 py-3 shadow-2xl backdrop-blur-xl",
          isAdded
            ? "border-emerald-200 bg-white/95 text-stone-900"
            : "border-red-200 bg-white/95 text-stone-900",
        ].join(" ")}
      >
        <div
          className={[
            "inline-flex h-11 w-11 items-center justify-center rounded-full",
            isAdded ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600",
          ].join(" ")}
        >
          {isAdded ? (
            <CheckCircle2 className="h-5 w-5" />
          ) : (
            <Trash2 className="h-5 w-5" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-stone-900">
            {isAdded ? "Added to favorites" : "Removed from favorites"}
          </p>

          <p className="truncate text-sm text-stone-600">
            {toast.recipe.name}
          </p>
        </div>

        <div
          className={[
            "inline-flex h-10 w-10 items-center justify-center rounded-full",
            isAdded ? "bg-red-50 text-red-500" : "bg-stone-100 text-stone-500",
          ].join(" ")}
        >
          <Heart className={`h-4 w-4 ${isAdded ? "fill-current" : ""}`} />
        </div>
      </div>
    </div>
  );
}

export default FavoriteToast;