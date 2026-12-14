# LearnHub

LearnHub is a local React course marketplace for a first portfolio or interview walkthrough. Follow a course from a real catalogue request through a simulated purchase, three short lessons and persistent progress. The 20 courses have fictional INR prices.

## Run locally

Use Node 24 and npm. The project was installed with Node 24.22.3 and npm 11.19.1. In a Windows shell where nvm reports no active version, select your installed Node version first.

```sh
npm install
npm run dev
```

Open **http://127.0.0.1:5173/** (or the URL Vite prints if that port is occupied).

```sh
npm run lint
npm run build
npm run preview
```

Preview serves the generated `dist/` directory, normally on port 4173. Static hosting needs an index.html fallback for direct links. Configure Vite's base for hosting below a subdirectory.

## Demo accounts

| Username | Password | Role | Starting library |
|---|---|---|---|
| student1 | Student@123 | student | HTML and CSS |
| student2 | Student@123 | student | Empty |
| admin | Admin@123 | admin | Empty |

Email login uses the same username followed by `@example.com`. Use fictional information when registering. New accounts always receive the student role. Demo credentials and course content are inspectable locally.

## Try a complete journey

1. Open HTML as a visitor. Sign in as student2 and land back on HTML.
2. Add HTML, find CSS using catalogue search, then add CSS. The cart totals ₹698.
3. Confirm the simulated payment. Open My Learning, complete a lesson and refresh. The order receipt retains its purchase-time prices.
4. Sign out and enter as admin. Inspect local statistics, try the preference cookie, then use **Reset demo data → Confirm** to restore all starter accounts and purchases on this origin.

Other features include category, price, level and ownership filters, query-string sorting and pagination, password visibility, demo password reset, profile editing and an account-specific order history. The mobile header and filters expand on demand.

## Source map and startup

| Path | Responsibility |
|---|---|
| `index.html` → `src/main.jsx` | Browser entry, React root, development checks, render-error fallback and history router |
| `src/context/` | Provider nesting, catalogue request lifecycle, session, cart, orders, progress and notices |
| `src/App.jsx`, `src/routes/` | Page matching, login redirects, roles and purchased-resource guards |
| `src/pages/`, `src/components/` | Forms, catalogue controls, course cards, layouts, receipts and learning UI |
| `src/services/`, `src/reducers/`, `src/utils/` | Native browser access, simulated sign-in, pure cart updates and formatting |
| `public/data/courses.json`, `src/data/demoUsers.js` | Static lessons, sample accounts and initial order |
| `scripts/browser-check.mjs` | Optional real-browser journey check using Node and installed Chrome |

The browser loads HTML and its module, React creates the root, BrowserRouter provides the location, Providers restores state, and App renders the matching layout and page. React commits the resulting DOM and the catalogue effect requests JSON. State changes or navigation update the mounted UI.

## Packages

Runtime uses React, React DOM, React Router DOM, React Icons, Tailwind CSS and its Vite plugin. Development uses Vite, its React plugin, ESLint, the ESLint JavaScript configuration, Hooks and Fast Refresh plugins, globals, and the two requested React editor-type packages. All supplied version ranges were retained. The lockfile records the resolved releases and transitive dependencies. No additional application libraries were added.

### Resolved versions

The installed runtime versions are React and React DOM 19.3.1, React Router DOM 7.18.7, React Icons 5.7.0, and Tailwind CSS and its Vite plugin 4.3.5. Development versions are Vite 8.4.1, its React plugin 6.3.1, ESLint 10.16.0, @eslint/js 10.0.1, eslint-plugin-react-hooks 7.1.1, eslint-plugin-react-refresh 0.5.8, globals 17.15.0, @types/react 19.3.3 and @types/react-dom 19.3.0. npm selected these releases within the requested caret ranges. All fifteen preferred starting versions were available in the registry.

## Persistence and limitations

Local storage holds accounts, orders, each user's cart and lesson progress. An active session stores only the stable account ID in session storage, or in local storage with Remember me. Sign-out clears the session. The admin lab creates a one-day non-sensitive cookie. Storage belongs to the browser origin, so dev and preview have separate data.

This frontend demonstrates UI access decisions. A person with developer tools can edit the records, inspect passwords and read the JSON lessons. Resetting a password has no identity verification. There is no real payment, protected content server or cross-device synchronization. The app assumes writable browser storage and a single active editing tab.

## Study material

For a first walkthrough, open [index.html](index.html) to find the entry module, [main.jsx](src/main.jsx) to see the mount and router, [Providers.jsx](src/context/Providers.jsx) to locate the owners of shared state, [App.jsx](src/App.jsx) to trace a matched URL and [Catalogue.jsx](src/pages/Catalogue.jsx) to follow one interaction from a child input to the visible cards.

- [React concepts guide and coverage matrix](docs/REACT_CONCEPTS_GUIDE.md)
- [75 interview questions with answers](docs/INTERVIEW_QUESTIONS.md)
- [25 independent practice tasks](docs/PRACTICE_TASKS.md)

For the optional smoke test, run `npm run build`, then `node scripts/browser-check.mjs`. The script starts an isolated Vite preview and uses a temporary Chrome profile. Set `CHROME_PATH` if Chrome is installed outside the default Windows location. Set `LEARNHUB_URL` to test an already running local server.

## Verification record

| Check | Observed result |
|---|---|
| Installation and static checks | npm installed all requested packages, lint finished without warnings, and Vite built the production assets. |
| Catalogue and learning materials | Checked 20 courses, 60 unique lesson IDs, documentation links and indexed concept markers. |
| Catalogue UI | Chrome exercised a failed JSON request, retry/loading, search and clear, combined filters, sort controls, result counts, page size, pagination and empty results. |
| Identity and access | Checked failed and successful logins, intended destination, both session storage choices, duplicate registration fields, student registration, profile editing, password visibility and local password reset. Checked direct admin and lesson URLs under different roles. |
| Buying and learning | Added HTML and CSS, checked the header count and ₹698 total, removed and re-added CSS, refreshed the cart, paid, refreshed the receipt and verified one order. Completed three lessons, refreshed progress, checked empty checkout and another account's receipt isolation. |
| Administration and layout | Checked cookie creation/deletion, cancellation and confirmation of demo reset, a missing route, mobile filters/navigation and horizontal overflow at 390px. |

The journey script passed on both the development server and the standalone production preview with no unexpected JavaScript exceptions or console error messages. Browser verification used desktop Chrome and Chrome mobile viewport emulation. Physical phones, Firefox, Safari and screen-reader sessions were outside the executed checks.
