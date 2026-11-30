export type Todo = {
  id: string;
  title: string;
  completed: boolean;
  /** Date only, YYYY-MM-DD */
  dueDate?: string;
  /** ISO timestamp of when to remind */
  remindAt?: string;
  reminded: boolean;
  createdAt: number;
};

export type Filter = 'all' | 'active' | 'completed';
