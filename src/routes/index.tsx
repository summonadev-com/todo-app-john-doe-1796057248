import { useCallback, useState } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { useTodos } from '@/hooks/useTodos';
import { useReminders } from '@/hooks/useReminders';
import { showNotification } from '@/lib/notifications';
import { AddTodoForm } from '@/components/AddTodoForm';
import { TodoList } from '@/components/TodoList';
import { ReminderPrompt } from '@/components/ReminderPrompt';
import { Toasts } from '@/components/Toast';
import type { ToastData } from '@/components/Toast';
import type { Todo } from '@/types/todo';

export const Route = createFileRoute('/')({ component: HomePage });

function HomePage() {
  const { todos, add, update, toggle, remove, clearCompleted } = useTodos();
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const [promptVisible, setPromptVisible] = useState(false);

  const onDue = useCallback(
    (todo: Todo) => {
      update(todo.id, { reminded: true });
      showNotification('Reminder', todo.title);
      setToasts((t) => [...t, { id: crypto.randomUUID(), todoId: todo.id, title: todo.title }]);
    },
    [update],
  );
  useReminders(todos, onDue);

  const closeToast = (t: ToastData) => setToasts((all) => all.filter((x) => x.id !== t.id));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-xl px-4 py-10 sm:py-16">
        <header className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">My Tasks</h1>
          <p className="mt-1 text-sm text-slate-500">Stay on top of what matters, with due dates and reminders.</p>
        </header>
        <ReminderPrompt visible={promptVisible} />
        <AddTodoForm onAdd={add} onReminderSet={() => setPromptVisible(true)} />
        <TodoList
          todos={todos}
          onToggle={toggle}
          onDelete={remove}
          onUpdate={update}
          onClearCompleted={clearCompleted}
        />
      </main>
      <Toasts
        toasts={toasts}
        onDismiss={closeToast}
        onDone={(t) => {
          update(t.todoId, { completed: true });
          closeToast(t);
        }}
        onSnooze={(t) => {
          update(t.todoId, {
            remindAt: new Date(Date.now() + 10 * 60000).toISOString(),
            reminded: false,
          });
          closeToast(t);
        }}
      />
    </div>
  );
}
