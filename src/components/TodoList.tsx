import { useMemo, useState } from 'react';
import type { Filter, Todo } from '@/types/todo';
import { TodoItem } from '@/components/TodoItem';

type Props = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, patch: Partial<Todo>) => void;
  onClearCompleted: () => void;
};

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
];

const emptyText: Record<Filter, string> = {
  all: 'No tasks yet. Add your first one above.',
  active: 'Nothing left to do. Nice work!',
  completed: 'No completed tasks yet.',
};

export function TodoList({ todos, onToggle, onDelete, onUpdate, onClearCompleted }: Props) {
  const [filter, setFilter] = useState<Filter>('all');

  const visible = useMemo(() => {
    const list = todos.filter((t) =>
      filter === 'all' ? true : filter === 'active' ? !t.completed : t.completed,
    );
    return [...list].sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate);
      if (a.dueDate) return -1;
      if (b.dueDate) return 1;
      return b.createdAt - a.createdAt;
    });
  }, [todos, filter]);

  const left = todos.filter((t) => !t.completed).length;
  const hasCompleted = todos.some((t) => t.completed);

  return (
    <section className="mt-6" aria-label="Tasks">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex gap-1 rounded-lg bg-slate-200/70 p-1" role="tablist" aria-label="Filter tasks">
          {filters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-md px-3 py-1 text-sm font-medium focus-visible:outline-2 focus-visible:outline-indigo-600 ${
                filter === f.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="text-sm text-slate-500">
          {left} {left === 1 ? 'task' : 'tasks'} left
        </p>
      </div>

      {visible.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 py-10 text-center text-sm text-slate-500">
          {emptyText[filter]}
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {visible.map((t) => (
            <TodoItem
              key={t.id}
              todo={t}
              onToggle={() => onToggle(t.id)}
              onDelete={() => onDelete(t.id)}
              onUpdate={(patch) => onUpdate(t.id, patch)}
            />
          ))}
        </ul>
      )}

      {hasCompleted && (
        <button
          onClick={onClearCompleted}
          className="mt-4 text-sm text-slate-500 underline-offset-4 hover:text-red-600 hover:underline focus-visible:outline-2 focus-visible:outline-indigo-600"
        >
          Clear completed
        </button>
      )}
    </section>
  );
}
