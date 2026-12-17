# Task Manager Pro

**Version:** 1.0.0  
**Status:** Version 1 — Initial Release  
**Built with:** Angular 22, TypeScript, HTML, and CSS

Task Manager Pro is a task-management web application built with Angular. It provides a dashboard to add, search, filter, track, and manage everyday tasks.

## Features

- **Dashboard statistics** — View total tasks, completed tasks, pending tasks, overdue tasks, and completion rate.
- **Add tasks** — Create a task with a title, category, priority, due date, status, and optional description.
- **Search** — Search tasks by title, description, status, priority, or category.
- **Filters** — Filter tasks by status, category, and priority.
- **Completed-task visibility** — Choose whether completed tasks appear in the task list.
- **Task completion** — Mark a task as completed or move it back to pending.
- **Delete tasks** — Remove tasks from the list.
- **Productivity indicator** — See a completion percentage and a productivity message.
- **Responsive dark UI** — A dark dashboard interface with task cards and an add-task modal.

## Tech Stack

- Angular 22
- TypeScript
- HTML
- CSS
- Angular Forms (`FormsModule`)
- Angular Common (`CommonModule`)

## Getting Started

### Prerequisites

Install the following:

- Node.js (use a version compatible with the Angular version in this project)
- npm
- Angular CLI (optional; the project can use its local CLI through npm scripts)

### Installation

1. Clone this repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Open the project folder:

   ```bash
   cd taskManagerApp
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm start
   ```

5. Open your browser at:

   ```text
   http://localhost:4200/
   ```

The development server reloads the application when source files change.

## Available Commands

| Command | Description |
| --- | --- |
| `npm start` | Start the Angular development server |
| `npm run build` | Create a production build |
| `npm test` | Run the project's unit tests |
| `npm run watch` | Build in watch mode |

## Current Version: 1.0.0

This is the first version of Task Manager Pro. It establishes the core task-management dashboard and its main interactions.

### Current Limitations

- Tasks are currently stored in the application's in-memory array. They are not saved to a database or browser storage, so refreshing the page resets changes.
- User authentication and multi-user support are not included.
- Backend/API integration is not included.

## Roadmap

Planned improvements for future versions may include:

- Save tasks using browser storage or a backend database.
- Add task editing.
- Improve validation and user feedback.
- Add sorting and more advanced filtering.
- Add charts and a richer productivity overview.
- Improve mobile responsiveness and accessibility.
- Add automated tests for task operations.

## Version History

| Version | Release | Notes |
| --- | --- | --- |
| 1.0.0 | Initial release | First working version with task creation, search, filters, task completion, deletion, statistics, and productivity indicator. |

## Developer

**Chaitanya Sutar**

---

This project is being developed iteratively. Future updates will be added as separate versions so the progress and changes can be tracked through Git commits and GitHub history.
