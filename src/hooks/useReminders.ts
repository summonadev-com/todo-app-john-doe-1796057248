import { useEffect, useRef } from 'react';
import type { Todo } from '@/types/todo';

/** Checks for due reminders on an interval and when the tab regains focus. */
export function useReminders(todos: Todo[], onDue: (todo: Todo) => void) {
  const todosRef = useRef(todos);
  const onDueRef = useRef(onDue);
  todosRef.current = todos;
  onDueRef.current = onDue;

  useEffect(() => {
    function check() {
      const now = Date.now();
      for (const t of todosRef.current) {
        if (!t.completed && !t.reminded && t.remindAt && new Date(t.remindAt).getTime() <= now) {
          onDueRef.current(t);
        }
      }
    }
    check();
    const id = window.setInterval(check, 15000);
    const onVisible = () => document.visibilityState === 'visible' && check();
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', check);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', check);
    };
  }, []);
}
