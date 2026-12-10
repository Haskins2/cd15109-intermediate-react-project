// Shared error message, with an optional "Try again" button (e.g. a
// React Query refetch).
export default function ErrorState({ message, onRetry }) {
  return (
    <div role="alert" className="max-w-5xl mx-auto p-6">
      <p className="text-red-700">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 rounded border border-slate-300 bg-white px-4 py-2 font-medium text-slate-800 hover:bg-slate-100"
        >
          Try again
        </button>
      )}
    </div>
  );
}
