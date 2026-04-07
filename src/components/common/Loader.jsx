// Generic loading state
function Loader({ message = "Loading..." }) {
  return (
    <div className="flex min-h-[260px] flex-col items-center justify-center rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-stone-200 border-t-orange-600" />
      <p className="mt-4 text-sm font-medium text-stone-600">{message}</p>
    </div>
  );
}

export default Loader;