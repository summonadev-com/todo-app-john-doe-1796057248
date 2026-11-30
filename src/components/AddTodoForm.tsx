import { useState } from 'react';
import type { FormEvent } from 'react';
import type { NewTodo } from '@/hooks/useTodos';
import { parseDateKey } from '@/lib/dates';

type ReminderChoice = 'none' | 'due-morning' | 'day-before' | 'custom';

const field =
  'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-indigo-600';

function computeReminder(choice: ReminderChoice, due: string, custom: string): string | undefined {
  if (choice === 'custom') return custom ? new Date(custom).toISOString() : undefined;
  if (!due) return undefined;
  const d = parseDateKey(due);
  d.setHours(9, 0, 0, 0);
  if (choice === 'day-before') d.setDate(d.getDate() - 1);
  if (choice === 'none') return undefined;
  return d.toISOString();
}

export function AddTodoForm({ onAdd, onReminderSet }: { onAdd: (t: NewTodo) => void; onReminderSet: () => void }) {
  const [title, setTitle] = useState('');
  const [due, setDue] = useState('');
  const [choice, setChoice] = useState<ReminderChoice>('none');
  const [custom, setCustom] = useState('');
  const [error, setError] = useState('');

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a task.');
      return;
    }
    const remindAt = computeReminder(choice, due, custom);
    if (choice !== 'none' && choice !== 'custom' && !due) {
      setError('Pick a due date to use that reminder.');
      return;
    }
    if (choice === 'custom' && !custom) {
      setError('Pick a reminder date and time.');
      return;
    }
    onAdd({ title, dueDate: due || undefined, remindAt });
    if (remindAt) onReminderSet();
    setTitle('');
    setDue('');
    setChoice('none');
    setCustom('');
    setError('');
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" noValidate>
      <div className="flex gap-2">
        <label className="sr-only" htmlFor="new-title">
          New task
        </label>
        <input
          id="new-title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setError('');
          }}
          placeholder="What needs doing?"
          className={`${field} flex-1`}
        />
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Add
        </button>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
          Due date
          <input type="date" value={due} onChange={(e) => setDue(e.target.value)} className={field} />
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
          Reminder
          <select value={choice} onChange={(e) => setChoice(e.target.value as ReminderChoice)} className={field}>
            <option value="none">No reminder</option>
            <option value="due-morning">9 AM on the due date</option>
            <option value="day-before">9 AM the day before</option>
            <option value="custom">Custom date &amp; time…</option>
          </select>
        </label>
        {choice === 'custom' && (
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-600 sm:col-span-2">
            Remind me at
            <input
              type="datetime-local"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              className={field}
            />
          </label>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}
