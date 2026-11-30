import { useState } from 'react';
import type { Todo } from '@/types/todo';
import { dueInfo, formatReminder, toLocalInput } from '@/lib/dates';

type Props = {
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
  onUpdate: (patch: Partial<Todo>) => void;
};

const tones = {
  overdue: 'bg-red-100 text-red-700',
  today: 'bg-amber-100 text-amber-800',
  soon: 'bg-indigo-100 text-indigo-700',
  later: 'bg-slate-100 text-slate-600',
};

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600';

export function TodoItem({ todo, onToggle, onDelete, onUpdate }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);
  const [editingReminder, setEditingReminder] = useState(false);

  const due = todo.dueDate ? dueInfo(todo.dueDate) : null;
  const tone = due && !todo.completed ? tones[due.tone] : tones.later;

  function save() {
    const t = draft.trim();
    if (t) onUpdate({ title: t });
    else setDraft(todo.title);
    setEditing(false);
  }

  return (
    <li className="animate-[toast-in_.2s_ease-out] rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={onToggle}
          aria-label={`Mark "${todo.title}" as ${todo.completed ? 'not done' : 'done'}`}
          className="mt-1 size-5 shrink-0 accent-indigo-600"
        />
        <div className="min-w-0 flex-1">
          {editing ? (
            <input
              autoFocus
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={save}
              onKeyDown={(e) => {
                if (e.key === 'Enter') save();
                if (e.key === 'Escape') {
                  setDraft(todo.title);
                  setEditing(false);
                }
              }}
              aria-label="Edit task title"
              className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm focus-visible:outline-2 focus-visible:outline-indigo-600"
            />
          ) : (
            <p className={`break-words transition-colors ${todo.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
              {todo.title}
            </p>
          )}
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
            {due && <span className={`rounded-full px-2 py-0.5 font-medium ${tone}`}>{due.label}</span>}
            {todo.remindAt && (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-slate-600">
                <span aria-hidden>🔔</span>
                <span className="sr-only">Reminder at</span>
                {formatReminder(todo.remindAt)}
                {todo.reminded ? ' · sent' : ''}
                <button
                  onClick={() => onUpdate({ remindAt: undefined, reminded: false })}
                  aria-label="Remove reminder"
                  className={`ml-1 rounded text-slate-400 hover:text-red-600 ${focus}`}
                >
                  ✕
                </button>
              </span>
            )}
            {!todo.completed && (
              <button
                onClick={() => setEditingReminder((v) => !v)}
                className={`rounded text-indigo-600 hover:underline ${focus}`}
              >
                {todo.remindAt ? 'Change reminder' : 'Add reminder'}
              </button>
            )}
          </div>
          {editingReminder && (
            <div className="mt-2">
              <label className="sr-only" htmlFor={`rem-${todo.id}`}>
                Reminder date and time
              </label>
              <input
                id={`rem-${todo.id}`}
                type="datetime-local"
                defaultValue={todo.remindAt ? toLocalInput(todo.remindAt) : ''}
                onChange={(e) => {
                  if (!e.target.value) return;
                  onUpdate({ remindAt: new Date(e.target.value).toISOString(), reminded: false });
                }}
                className="rounded-lg border border-slate-300 px-2 py-1 text-sm focus-visible:outline-2 focus-visible:outline-indigo-600"
              />
            </div>
          )}
        </div>
        <div className="flex shrink-0 gap-1">
          <button
            onClick={() => {
              setDraft(todo.title);
              setEditing(true);
            }}
            aria-label={`Edit "${todo.title}"`}
            className={`rounded-md p-1.5 text-slate-500 hover:bg-slate-100 ${focus}`}
          >
            ✎
          </button>
          <button
            onClick={onDelete}
            aria-label={`Delete "${todo.title}"`}
            className={`rounded-md p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600 ${focus}`}
          >
            🗑
          </button>
        </div>
      </div>
    </li>
  );
}
