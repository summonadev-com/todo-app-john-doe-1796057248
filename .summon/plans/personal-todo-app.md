---
status: pending
title: Personal todo app with due dates
---

1. Set up the app shell in `src/routes/__root.tsx` and `src/styles/global.css`: a clean, centered single-column layout with a header ("My Tasks"), calm neutral palette with one accent color, and good focus states. Outcome: consistent look across the app.
2. Define a task type in `src/types/todo.ts` (id, title, completed, due date optional, created time). Outcome: shared typing.
3. Create `src/hooks/useTodos.ts` that keeps tasks in the browser's local storage (load on start, save on change) and exposes add, toggle, edit, delete and clear-completed. Outcome: tasks persist across reloads on the same device.
4. Build `src/components/AddTodoForm.tsx`: text input plus optional due date picker and an Add button; Enter submits, empty titles rejected. Outcome: quick task entry.
5. Build `src/components/TodoItem.tsx`: checkbox, title (strikethrough when done), due date badge that turns red when overdue and highlights "Today"/"Tomorrow", inline edit, and delete button with accessible labels. Outcome: clear, scannable rows.
6. Build `src/components/TodoList.tsx` with filter tabs (All / Active / Completed), tasks sorted with the soonest due date first, an items-left counter, "Clear completed" button, and a friendly empty state. Outcome: easy overview.
7. Compose everything in `src/routes/index.tsx` using the hook and components. Outcome: a working home page at `/`.
8. Polish: responsive layout for mobile, keyboard accessibility, and subtle transitions on completing/removing tasks. Outcome: pleasant to use on any device.
