// Icons
import { AlertTriangle } from "lucide-react";

// Error state block
function ErrorState({
  title = "Something went wrong",
  description = "Please try again.",
  onRetry,
}) {
  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center rounded-3xl border border-red-200 bg-white p-8 text-center shadow-sm">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
        <AlertTriangle className="h-8 w-8 text-red-600" />
      </div>

      <h3 className="mt-5 text-2xl font-bold tracking-tight text-stone-900">
        {title}
      </h3>

      <p className="mt-3 max-w-md text-sm leading-6 text-stone-600">
        {description}
      </p>

      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex rounded-2xl bg-stone-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-stone-800"
        >
          Try Again
        </button>
      ) : null}
    </div>
  );
}

export default ErrorState;