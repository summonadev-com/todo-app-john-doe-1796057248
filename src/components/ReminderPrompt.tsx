import { useState } from 'react';
import { permissionState, requestPermission } from '@/lib/notifications';

export function ReminderPrompt({ visible }: { visible: boolean }) {
  const [perm, setPerm] = useState(permissionState());
  const [hidden, setHidden] = useState(false);

  if (!visible || hidden || perm !== 'default') return null;

  return (
    <div className="mb-4 flex flex-col gap-3 rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm text-indigo-900 sm:flex-row sm:items-center sm:justify-between">
      <p>
        Allow notifications so reminders can pop up. They only work while this app is open in a browser tab.
      </p>
      <div className="flex shrink-0 gap-2">
        <button
          onClick={async () => setPerm(await requestPermission())}
          className="rounded-lg bg-indigo-600 px-3 py-1.5 font-medium text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Allow
        </button>
        <button
          onClick={() => setHidden(true)}
          className="rounded-lg px-3 py-1.5 text-indigo-700 hover:bg-indigo-100 focus-visible:outline-2 focus-visible:outline-indigo-600"
        >
          Not now
        </button>
      </div>
    </div>
  );
}
