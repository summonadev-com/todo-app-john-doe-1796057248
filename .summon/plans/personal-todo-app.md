---
status: pending
title: Personal todo app with due dates and reminders
---

1. Set up the app shell in `src/routes/__root.tsx` and `src/styles/global.css`: a clean, centered single-column layout with a header ("My Tasks"), calm neutral palette with one accent color, and good focus states. Outcome: consistent look across the app.
2. Define a task type in `src/types/todo.ts` (id, title, completed, optional due date, optional reminder date and time, reminder-fired flag, created time). Outcome: shared typing.
3. Create `src/hooks/useTodos.ts` that keeps tasks in the browser's local storage (load on start, save on change) and exposes add, toggle, edit, delete, set/clear reminder and clear-completed. Outcome: tasks persist across reloads on the same device.
4. Create `src/hooks/useReminders.ts` that checks every few seconds (and when the tab regains focus) for incomplete tasks whose reminder time has passed and hasn't fired yet. It shows an in-app notification banner/toast and, if the user allows it, a browser notification, then marks the reminder as fired. Reminders missed while the app was closed show up on next open. Outcome: reminders alert the user while the app is open.
5. Build `src/components/AddTodoForm.tsx`: text input plus optional due date picker, an optional reminder date-and-time picker, and an Add button; Enter submits, empty titles rejected, and a reminder in the past is rejected. Outcome: quick task entry.
6. Build `src/components/TodoItem.tsx`: checkbox, title (strikethrough when done), due date badge (red when overdue, highlights "Today"/"Tomorrow"), a bell badge showing the reminder time, inline edit including reminder, and delete button with accessible labels. Outcome: clear, scannable rows.
7. Build `src/components/ReminderToast.tsx` and `src/components/NotificationPrompt.tsx`: a toast stack for fired reminders with Dismiss and Mark done actions, and a small prompt asking permission for browser notifications the first time a reminder is set. Outcome: users see and act on reminders.
8. Build `src/components/TodoList.tsx` with filter tabs (All / Active / Completed), tasks sorted with the soonest due date first, an items-left counter, "Clear completed" button, and a friendly empty state. Outcome: easy overview.
9. Compose everything in `src/routes/index.tsx` using the hooks and components. Outcome: a working home page at `/`.
10. Polish: responsive layout for mobile, keyboard accessibility, and subtle transitions on completing/removing tasks and on toasts appearing. Outcome: pleasant to use on any device.

Note: reminders work while the app is open in a browser tab. Alerts when the app is fully closed would need a server and are out of scope.
