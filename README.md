# Full Stack Open - Extension

This document provides a summary of my learning experience while completing the **[Extension](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-extension)** of the **[Full Stack Open](https://fullstackopen.com/en/)** course offered by the University of Helsinki. The extension focuses on building larger, more structured React applications: reusing logic with custom hooks, adding navigation with React Router, keeping the frontend and backend in a single repository, managing application state with Zustand, and styling the interface with Tailwind CSS. Through hands-on exercises and practical projects, I gained experience in designing reusable hooks, structuring a full stack application, handling errors in the user interface, and verifying the result with automated tests.

## 📚 Course Overview

The Extension covers the following topics:

- **Custom Hooks**: Encapsulating form handling and server communication into reusable hooks.
- **React Router**: Building a multi-page single-page application with routes, links, and a catch-all "page not found" route.
- **Frontend and Backend in One Repository**: Organizing a Vite frontend and an Express backend in a single repository and running them together.
- **Error Handling in the UI**: Using an error boundary so a rendering error does not break the whole application.
- **Code Quality with Prettier**: Formatting code automatically in a consistent style.
- **Client-side State with Zustand**: Managing notifications, blogs, and the signed-in user in separate stores.
- **Working with Users and Comments**: Building views for users and adding comments to blogs, both in the backend and in the frontend.
- **Styling with Tailwind CSS**: Designing a responsive interface with light and dark themes.
- **Testing and Continuous Integration**: Running end-to-end tests with Playwright and automating them with GitHub Actions.

## 🧠 Skills and Knowledge Acquired

### 🪝 Custom Hooks

- Wrote the `useField` hook that manages the state of a single form input and returns the `type`, `value`, and `onChange` properties, with a `reset` function to clear the field.
- Separated `reset` from the input props with the rest syntax, so the spread syntax `{...content}` works without warnings about unknown attributes.
- Wrote the `useAnecdotes` hook that encapsulates fetching, creating, and deleting anecdotes on a JSON Server backend.
- Updated state with the data returned by the server and with the functional form of `setState`, so it never depends on an outdated value.
- Kept several hooks in a single module with named exports.

### 🧭 Navigation with React Router

- Built the Routed Anecdotes and Bloglist applications with `Routes` and `Route`, including routes with parameters such as `/blogs/:id` and `/users/:username`.
- Added a splat route (`path="*"`) that shows a "Page not found" message for addresses that no other route covers.
- Linked between views, for example from the users table to the page of a single user and from a user's list to individual blogs.

### 🏗️ Frontend and Backend in the Same Repository

- Restructured the application so that the Vite frontend lives in `client` and the Express backend in `server`, each with its own `package.json`.
- Started both parts with a single `npm run dev` command using `concurrently`, with the Vite dev server proxying `/api` requests to Express.
- Built the frontend into `client/dist` and served it together with the API from one port in production.
- Used `cross-env` so the scripts work on Windows, Linux, and macOS.
- Used MongoDB with Mongoose, hashed passwords, stored login tokens in the database, and separated the test database from the real one.

### 🛡️ Error Handling and Code Quality

- Implemented an `ErrorBoundary` class component that shows a friendly message instead of a blank page, while keeping the navigation bar usable outside of the boundary.
- Understood the difference between the error boundary (errors thrown while rendering) and the splat route (addresses that do not exist).
- Configured Prettier with scripts for formatting and checking, and set up VS Code to format files on save.

### 🐻 State Management with Zustand

- Created separate stores for separate concerns: notifications, blogs, and the signed-in user.
- Implemented time-limited notifications where a new notification cancels the timer of the previous one.
- Kept the blog store synchronized with the server using the Fetch API, including creating, liking, deleting, and commenting.
- Persisted the signed-in user between visits in a small dedicated module and sent the token in the `Authorization: Bearer` header.
- Selected only the needed parts of the stores inside components.

### 👥 Users and Comments

- Implemented the users view with the number of blogs created by each user.
- Implemented the single user view with the list of blogs added by that user.
- Added a comments endpoint and a `comments` array to every blog in the backend.
- Added a comment form in the frontend so new comments appear immediately after the store is updated with the blog returned by the server.

### 🎨 Styling with Tailwind CSS

- Styled the applications with Tailwind CSS v4, keeping design tokens in `@theme` and reusable classes as `@utility`.
- Implemented the dark theme through `prefers-color-scheme`.
- Designed notifications that clearly distinguish between successes and errors.

### 🧪 Testing and Continuous Integration

- Ran end-to-end tests for the applications using Playwright.
- Used a separate test database and a reset endpoint so tests never touch real data.
- Enabled and maintained GitHub Actions workflows to run all tests automatically on every push to `main`.

### 🛠️ Projects and Exercises

Throughout the extension, I completed 21 exercises, including:

- **Routed Anecdotes**: Building an anecdote application with React Router, the `useField` and `useAnecdotes` hooks, and a JSON Server backend.
- **Bloglist**: Building a full stack blog application with a Vite frontend and an Express and MongoDB backend in a single repository, with an error boundary, a "page not found" route, Prettier, Zustand stores, a users view, a single user view, and comments.
- **Styling**: Designing the interface of both applications with Tailwind CSS and light and dark themes.
- **Tests**: Running Playwright tests locally and passing all workflows on GitHub.

## 📜 Certificate of Completion

By successfully completing the Extension of the Full Stack Open course, I will earn the following certificate from the University of Helsinki:

**Extension Certificate**: [View Certificate](https://courses.mooc.fi/certificates/validate/5e9ub74gng2nky6)

## 🎓 ECTS Credits

The Extension is part of the Full Stack Open course offered by the University of Helsinki. The course provides opportunities to earn ECTS (European Credit Transfer and Accumulation System) credits through completed exercises and examinations.

The Extension contributes to the overall Full Stack Open curriculum, which offers university-level credits upon meeting the applicable course requirements. Detailed information about ECTS credits, enrollment, and examination requirements is available in the [Full Stack Open course materials](https://fullstackopen.com/en/).

## 📌 Conclusion

Completing the Extension has strengthened my understanding of how to build and organize larger React applications. Through practical exercises, I gained hands-on experience in reusing logic with custom hooks, navigating between views with React Router, running a frontend and backend from a single repository, managing state with Zustand, styling interfaces with Tailwind CSS, and verifying application behavior with automated tests and continuous integration.

The knowledge acquired throughout this extension has provided me with a solid foundation for building maintainable, full stack web applications with a clear structure and a polished user interface.