export type ToastData = { id: string; todoId: string; title: string };

type Props = {
  toasts: ToastData[];
  onDone: (toast: ToastData) => void;
  onSnooze: (toast: ToastData) => void;
  onDismiss: (toast: ToastData) => void;
};

export function Toasts({ toasts, onDone, onSnooze, onDismiss }: Props) {
  if (toasts.length === 0) return null;
  return (
    <div
      className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-md flex-col gap-2"
      role="region"
      aria-live="assertive"
      aria-label="Reminders"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="animate-[toast-in_.25s_ease-out] rounded-xl border border-indigo-200 bg-white p-4 shadow-lg"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">Reminder</p>
          <p className="mt-1 font-medium text-slate-900">{t.title}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              onClick={() => onDone(t)}
              className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Done
            </button>
            <button
              onClick={() => onSnooze(t)}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Snooze 10 min
            </button>
            <button
              onClick={() => onDismiss(t)}
              className="rounded-lg px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Dismiss
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
