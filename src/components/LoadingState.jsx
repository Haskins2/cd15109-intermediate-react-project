// Shared loading indicator: a small spinner plus a message.
export default function LoadingState({ message = "Loading…" }) {
  return (
    <div
      role="status"
      className="max-w-5xl mx-auto p-6 flex items-center gap-3 text-slate-600"
    >
      <span
        aria-hidden="true"
        className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600"
      />
      {message}
    </div>
  );
}
