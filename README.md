# TaskFlow – Task Management Dashboard

A responsive task management dashboard built with React, JavaScript, Material UI and Vite.

## Features
- Dashboard statistics (total, to do, in progress, completed)
- Create, edit and delete tasks
- Search tasks by title or description
- Filter tasks by status
- Filter task list through sidebar navigation
- Priority and status chips
- LocalStorage persistence
- Responsive layout for mobile, tablet and desktop
- Empty state when no tasks match the filters

## Tech Stack
- React 18
- JavaScript (ES6+)
- Material UI (MUI)
- React Hooks: useState, useEffect, useMemo
- LocalStorage
- Vite

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Project structure
```text
src/
  components/
    AddTaskDialog.jsx
    EditTaskDialog.jsx
    Header.jsx
    Sidebar.jsx
    StatCard.jsx
    TaskFilters.jsx
    TaskList.jsx
  data/
    initialTasks.js
  App.jsx
  main.jsx
```

All task data is stored in the browser's LocalStorage. This demo does not require a backend.
