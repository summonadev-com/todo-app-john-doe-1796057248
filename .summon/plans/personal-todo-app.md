---
status: implemented
title: Personal todo app with due dates and reminders
---

1. Set up the app shell in `src/routes/__root.tsx` and `src/styles/global.css`: a clean, centered single-column layout with a header ("My Tasks"), calm neutral palette with one accent color, and good focus states. Outcome: consistent look across the app.
2. Define a task type in `src/types/todo.ts` (id, title, completed, optional due date, optional reminder date and time, reminder-fired flag, created time). Outcome: shared typing.
3. Create `src/hooks/useTodos.ts` that keeps tasks in the browser's local storage (load on start, save on change) and exposes add, toggle, edit, delete and clear-completed. Outcome: tasks persist across reloads on the same device.
4. Build `src/components/AddTodoForm.tsx`: text input, optional due date picker, optional reminder picker (date and time, with quick choices like "At due time", "1 hour before", "1 day before" when a due date is set), and an Add button; Enter submits, empty titles rejected. Outcome: quick task entry with reminders.
5. Create `src/hooks/useReminders.ts` and `src/lib/notifications.ts`: check every ~30 seconds (and when the tab regains focus) for tasks whose reminder time has passed and that are not completed; fire a browser notification if permission was granted, otherwise show an in-app toast; mark each reminder as fired so it only triggers once. Missed reminders (app was closed) show up on next open. Outcome: timely reminders while the app is open.
6. Build `src/components/ReminderPrompt.tsx`: a small banner that asks permission for notifications the first time a reminder is set, explaining reminders only work while the app is open in a browser tab. Also build `src/components/Toast.tsx` for in-app reminder alerts with "Done" and "Snooze 10 min" actions. Outcome: clear permissions flow and a fallback.
7. Build `src/components/TodoItem.tsx`: checkbox, title (strikethrough when done), due date badge (red when overdue, highlights "Today"/"Tomorrow"), bell icon showing the reminder time, ability to edit or remove the reminder, inline edit, and delete button with accessible labels. Outcome: clear, scannable rows.
8. Build `src/components/TodoList.tsx` with filter tabs (All / Active / Completed), tasks sorted with the soonest due date first, an items-left counter, "Clear completed" button, and a friendly empty state. Outcome: easy overview.
9. Compose everything in `src/routes/index.tsx` using the hooks and components, mounting the reminder checker and toasts. Outcome: a working home page at `/`.
10. Polish: responsive layout for mobile, keyboard accessibility, and subtle transitions on completing/removing tasks and toasts. Outcome: pleasant to use on any device.

Note: reminders are browser-based, so they only fire while the app is open in a tab. Reminders when the app is closed would need an online account and a server, which is out of scope for this plan.
