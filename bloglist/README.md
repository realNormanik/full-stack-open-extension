# Full Stack Open Extension - Bloglist

This project is the "Bloglist" application from the [Full Stack Open Extension](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-extension) course. The application shows a list of blogs, lets signed-in users add new ones, like and delete them, and comment on them. It also has a view of all users and a page for every individual user. The frontend (React + Vite) and the backend (Express + MongoDB) live in a **single repository**, [React Router](https://reactrouter.com/) is used for navigation and the application state (notifications, blogs and the signed-in user) is managed with [Zustand](https://zustand.docs.pmnd.rs/).

## 🗂️ Project Structure

The repository follows the layout required by the course (a Vite frontend in `client`, an Express backend in `server` and a root `package.json` that ties them together), and the Bloglist application itself lives inside the `bloglist` folder:

```
bloglist/
├── .vscode/
│   ├── extensions.json
│   └── settings.json
├── client/
│   ├── src/
│   │   ├── public/
│   │   │   └── favicon.ico
│   │   ├── components/
│   │   │   ├── Blog.jsx
│   │   │   ├── BlogForm.jsx
│   │   │   ├── BlogList.jsx
│   │   │   ├── CommentForm.jsx
│   │   │   ├── ErrorBoundary.jsx
│   │   │   ├── LoginForm.jsx
│   │   │   ├── NavMenu.jsx
│   │   │   ├── NotFound.jsx
│   │   │   ├── Notification.jsx
│   │   │   ├── User.jsx
│   │   │   └── Users.jsx
│   │   ├── services/
│   │   │   ├── blogs.js
│   │   │   ├── login.js
│   │   │   ├── persistentUser.js
│   │   │   └── users.js
│   │   ├── stores/
│   │   │   ├── blogStore.js
│   │   │   ├── notificationStore.js
│   │   │   └── userStore.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── models/
│   │   ├── blog.js
│   │   ├── session.js
│   │   └── user.js
│   ├── .env
│   ├── index.js
│   ├── package-lock.json
│   └── package.json
├── .gitignore
├── .prettierignore
├── .prettierrc
├── package-lock.json
├── package.json
└── README.md
```

All course materials for the Bloglist exercises **8.** to **22.** are located inside the `bloglist` and `bloglist-tests` folders.

## ✅ Exercises Overview

During the development of the project in the Full Stack Open Extension, the following tasks were performed. For the state management exercises (12-15) the **Zustand** version was chosen.

### 8: Frontend and backend in the same repository

- Restructured the application exactly as described in the chapter _Frontend and backend in the same repository_: the Vite frontend is in `client`, the Express backend is in `server` and each of them has its own `package.json`. The root `package.json` only contains convenience scripts.
- `npm run dev` in the `bloglist` directory starts the Express server and the Vite dev server at the same time with [concurrently](https://www.npmjs.com/package/concurrently). Vite serves the frontend with hot reload and proxies the `/api` requests to Express (`client/vite.config.js`).
- `npm run build && npm start` builds the frontend into `client/dist` and starts Express with `NODE_ENV=production`, which serves both the API and the built frontend from one port. The catch-all route `/*splat` returns `index.html`, so reloading a client-side route such as `/users` works.
- The scripts use `cross-env`, so they work on Windows as well as on Linux and macOS.

### 9: Error boundary

- Added the `ErrorBoundary` class component (`getDerivedStateFromError` and `componentDidCatch`) that shows a friendly "Something went wrong" message instead of a blank page.
- The navigation bar is rendered **outside** the boundary, so it stays usable when a rendering error occurs in the rest of the application. The routes are inside the boundary.

### 10: Page not found

- Added the splat route `path="*"` that renders the `NotFound` component with a "Page not found" message for every path that no other route covers.

### 11: Prettier

- Added [Prettier](https://prettier.io/) as a dev dependency with the configuration in `.prettierrc` (`semi: false`, `singleQuote: true`) and `.prettierignore`.
- Added the scripts `npm run format` and `npm run format:check`.
- Configured the editor (VS Code) in `.vscode/settings.json` to format files with Prettier on save, and recommended the Prettier extension in `.vscode/extensions.json`.

### 12: Notifications in Zustand

- The notification data is kept in the Zustand store `stores/notificationStore.js`. `setNotification(message, type, seconds)` sets the message, its type (`success` or `error`) and clears it after a few seconds. A new notification cancels the timer of the previous one.
- The `Notification` component reads the message from the store, and the other components call `setNotification` directly instead of receiving it through props.

### 13: Blogs in Zustand

- The blogs are stored in the Zustand store `stores/blogStore.js` (`blogs`, `initialized`, `initializeBlogs`, `createBlog`). The communication with the server is in `services/blogs.js` and uses the Fetch API.
- The blogs are loaded once in `App`, so every page (including the page of a single blog opened directly by its address) has the data. The creation form keeps the values of its fields in the internal state of the component.

### 14: Like and delete

- Added the `likeBlog` and `removeBlog` actions to the blog store and the `PUT` and `DELETE` requests to the service. The buttons are on the page of a single blog (`/blogs/:id`), and the delete button is visible only to the user who added the blog and asks for confirmation.

### 15: Signed-in user in Zustand

- The signed-in user is stored in the Zustand store `stores/userStore.js` (`user`, `login`, `logout`).
- The user is kept in the browser between visits by the small module `services/persistentUser.js` (`getUser`, `saveUser`, `removeUser`), which is the only place that touches the browser storage.
- The token received on login is sent in the `Authorization: Bearer` header when a blog is created.

### 17: Users view

- Implemented the `/users` view (`Users.jsx`) that shows a table of all users with the number of blogs created by each of them. The data comes from `GET /api/users`.

### 18: Single user view

- Implemented the `/users/:username` view (`User.jsx`) that shows the name of the user and the list of blogs added by that user. The name in the users table is a link to this page. The blogs in the list link to their own pages.

### 19: Comments (backend and display)

- Added the endpoint `POST /api/blogs/:id/comments` and the `comments` array to every blog. The page of a single blog displays the comments received from the backend.

### 20: Adding comments from the frontend

- Added the `CommentForm` component and the `addComment` action in the blog store, so the user can add a comment from the page of a blog. The new comment appears immediately because the store is updated with the blog returned by the server.

### 21: Visual appearance

- Styled the application with Tailwind CSS v4. All styles are kept in `src/index.css`: design tokens in `@theme`, the dark theme through `prefers-color-scheme`, element styles in `@layer base` and reusable classes as `@utility`, so the components use only short class names.
- Notifications are green with a check icon for successes and red with an error icon for errors (for example a wrong username or password).

### 22: Bloglist checkup

- Ran the Playwright tests from the `bloglist-tests` folder against the application:

```bash
cd bloglist-tests
npm install
npx playwright install chromium
npm test
```

- Enabled the GitHub Actions workflow `.github/workflows/bloglist.yaml` so that the tests run on every push to `main`:

```yaml
name: bloglist tests

on:
  push:
    branches: [main]
```

**Example stores (simplified):**

```js
// stores/notificationStore.js
import { create } from "zustand";

let timeoutId = null;

const useNotificationStore = create((set) => ({
  notification: null,
  setNotification: (message, type = "success", seconds = 5) => {
    clearTimeout(timeoutId);
    set({ notification: { message, type } });
    timeoutId = setTimeout(() => set({ notification: null }), seconds * 1000);
  },
}));

// stores/userStore.js
const useUserStore = create((set) => ({
  user: getUser(),
  login: async (credentials) => {
    const user = await loginService.login(credentials);
    saveUser(user);
    set({ user });
    return user;
  },
  logout: () => {
    removeUser();
    set({ user: null });
  },
}));
```

**Example component logic (simplified):**

```jsx
const App = () => {
  const initializeBlogs = useBlogStore((state) => state.initializeBlogs);

  useEffect(() => {
    initializeBlogs();
  }, [initializeBlogs]);

  return (
    <>
      <NavMenu />
      <main className="page">
        <Notification />
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/create" element={<NewBlog />} />
            <Route path="/blogs/:id" element={<Blog />} />
            <Route path="/users" element={<Users />} />
            <Route path="/users/:username" element={<User />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </main>
    </>
  );
};
```

## 💻 Installation and Running

Follow these steps to run the project locally:

1. Clone the repository:

```bash
git clone https://github.com/realNormanik/full-stack-open-extension.git
```

2. Navigate to the application directory:

```bash
cd full-stack-open-extension/bloglist
```

3. Install the dependencies in the root, in the frontend and in the backend:

```bash
npm install
npm install --prefix client
npm install --prefix server
```

4. Fill in the connection to MongoDB in `server/.env`:

```
MONGODB_URI=<connection string of your MongoDB>
MONGODB_NAME=<name of the database>
```

5. Start the frontend and the backend together:

```bash
npm run dev
```

The application is available at [http://localhost:5173](http://localhost:5173), and the API at [http://localhost:3001/api/blogs](http://localhost:3001/api/blogs).

On the first start with an empty database the backend creates a demo user (username `root`, password `salainen`) and two example blogs with likes and comments, so there is something to see right away.

### Production build

```bash
npm run build && npm start
```

The backend serves the built frontend from `client/dist` together with the API at [http://localhost:3001](http://localhost:3001).

### Running the tests

The Playwright tests are located in the `bloglist-tests` folder, next to the `bloglist` folder. The test run starts the backend itself with `npm run start:test` and the frontend with the development server, so only `server/.env` has to be filled in:

```bash
cd bloglist-tests
npm install
npx playwright install chromium
npm test
```

## 🚀 Demo

You can view a working version of the project here:
👉 [Vercel](https://part7-bloglist-frontend.vercel.app/)

## 🔐 Demo Login Credentials

| Username     | Password      |
| ------------ | ------------- |
| `testuser`   | `password123` |

## 🧠 Notes

- The root `package.json` contains only scripts. `npm run dev` uses `concurrently`, and `--prefix` tells npm which directory a command should run in. New packages are installed with the same flag, for example `npm install axios --prefix client`.
- In development the Vite dev server proxies `/api` to Express, so the frontend never hard-codes the address of the backend. In production Express serves the static files itself.
- The error boundary and the `*` route solve two different problems: the boundary catches errors thrown while rendering, and the splat route shows a message for addresses that do not exist. The page of a blog that does not exist also shows "Page not found".
- The backend uses MongoDB through Mongoose with the models `User`, `Blog` and `Session`. The database is selected by `MONGODB_URI` and `MONGODB_NAME` from `server/.env`. Passwords are hashed with `scrypt` and the login tokens are stored in the database, so they survive a restart of the server.
- `npm run start:test` starts the server with `NODE_ENV=test`, which enables the endpoint `POST /api/testing/reset` used by the tests. Because it wipes the data, in this mode the server always uses a separate database named `<MONGODB_NAME>_test`, so the real data is never touched. The demo data is never created in test mode.
- The blogs returned by the API contain the user as an object (`{ username, name }`), and the users returned by `GET /api/users` contain the number of their blogs.
- The comments are stored together with the blog. A comment sent by a signed-in user is saved with the author and the creation date, and a comment sent without a token is saved as anonymous. The page of a blog shows both the author and the date.
- The page of a single blog reads `blog.user.name` directly. If the server returns a blog without a user, the rendering error is caught by the error boundary instead of crashing the whole page.
- Do not mix up the username and the displayed name: the demo user logs in with `root`, while `Superuser` is only the name shown in the interface.
- The fonts are Newsreader (headings) and Hanken Grotesk (text) from the `@fontsource-variable` packages, so they are bundled with the application and no external requests are needed.
- Avoid committing the `node_modules` directory and the `.env` file (both are listed in `.gitignore`).