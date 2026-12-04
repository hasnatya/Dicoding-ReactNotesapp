# Dicoding React Notes App

**Hasna Tya Muthya — 24051204180**

A collection of React-based note-taking applications developed as part of the Dicoding learning program. This repository contains two projects that explore React fundamentals, Single Page Application (SPA) development, API integration, Context API, and custom Hooks.

## 1. Situation

Note-taking applications provide a practical way to organize personal thoughts, ideas, and reminders. Through these projects, I explored how React can be used to build interactive applications, manage application state, handle navigation, and integrate external APIs.

This repository contains two separate implementations:

- **Personal Notes App** — A React SPA for managing personal notes with local in-memory data.
- **Noto** — A React SPA that integrates with the Dicoding Notes API and applies Context API and custom Hooks for application state management.

## 2. Task & Action

### Personal Notes App

Developed a personal note-taking application with the following features:

- Display active notes and archived notes.
- Create, view, edit, and delete notes.
- Archive and restore notes.
- Search notes by title using URL query parameters.
- Navigate between pages using React Router DOM.
- Display note content in HTML format.
- Implement a responsive interface and a 404 page.

**Technologies:** React, React DOM, React Router DOM, HTML React Parser, JavaScript, CSS, and Vite.

### Noto — SPA, API, Context, and Hooks

Developed a note-taking application integrated with the Dicoding Notes API.

Key implementations include:

- User registration and login.
- Authentication using access tokens.
- Protected routes for authenticated users.
- Retrieve, create, archive, restore, and delete notes through the API.
- Manage authentication state using Context API.
- Manage application themes with Theme Context.
- Manage language preferences with Language Context.
- Manage search state with Search Context.
- Create reusable custom Hooks, including `useInput` and `useNotes`.

**Technologies:** React, React DOM, React Router DOM, JavaScript, CSS, Vite, ESLint, and Dicoding Notes API.

## 3. Measurable Impact

The two projects demonstrate different approaches to developing React applications:

- Implemented two independent React note-taking applications in one repository.
- Applied React Router DOM for client-side navigation.
- Practiced CRUD operations for note management.
- Explored local data management and external REST API integration.
- Applied Context API to share application state across components.
- Developed reusable custom Hooks to organize stateful logic.
- Implemented authentication and protected application routes in Noto.

## 4. How to Run

Each project has its own dependencies and can be run independently.

### Prerequisites

- Node.js
- npm

### Project 1 — Personal Notes App

Navigate to the project directory:

```bash
cd Personal-Notes-App
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

### Project 2 — Noto

Navigate to the project directory:

```bash
cd SPA-API-Context-Hooks
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Run ESLint:

```bash
npm run lint
```

Build for production:

```bash
npm run build
```

**Note:** Noto uses the Dicoding Notes API, so API-dependent features require an internet connection and a working API service.

## Project Information

| Information | Details |
|---|---|
| Repository | Dicoding-ReactNotesapp |
| Main Language | JavaScript |
| Frontend Library | React |
| Build Tool | Vite |
| Project Type | React SPA |
| Learning Platform | Dicoding |

## Acknowledgement

These projects were developed as part of the React learning activities on Dicoding.

Thanks to Dicoding for providing the learning materials, project requirements, and API services that supported the development and implementation of these applications.
