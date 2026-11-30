import { useCallback, useEffect, useState } from 'react';
import type { Todo } from '@/types/todo';

const KEY = 'my-tasks.todos.v1';

function load(): Todo[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Todo[]) : [];
  } catch {
    return [];
  }
}

export type NewTodo = { title: string; dueDate?: string; remindAt?: string };

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(todos));
  }, [todos]);

  const add = useCallback((input: NewTodo) => {
    const todo: Todo = {
      id: crypto.randomUUID(),
      title: input.title.trim(),
      completed: false,
      dueDate: input.dueDate || undefined,
      remindAt: input.remindAt || undefined,
      reminded: false,
      createdAt: Date.now(),
    };
    setTodos((t) => [todo, ...t]);
  }, []);

  const update = useCallback((id: string, patch: Partial<Todo>) => {
    setTodos((t) => t.map((x) => (x.id === id ? { ...x, ...patch } : x)));
  }, []);

  const toggle = useCallback((id: string) => {
    setTodos((t) => t.map((x) => (x.id === id ? { ...x, completed: !x.completed } : x)));
  }, []);

  const remove = useCallback((id: string) => {
    setTodos((t) => t.filter((x) => x.id !== id));
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos((t) => t.filter((x) => !x.completed));
  }, []);

  return { todos, add, update, toggle, remove, clearCompleted };
}
