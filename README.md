# My Tasker! — To-Do List Application

A responsive to-do list web application built with Vue 3, featuring task management with CRUD operations, tab-based navigation, and a persistent Company News section.

## Tech Stack

- **Framework:** Vue 3 (Composition API with `<script setup>`)
- **State Management:** Pinia
- **UI Library:** Bootstrap 5.2
- **Build Tool:** Vite

## Features

### Core
- **Add Tasks** — Create new tasks via a modal form with title, description, and status
- **Mark as Completed** — Progress tasks through Todo → In Progress → Completed
- **Delete Tasks** — Remove tasks from any status
- **Timestamps** — Display creation date formatted in GMT+8 (Asia/Singapore)

### Layout
- Tab-based navigation to filter tasks by status (Todo, In Progress, Completed)
- Badge counts on each tab update reactively
- Company News section visible on all views
- Responsive design:
  - **Desktop** (≥992px): 3-column task grid
  - **Tablet** (768–991px): 2-column task grid
  - **Mobile** (<768px): 1-column task grid with collapsible navbar

### Bonus
- **REST API Integration** — Fetches initial task and news data from JSONPlaceholder on first load
- **State Persistence** — Retains all task data after page reload using localStorage
- **Accessibility** — ARIA roles/labels, keyboard-navigable modal, skip-to-content link

## Project Setup

```sh
npm install
```

### Development

```sh
npm run dev
```

### Production Build

```sh
npm run build
```

## Architecture

```
src/
├── components/
│   ├── AppNavbar.vue      — Navigation bar with tabs and badge counts
│   ├── TaskGrid.vue       — Responsive grid of task cards filtered by active tab
│   ├── TaskCard.vue       — Individual task card with image, details, and actions
│   ├── AddTaskModal.vue   — Modal form for creating new tasks
│   └── CompanyNews.vue    — News section with image + text layout
├── stores/
│   └── taskStore.js       — Pinia store (single source of truth)
├── data/
│   ├── tasks.json         — Seed task data (fallback if API fails)
│   └── news.json          — Seed news data
├── utils/
│   └── dateUtils.js       — GMT+8 date formatting
├── App.vue                — Root component
└── main.js                — Bootstrap + Pinia registration
```

### Data Flow

1. **First load:** Fetch from JSONPlaceholder API → save to localStorage
2. **Subsequent loads:** Load from localStorage (API call is skipped)
3. **API failure:** Fall back to local JSON seed files
4. All mutations go through Pinia store actions, which trigger a watcher that persists state to localStorage
