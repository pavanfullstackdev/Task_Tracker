# Task Tracker

A modern, responsive task management application built with **React 19**, **Ant Design 5**, **Tailwind CSS**, and **Zustand** for state management. Supports **drag-and-drop**, **task CRUD operations**, **task filtering by date**, and **task status tracking**.

---
# Live demo
https://daily-tasks-trackers.netlify.app/
---
## Features

- **Add, Edit & Delete Tasks**  
  Easily manage tasks with modal forms. Supports updating individual tasks and deleting single or all tasks.

- **Drag & Drop**  
  Rearrange tasks across priority columns (`highest`, `medium`, `lowest`, `completed`) with `@hello-pangea/dnd`.

- **Task Status**  
  Track status: `pending`, `inprogress`, `completed`.

- **Filter by Date**  
  Filter tasks by creation date using the DatePicker component.

- **Persistent Storage**  
  Tasks are saved in **localStorage** via `zustand`'s `persist` middleware.

- **Dynamic UI**  
  Modern, clean UI using **Tailwind CSS** and **Ant Design**. Each priority column has a dynamic gradient badge.

- **Responsive Layout**  
  Works on desktop and mobile screens.

---

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd task-tracker
```

2. Install dependencies:

```bash
npm install
```

> Note: React version is `19.1.1`. Drag & drop uses `@hello-pangea/dnd` (compatible with React 18+).

3. Start the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Usage

1. Click **Add Task** to create a new task.
2. Drag and drop tasks between columns to change priority.
3. Edit tasks or change status via dropdown.
4. Delete individual tasks or all tasks using confirmation modals.
5. Filter tasks by date using the DatePicker.
6. Footer shows count of tasks by status and total.

---

## Dependencies

- React `^19.1.1`
- React DOM `^19.1.1`
- Ant Design `^5.27.4`
- Tailwind CSS `^4.1.13`
- @hello-pangea/dnd `^18.0.1`
- Zustand `^5.0.8`
- Animate.css `^4.1.1`
- uuid `^13.0.0`
- lucide-react `^0.544.0`

---

## Folder Structure

```
task-tracker/
├─ public/
├─ src/
│  ├─ store/
│  │  └─ usePlanner.js
│  ├─ App.jsx
│  └─ main.jsx
├─ package.json
└─ tailwind.config.js
```

---

## Scripts

| Command       | Description                       |
|---------------|-----------------------------------|
| `npm run dev` | Start development server          |
| `npm run build` | Build production bundle         |
| `npm run preview` | Preview production build       |
| `npm run lint` | Run ESLint for code quality      |

---

## Notes

- Tasks are stored locally, no backend required.
- Drag & drop is fully compatible with React 19 using `@hello-pangea/dnd`.
- Uses UUIDs to uniquely identify tasks.

---

## License
© Pavan Birari
