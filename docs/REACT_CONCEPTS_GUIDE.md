# React concepts guide

## Searchable source index

Use **Ctrl+Shift+F** in VS Code (**Cmd+Shift+F** on macOS), paste an exact keyword from the index and turn off regular-expression search. In **Files to include**, enter `src/**, index.html, scripts/browser-check.mjs, vite.config.js, eslint.config.js`. Each match sits beside the statement or JSX element it explains. For a name that is a prefix of another, such as Promise, enable regex and search for `CONCEPT: Promise\s*$`.

### Nine learning paths

| Learning path | Source landmarks in reading order |
|---|---|
| Application startup | [index.html · HTML Entry Point](../index.html#L4) → [main.jsx · createRoot](../src/main.jsx#L32) → [main.jsx · Router Initialization](../src/main.jsx#L41) → [main.jsx · Application Providers](../src/main.jsx#L46) → [App.jsx · Root Component](../src/App.jsx#L16) → [App.jsx · Route Matching](../src/App.jsx#L22) → [Layout.jsx · Layout Rendering](../src/components/Layout.jsx#L19) |
| Protected routing | [App.jsx · Protected Route](../src/App.jsx#L46) → [ProtectedRoute.jsx · Preserving Requested Route](../src/routes/ProtectedRoute.jsx#L27) → [AccountForm.jsx · Restoring Requested Route](../src/pages/AccountForm.jsx#L60) |
| Context creation through subscription | [hooks.js · createContext](../src/context/hooks.js#L5) → [Providers.jsx · Context Provider](../src/context/Providers.jsx#L42) → [Layout.jsx · Context Consumer Re-rendering](../src/components/Layout.jsx#L25) |
| HTTP and asynchronous JavaScript | [courseService.js · Fetch API](../src/services/courseService.js#L8) → [Providers.jsx · Effect Cleanup](../src/context/Providers.jsx#L37) → [authService.js · Simulated API Request](../src/services/authService.js#L15) → [authService.js · Promise Rejection](../src/services/authService.js#L28) |
| Authentication across refresh | [AuthProvider.jsx · Authentication Initialization](../src/context/AuthProvider.jsx#L22) → [AuthProvider.jsx · Session Restoration](../src/context/AuthProvider.jsx#L24) → [AuthProvider.jsx · Remember Me](../src/context/AuthProvider.jsx#L41) → [AuthProvider.jsx · Logout](../src/context/AuthProvider.jsx#L109) |
| Browser persistence | [AuthProvider.jsx · localStorage](../src/context/AuthProvider.jsx#L43) → [AuthProvider.jsx · sessionStorage](../src/context/AuthProvider.jsx#L45) → [storage.js · JSON.parse()](../src/services/storage.js#L5) → [storage.js · Cookies](../src/services/storage.js#L58) → [storage.js · Cookie Deletion](../src/services/storage.js#L64) |
| Hooks and state transitions | [Providers.jsx · useState](../src/context/Providers.jsx#L27) → [Providers.jsx · useEffect](../src/context/Providers.jsx#L30) → [CartProvider.jsx · useReducer](../src/context/CartProvider.jsx#L13) → [CartProvider.jsx · Dispatch](../src/context/CartProvider.jsx#L43) → [cartReducer.js · Reducer](../src/reducers/cartReducer.js#L1) → [Catalogue.jsx · useRef](../src/pages/Catalogue.jsx#L66) |
| One-way data and callbacks | [Catalogue.jsx · Lifting State Up](../src/pages/Catalogue.jsx#L283) → [AccountForm.jsx · Parent-to-Child Communication](../src/pages/AccountForm.jsx#L212) → [Common.jsx · Callback Props](../src/components/Common.jsx#L79) → [Catalogue.jsx · Child-to-Parent Communication](../src/pages/Catalogue.jsx#L72) |
| Role and ownership checks | [Layout.jsx · Role-Based Navigation](../src/components/Layout.jsx#L96) → [RoleBasedRoute.jsx · Role-Based Route Protection](../src/routes/RoleBasedRoute.jsx#L4) → [AuthProvider.jsx · Action-Level Permission Check](../src/context/AuthProvider.jsx#L119) → [PurchasedCourseRoute.jsx · Purchased Course Authorization](../src/routes/PurchasedCourseRoute.jsx#L17) |

### Two callback walkthroughs

- **Catalogue search.** In `Catalogue`, find the callback passed to `SearchBar`. In `SearchBar`, follow the input's change event back to the parent's `update` function. The updated URL supplies the next input value, card list and pagination.
- **Admin confirmation.** `Admin` supplies an `onConfirm` action to the shared `Confirm` component. Its button invokes that callback. Follow it back to `Admin`, then to the role check inside `AuthProvider.resetDemo`. Cancel follows the separate close callback.

### Implemented concept lookup

The index contains 206 distinct source labels. A link opens the first matching marker in that file. The accompanying symbol names identify additional implementations to find with the same keyword. The explanation and exercise illustrate one occurrence. Configuration and browser-check entries describe development tooling.

### A

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| Access Denied | `CONCEPT: Access Denied` | [src/routes/RoleBasedRoute.jsx](../src/routes/RoleBasedRoute.jsx#L15) · `RoleBasedRoute` | Send a signed-in user with a disallowed role to the unauthorized page. | Visit /admin as student2, then as admin. |
| Accessibility | `CONCEPT: Accessibility` | [src/context/Providers.jsx](../src/context/Providers.jsx#L54) · `Providers` | The live status region announces the current notification. | Switch accounts and compare their separate carts and libraries. |
| Action Payload | `CONCEPT: Action Payload` | [src/context/CartProvider.jsx](../src/context/CartProvider.jsx#L47) · `CartProvider` | Pass the selected ID with the remove action so the reducer knows which item to drop. | Add HTML and CSS and inspect the header count and ₹698 cart total. |
| Action Type | `CONCEPT: Action Type` | [src/reducers/cartReducer.js](../src/reducers/cartReducer.js#L6) · `cartReducer` | Select the cart transition described by the action's type. | Add an item, remove it and refresh the cart. |
| Action-Level Permission Check | `CONCEPT: Action-Level Permission Check` | [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L119) · `AuthProvider / resetDemo` | Recheck the admin role here before resetting browser data; users can edit local data in this demo. | Sign in as admin and open the reset confirmation. |
| Application Providers | `CONCEPT: Application Providers` | [src/main.jsx](../src/main.jsx#L46) · `createRoot / render` | Install account, catalogue, learning, cart and notice state around App. | Reload the catalogue and follow the React root in DevTools. |
| Array Destructuring | `CONCEPT: Array Destructuring` | [src/context/CartProvider.jsx](../src/context/CartProvider.jsx#L15) · `CartProvider`<br>[src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L106) · `FilterGroup` | Take the current IDs and the dispatch function from the reducer hook's pair. | Add HTML and CSS and inspect the header count and ₹698 cart total. |
| Array.filter() | `CONCEPT: Array.filter()` | [src/reducers/cartReducer.js](../src/reducers/cartReducer.js#L16) · `cartReducer`<br>[src/services/authService.js](../src/services/authService.js#L41) · `validateIdentity`<br>[src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L304) · `Catalogue`<br>[src/pages/Learning.jsx](../src/pages/Learning.jsx#L76) · `MyLearning` | Return a fresh array containing every cart ID except the removed one. | Add an item, remove it and refresh the cart. |
| Array.find() | `CONCEPT: Array.find()` | [src/services/authService.js](../src/services/authService.js#L7) · `findAccount`<br>[src/pages/Learning.jsx](../src/pages/Learning.jsx#L20) · `CourseDetails` | Return the first account matching the supplied username or email. | Try a wrong password, then sign in with a demo account. |
| Array.includes() | `CONCEPT: Array.includes()` | [src/reducers/cartReducer.js](../src/reducers/cartReducer.js#L12) · `cartReducer` | Check membership before appending a digital course. | Add an item, remove it and refresh the cart. |
| Array.map() | `CONCEPT: Array.map()` | [src/data/demoUsers.js](../src/data/demoUsers.js#L1) · `demoUsers`<br>[src/pages/Learning.jsx](../src/pages/Learning.jsx#L79) · `MyLearning` | Convert the three fictional usernames into initial account records. | Open a fresh demo and inspect student1's starter library. |
| Array.reduce() | `CONCEPT: Array.reduce()` | [src/context/CartProvider.jsx](../src/context/CartProvider.jsx#L34) · `CartProvider`<br>[src/utils/format.js](../src/utils/format.js#L12) · `sumPrices`<br>[src/pages/Admin.jsx](../src/pages/Admin.jsx#L25) · `Admin` | Accumulate item prices from zero to compute the cart total. | Add HTML and CSS and inspect the header count and ₹698 cart total. |
| Array.slice() | `CONCEPT: Array.slice()` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L355) · `Catalogue` | Take the current page's range from the fully filtered and sorted course list. | Change a catalogue control and inspect the results and URL. |
| Array.some() | `CONCEPT: Array.some()` | [src/routes/PurchasedCourseRoute.jsx](../src/routes/PurchasedCourseRoute.jsx#L11) · `PurchasedCourseRoute`<br>[src/services/authService.js](../src/services/authService.js#L10) · `findAccount` | Check whether any catalogue entry matches before looking up ownership. | Open a lesson URL before and after purchasing its course. |
| Array.sort() | `CONCEPT: Array.sort()` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L335) · `Catalogue` | Order the filtered copy by title while retaining the original catalogue order. | Change a catalogue control and inspect the results and URL. |
| Arrow Function | `CONCEPT: Arrow Function` | [src/utils/format.js](../src/utils/format.js#L8) · `money` | Expose a short formatter that uses the reusable currency formatter. | Inspect prices in the cart or completion percentages in My Learning. |
| Async Function | `CONCEPT: Async Function` | [src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx#L28) · `CatalogueProvider`<br>[src/services/courseService.js](../src/services/courseService.js#L1) · `fetchCourses`<br>[scripts/browser-check.mjs](../scripts/browser-check.mjs#L93) · `wait` | Run the asynchronous load inside the effect so the effect can return synchronous cleanup. | Block courses.json, refresh, unblock it and select Try again. |
| async/await | `CONCEPT: async/await` | [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L55) · `AuthProvider / login`<br>[src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx#L34) · `CatalogueProvider`<br>[src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L129) · `AccountForm` | Continue to startSession only when authenticate resolves with a matching account. | Sign in, refresh the page and compare the active account. |
| Authentication | `CONCEPT: Authentication` | [src/routes/ProtectedRoute.jsx](../src/routes/ProtectedRoute.jsx#L7) · `ProtectedRoute` | Read the account corresponding to the active browser session. | Open /cart while signed out and then sign in. |
| Authentication Check | `CONCEPT: Authentication Check` | [src/routes/ProtectedRoute.jsx](../src/routes/ProtectedRoute.jsx#L13) · `ProtectedRoute` | An existing account permits the child route; a missing account starts login. | Open /cart while signed out and then sign in. |
| Authentication Initialization | `CONCEPT: Authentication Initialization` | [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L22) · `AuthProvider` | Read the active session before the first protected route renders. | Sign in, refresh the page and compare the active account. |
| Authentication State | `CONCEPT: Authentication State` | [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L27) · `AuthProvider` | Resolve the session ID to the current user record, including later profile edits. | Sign in, refresh the page and compare the active account. |
| Authorization | `CONCEPT: Authorization` | [src/routes/RoleBasedRoute.jsx](../src/routes/RoleBasedRoute.jsx#L10) · `RoleBasedRoute`<br>[src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L66) · `AuthProvider / register` | A signed-in account still needs an allowed role to render the child. | Visit /admin as student2, then as admin. |
| Avoiding Prop Drilling | `CONCEPT: Avoiding Prop Drilling` | [src/components/Common.jsx](../src/components/Common.jsx#L31) · `DataGate` | Read loading, error and retry from the provider instead of forwarding them through each route. | Block the JSON request, reload and use Retry after unblocking. |

### B

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| Browser APIs | `CONCEPT: Browser APIs` | [src/services/storage.js](../src/services/storage.js#L49) · `uniqueId` | Prefer the browser's UUID generator when it is available. | Refresh a session or inspect its LearnHub keys in Application storage. |
| Browser Event | `CONCEPT: Browser Event` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L88) · `SearchBar` | A click on Clear search reports an empty query before returning focus to the input. | Type a topic, clear it and continue typing. |
| BrowserRouter | `CONCEPT: BrowserRouter` | [src/main.jsx](../src/main.jsx#L43) · `createRoot / render` | Make the current location and navigation methods available to descendants. | Reload the catalogue and follow the React root in DevTools. |

### C

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| Callback Function | `CONCEPT: Callback Function` | [src/pages/Admin.jsx](../src/pages/Admin.jsx#L100) · `Admin` | Call the role-checked reset action only after the administrator confirms. | Open the admin dashboard, try the cookie controls or inspect the user table. |
| Callback Props | `CONCEPT: Callback Props` | [src/components/Common.jsx](../src/components/Common.jsx#L79) · `Confirm`<br>[src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L113) · `FilterGroup`, `Catalogue` | Invoke the parent's confirmation action when the user accepts the dialog. | Open Clear cart, then cancel or confirm. |
| Child-to-Parent Communication | `CONCEPT: Child-to-Parent Communication` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L72) · `SearchBar`, `Pagination`, `Catalogue`<br>[src/pages/Orders.jsx](../src/pages/Orders.jsx#L18) · `ItemRow`, `Basket`<br>[src/components/Common.jsx](../src/components/Common.jsx#L81) · `Confirm`<br>[src/pages/Admin.jsx](../src/pages/Admin.jsx#L102) · `Admin` | Report the typed text to Catalogue through the parent's onSearchChange callback. | Type a topic, clear it and continue typing. |
| Children Prop | `CONCEPT: Children Prop` | [src/context/Providers.jsx](../src/context/Providers.jsx#L8) · `UserWorkspace`<br>[src/components/Common.jsx](../src/components/Common.jsx#L19) · `Empty` | Receive the application subtree and place it inside the account-specific providers. | Switch accounts and compare their separate carts and libraries. |
| Client-Side Routing | `CONCEPT: Client-Side Routing` | [src/App.jsx](../src/App.jsx#L24) · `App` | Resolve the current location in React without replacing the HTML document. | Navigate between the catalogue, a private course and the admin page. |
| Client-Side Validation | `CONCEPT: Client-Side Validation` | [src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L192) · `AccountForm` | The browser checks required and minimum length before allowing this form to submit. | Edit or submit an account form and observe its feedback. |
| Closure | `CONCEPT: Closure` | [src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L97) · `AccountForm` | The returned handler remembers the field name and updates that property when the input changes. | Edit or submit an account form and observe its feedback. |
| Component Composition | `CONCEPT: Component Composition` | [src/context/Providers.jsx](../src/context/Providers.jsx#L47) · `Providers`<br>[src/components/Common.jsx](../src/components/Common.jsx#L58) · `DataGate` | Auth wraps Catalogue and the private workspace so descendants can consume their values. | Switch accounts and compare their separate carts and libraries. |
| Component Rendering | `CONCEPT: Component Rendering` | [src/main.jsx](../src/main.jsx#L49) · `createRoot / render` | React calls App to obtain the route tree for this location. | Reload the catalogue and follow the React root in DevTools. |
| Component Reusability | `CONCEPT: Component Reusability` | [src/components/Common.jsx](../src/components/Common.jsx#L5) · `Empty` | Reuse this empty-state panel across an empty cart, missing courses and empty orders. | Open an empty cart and follow Browse courses. |
| Conditional Navigation Visibility | `CONCEPT: Conditional Navigation Visibility` | [src/components/Layout.jsx](../src/components/Layout.jsx#L90) · `Layout` | Render personal library and order links only for a signed-in account. | Navigate between pages and compare the signed-in header and its cart count. |
| Conditional Rendering | `CONCEPT: Conditional Rendering` | [src/routes/ProtectedRoute.jsx](../src/routes/ProtectedRoute.jsx#L15) · `ProtectedRoute`<br>[src/pages/Admin.jsx](../src/pages/Admin.jsx#L93) · `Admin` | Return either the authenticated child route or the login redirect. | Open /cart while signed out and then sign in. |
| Context API | `CONCEPT: Context API` | [src/context/hooks.js](../src/context/hooks.js#L3) · `AuthContext`, `useCart`, `useAuth`<br>[src/context/CartProvider.jsx](../src/context/CartProvider.jsx#L54) · `CartProvider`<br>[src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L50) · `AccountForm` | Share one current account and its actions across forms, routes and navigation. | Add a course or change accounts and watch subscribed views update. |
| Context Consumer | `CONCEPT: Context Consumer` | [src/context/Providers.jsx](../src/context/Providers.jsx#L11) · `UserWorkspace`<br>[src/components/Layout.jsx](../src/components/Layout.jsx#L22) · `Layout` | Read the active account to decide which private workspace to mount. | Switch accounts and compare their separate carts and libraries. |
| Context Consumer Re-rendering | `CONCEPT: Context Consumer Re-rendering` | [src/components/Layout.jsx](../src/components/Layout.jsx#L25) · `Layout` | When the cart provider publishes new items this header renders the revised count. | Navigate between pages and compare the signed-in header and its cart count. |
| Context Provider | `CONCEPT: Context Provider` | [src/context/Providers.jsx](../src/context/Providers.jsx#L42) · `Providers`<br>[src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L134) · `AuthProvider`<br>[src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx#L62) · `CatalogueProvider`<br>[src/context/CartProvider.jsx](../src/context/CartProvider.jsx#L52) · `CartProvider`<br>[src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx#L87) · `LearningProvider` | Publish the notice action to all pages under this provider. | Switch accounts and compare their separate carts and libraries. |
| Context State Update | `CONCEPT: Context State Update` | [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L48) · `AuthProvider / startSession`, `AuthProvider / logout`<br>[src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx#L60) · `LearningProvider / purchase`<br>[src/pages/Learning.jsx](../src/pages/Learning.jsx#L59) · `CourseDetails` | Changing the ID makes consumers see the newly authenticated account. | Sign in, refresh the page and compare the active account. |
| Controlled Component | `CONCEPT: Controlled Component` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L74) · `SearchBar` | Render the search text from the parent's query state on every change. | Type a topic, clear it and continue typing. |
| Controlled Input | `CONCEPT: Controlled Input` | [src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L26) · `PasswordField` | Display the parent's password value and send edits through its onChange prop. | Toggle Show password and compare it with the confirmation field. |
| Cookie Deletion | `CONCEPT: Cookie Deletion` | [src/services/storage.js](../src/services/storage.js#L64) · `preference` | Passing false sets a zero lifetime on the same cookie name and path. | Set and delete the preference in the admin browser storage lab. |
| Cookie Expiration | `CONCEPT: Cookie Expiration` | [src/services/storage.js](../src/services/storage.js#L62) · `preference` | A positive Max-Age keeps the preference for one day. | Set and delete the preference in the admin browser storage lab. |
| Cookies | `CONCEPT: Cookies` | [src/services/storage.js](../src/services/storage.js#L58) · `preference`, `hasPreference`<br>[src/pages/Admin.jsx](../src/pages/Admin.jsx#L19) · `Admin` | Write a JavaScript-readable preference scoped to the root path with SameSite=Lax. | Set and delete the preference in the admin browser storage lab. |
| createContext | `CONCEPT: createContext` | [src/context/hooks.js](../src/context/hooks.js#L5) · `AuthContext`, `LearningContext`, `CartContext`, `CatalogueContext`, `NoticeContext` | Create the channel that AuthProvider fills and useAuth reads. | Add a course or change accounts and watch subscribed views update. |
| createRoot | `CONCEPT: createRoot` | [src/main.jsx](../src/main.jsx#L32) · `createRoot / render` | Connect React to the root element supplied by index.html. | Reload the catalogue and follow the React root in DevTools. |
| CSS Flexbox | `CONCEPT: CSS Flexbox` | [src/index.css](../src/index.css#L123) · `.bar` | Arrange the header's brand and navigation along one aligned row. | Resize the catalogue or navigate its controls with Tab. |
| CSS Grid | `CONCEPT: CSS Grid` | [src/index.css](../src/index.css#L365) · `.catalogue-layout`, `.cards` | Allocate a sidebar column and a flexible results column to the catalogue. | Resize the catalogue or navigate its controls with Tab. |
| CSS Transitions | `CONCEPT: CSS Transitions` | [src/index.css](../src/index.css#L48) · `button / .btn` | Ease button background and shadow changes when interaction styles change. | Resize the catalogue or navigate its controls with Tab. |
| Custom Hook | `CONCEPT: Custom Hook` | [src/context/hooks.js](../src/context/hooks.js#L20) · `useAuth` | useAuth wraps the subscription so callers use the same account channel. | Add a course or change accounts and watch subscribed views update. |

### D

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| Data Isolation | `CONCEPT: Data Isolation` | [src/context/Providers.jsx](../src/context/Providers.jsx#L15) · `UserWorkspace`<br>[src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx#L27) · `LearningProvider` | Changing the account ID changes this key and remounts private learning and cart state. | Switch accounts and compare their separate carts and libraries. |
| Date | `CONCEPT: Date` | [src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx#L50) · `LearningProvider / purchase`<br>[src/pages/Orders.jsx](../src/pages/Orders.jsx#L160) · `Receipt` | Record the purchase instant as an ISO timestamp that receipts can format later. | Purchase a course, complete a lesson and reload My Learning. |
| Declarative Navigation | `CONCEPT: Declarative Navigation` | [src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L87) · `AccountForm` | Render a redirect when the password reset page lacks an account handoff. | Edit or submit an account form and observe its feedback. |
| Default Export | `CONCEPT: Default Export` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L269) · `Catalogue` | Make Catalogue the page imported by App for both public catalogue routes. | Change a catalogue control and inspect the results and URL. |
| Default Import | `CONCEPT: Default Import` | [src/main.jsx](../src/main.jsx#L8) · `module scope` | Providers is the default export of the provider composition module. | Reload the catalogue and follow the React root in DevTools. |
| Default Parameter Values | `CONCEPT: Default Parameter Values` | [src/services/storage.js](../src/services/storage.js#L1) · `read`<br>[src/components/Common.jsx](../src/components/Common.jsx#L10) · `Empty`<br>[src/pages/Orders.jsx](../src/pages/Orders.jsx#L30) · `Basket` | Default to persistent storage when the caller does not pass a tab-specific store. | Refresh a session or inspect its LearnHub keys in Application storage. |
| Derived Cart Total | `CONCEPT: Derived Cart Total` | [src/context/CartProvider.jsx](../src/context/CartProvider.jsx#L32) · `CartProvider` | Sum currently eligible items on each render without storing a second total. | Add HTML and CSS and inspect the header count and ₹698 cart total. |
| Derived State | `CONCEPT: Derived State` | [src/context/CartProvider.jsx](../src/context/CartProvider.jsx#L27) · `CartProvider`<br>[src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx#L30) · `LearningProvider` | Resolve saved IDs to courses that still exist and are not yet owned. | Add HTML and CSS and inspect the header count and ₹698 cart total. |
| Dispatch | `CONCEPT: Dispatch` | [src/context/CartProvider.jsx](../src/context/CartProvider.jsx#L43) · `CartProvider` | Send the validated course ID to the add branch of cartReducer. | Add HTML and CSS and inspect the header count and ₹698 cart total. |
| DOM Interaction | `CONCEPT: DOM Interaction` | [src/components/Common.jsx](../src/components/Common.jsx#L66) · `Confirm`<br>[src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L91) · `SearchBar` | Open the mounted HTML dialog using the browser's showModal method. | Open Clear cart, then cancel or confirm. |
| DOM Reference | `CONCEPT: DOM Reference` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L64) · `SearchBar` | React fills input.current with the mounted search field for imperative focus. | Type a topic, clear it and continue typing. |
| Duplicate Prevention | `CONCEPT: Duplicate Prevention` | [src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx#L77) · `LearningProvider / complete`<br>[src/reducers/cartReducer.js](../src/reducers/cartReducer.js#L10) · `cartReducer`<br>[src/pages/Orders.jsx](../src/pages/Orders.jsx#L49) · `Basket` | Return the previous progress unchanged when this lesson has already been counted. | Purchase a course, complete a lesson and reload My Learning. |
| Dynamic Routes | `CONCEPT: Dynamic Routes` | [src/App.jsx](../src/App.jsx#L58) · `App` | The courseId segment selects the course shown on the details page. | Navigate between the catalogue, a private course and the admin page. |

### E

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| Effect Cleanup | `CONCEPT: Effect Cleanup` | [src/context/Providers.jsx](../src/context/Providers.jsx#L37) · `Providers`<br>[src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx#L50) · `CatalogueProvider` | Cancel the previous notice's timer before starting another. | Switch accounts and compare their separate carts and libraries. |
| Effect Dependencies | `CONCEPT: Effect Dependencies` | [src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx#L20) · `CatalogueProvider`<br>[eslint.config.js](../eslint.config.js#L25) · `ESLint flat config` | Changing attempt reruns the catalogue effect after cleaning up the previous request. | Block courses.json, refresh, unblock it and select Try again. |
| Empty State | `CONCEPT: Empty State` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L423) · `Catalogue`<br>[src/pages/Orders.jsx](../src/pages/Orders.jsx#L75) · `Basket` | Show reset guidance when no course matches the current filters. | Change a catalogue control and inspect the results and URL. |
| Error Boundary | `CONCEPT: Error Boundary` | [src/main.jsx](../src/main.jsx#L14) · `ErrorBoundary` | This class renders recovery UI if rendering a descendant throws. | Inspect the fallback render branch in DevTools or source; ordinary successful navigation leaves it dormant. |
| Error Handling | `CONCEPT: Error Handling` | [src/services/storage.js](../src/services/storage.js#L20) · `read` | Recover from unreadable storage or invalid JSON using this record's safe default. | Refresh a session or inspect its LearnHub keys in Application storage. |
| Error State | `CONCEPT: Error State` | [src/components/Common.jsx](../src/components/Common.jsx#L48) · `DataGate` | Replace the content with the request failure and a retry button. | Block the JSON request, reload and use Retry after unblocking. |
| ES Modules | `CONCEPT: ES Modules` | [src/main.jsx](../src/main.jsx#L1) · `module scope` | Import React's development checks and class base into the browser entry module. | Reload the catalogue and follow the React root in DevTools. |
| Event Handling | `CONCEPT: Event Handling` | [src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L36) · `PasswordField` | Toggle visibility without submitting the containing form. | Toggle Show password and compare it with the confirmation field. |

### F

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| Fetch API | `CONCEPT: Fetch API` | [src/services/courseService.js](../src/services/courseService.js#L8) · `fetchCourses` | Request the course file from the site's base URL using the browser's native fetch. | Inspect courses.json in the Network panel as the catalogue loads. |
| Filtering | `CONCEPT: Filtering` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L314) · `Catalogue` | Narrow the searched list to the chosen category and difficulty. | Change a catalogue control and inspect the results and URL. |
| finally | `CONCEPT: finally` | [src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx#L43) · `CatalogueProvider`<br>[src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L160) · `AccountForm`<br>[scripts/browser-check.mjs](../scripts/browser-check.mjs#L367) · `browser journey` | Run the pending-state cleanup on both success and failure. | Block courses.json, refresh, unblock it and select Try again. |
| Form Submission | `CONCEPT: Form Submission` | [src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L112) · `AccountForm` | Handle registration, sign-in and profile edits inside the mounted page. | Edit or submit an account form and observe its feedback. |
| Form Validation | `CONCEPT: Form Validation` | [src/services/authService.js](../src/services/authService.js#L34) · `validateIdentity`<br>[src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L121) · `AccountForm` | Check identity format and uniqueness for registration and profile editing. | Try a wrong password, then sign in with a demo account. |
| Function Declaration | `CONCEPT: Function Declaration` | [src/services/authService.js](../src/services/authService.js#L1) · `findAccount` | Give account lookup a name that login, reset and duplicate checks can reuse. | Try a wrong password, then sign in with a demo account. |
| Functional Component | `CONCEPT: Functional Component` | [src/components/Common.jsx](../src/components/Common.jsx#L28) · `DataGate` | DataGate chooses which UI to return from the shared catalogue request state. | Block the JSON request, reload and use Retry after unblocking. |
| Functional State Update | `CONCEPT: Functional State Update` | [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L73) · `AuthProvider / register`<br>[src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx#L57) · `CatalogueProvider`<br>[src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx#L73) · `LearningProvider / complete` | Append the new account to the latest users array supplied by React. | Register a fictional account and inspect its student profile. |

### H

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| Higher-Order Function | `CONCEPT: Higher-Order Function` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L333) · `Catalogue` | Pass sort a comparison function that determines the title order. | Change a catalogue control and inspect the results and URL. |
| HTML Entry Point | `CONCEPT: HTML Entry Point` | [index.html](../index.html#L4) · `#root` | The browser starts here and supplies the root DOM element. | Reload with Network open and follow the document and module requests. |
| HTTP GET Request | `CONCEPT: HTTP GET Request` | [src/services/courseService.js](../src/services/courseService.js#L4) · `fetchCourses` | With no method override, fetch requests the static courses.json resource using GET. | Inspect courses.json in the Network panel as the catalogue loads. |
| HTTP Response | `CONCEPT: HTTP Response` | [src/services/courseService.js](../src/services/courseService.js#L6) · `fetchCourses` | Await the browser's Response object before reading its status or body. | Inspect courses.json in the Network panel as the catalogue loads. |

### I

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| Immutable Array Update | `CONCEPT: Immutable Array Update` | [src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx#L56) · `LearningProvider / purchase` | Append the order to a new history array and preserve previous receipts. | Purchase a course, complete a lesson and reload My Learning. |
| Immutable Object Update | `CONCEPT: Immutable Object Update` | [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L86) · `AuthProvider / updateProfile`<br>[src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L104) · `AccountForm` | Copy the account before replacing its editable fields, retaining its ID and role. | Edit your username and inspect the preserved role and library. |
| Intl.NumberFormat | `CONCEPT: Intl.NumberFormat` | [src/utils/format.js](../src/utils/format.js#L1) · `currency` | Configure Indian rupee formatting once for prices and receipt totals. | Inspect prices in the cart or completion percentages in My Learning. |

### J

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| JavaScript Module Entry Point | `CONCEPT: JavaScript Module Entry Point` | [index.html](../index.html#L7) · `module script` | Load main.jsx and its module imports. | Reload with Network open and follow the document and module requests. |
| JSON Parsing | `CONCEPT: JSON Parsing` | [src/services/courseService.js](../src/services/courseService.js#L17) · `fetchCourses` | Await the response body's JSON decoder before validating the catalogue shape. | Inspect courses.json in the Network panel as the catalogue loads. |
| JSON.parse() | `CONCEPT: JSON.parse()` | [src/services/storage.js](../src/services/storage.js#L5) · `read` | Decode the stored string before checking that its top-level shape matches the expected fallback. | Refresh a session or inspect its LearnHub keys in Application storage. |
| JSON.stringify() | `CONCEPT: JSON.stringify()` | [src/services/storage.js](../src/services/storage.js#L26) · `save` | Serialize the value because Web Storage stores strings. | Refresh a session or inspect its LearnHub keys in Application storage. |
| JSX | `CONCEPT: JSX` | [src/components/Technology.jsx](../src/components/Technology.jsx#L52) · `Technology`<br>[eslint.config.js](../eslint.config.js#L14) · `ESLint flat config` | Render the chosen component as an icon hidden from assistive technology. | Inspect the different technology icons on course cards. |

### K

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| Keyboard Focus | `CONCEPT: Keyboard Focus` | [src/components/Layout.jsx](../src/components/Layout.jsx#L55) · `Layout`<br>[src/index.css](../src/index.css#L94) · `:focus-visible` | Keyboard users can follow this skip link to bypass the menu. | Navigate between pages and compare the signed-in header and its cart count. |

### L

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| Layout Rendering | `CONCEPT: Layout Rendering` | [src/components/Layout.jsx](../src/components/Layout.jsx#L19) · `Layout` | Render the shared header, matched page and footer for the current URL. | Navigate between pages and compare the signed-in header and its cart count. |
| Lazy State Initialization | `CONCEPT: Lazy State Initialization` | [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L17) · `AuthProvider`<br>[src/pages/Learning.jsx](../src/pages/Learning.jsx#L143) · `LessonPage` | Passing a reader function defers the browser storage read until initialization. | Sign in, refresh the page and compare the active account. |
| Learning Progress | `CONCEPT: Learning Progress` | [src/utils/format.js](../src/utils/format.js#L22) · `progressFor`<br>[src/pages/Learning.jsx](../src/pages/Learning.jsx#L181) · `LessonPage` | Express the count of valid completed lessons as a rounded percentage. | Complete one of three lessons and inspect the 33% progress. |
| Lifting State Up | `CONCEPT: Lifting State Up` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L283) · `Catalogue` | Keep URL updates in Catalogue so controls share one selection. | Change a catalogue control and inspect the results and URL. |
| Link | `CONCEPT: Link` | [src/components/Layout.jsx](../src/components/Layout.jsx#L62) · `Layout` | Navigate home through browser history without reloading the document. | Navigate between pages and compare the signed-in header and its cart count. |
| List Rendering | `CONCEPT: List Rendering` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L407) · `Catalogue`<br>[src/pages/Learning.jsx](../src/pages/Learning.jsx#L162) · `LessonPage` | Render a card for each course on the current page. | Change a catalogue control and inspect the results and URL. |
| Loading State | `CONCEPT: Loading State` | [src/components/Common.jsx](../src/components/Common.jsx#L34) · `DataGate`<br>[src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx#L11) · `CatalogueProvider` | Render pending feedback before descendants attempt to read course records. | Block the JSON request, reload and use Retry after unblocking. |
| Local State | `CONCEPT: Local State` | [src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L19) · `PasswordField` | Toggling one password field leaves the other field's visibility independent. | Toggle Show password and compare it with the confirmation field. |
| localStorage | `CONCEPT: localStorage` | [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L43) · `AuthProvider / startSession`<br>[src/services/storage.js](../src/services/storage.js#L7) · `read` | Use persistent storage for a remembered sign-in. | Sign in, refresh the page and compare the active account. |
| Login | `CONCEPT: Login` | [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L52) · `AuthProvider / login` | Wait for the simulated credential check before creating a session. | Sign in, refresh the page and compare the active account. |
| Logout | `CONCEPT: Logout` | [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L109) · `AuthProvider / logout` | End the browser session and clear the visible account while retaining its records. | Sign out and inspect the cleared active session. |

### N

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| Named Export | `CONCEPT: Named Export` | [src/data/demoUsers.js](../src/data/demoUsers.js#L11) · `starterOrders`<br>[src/components/Common.jsx](../src/components/Common.jsx#L90) · `PageTitle` | Make the starter receipt available to the learning provider's initializer. | Open a fresh demo and inspect student1's starter library. |
| Named Import | `CONCEPT: Named Import` | [src/main.jsx](../src/main.jsx#L4) · `module scope` | The braces select createRoot from the React DOM client package. | Reload the catalogue and follow the React root in DevTools. |
| Navigate | `CONCEPT: Navigate` | [src/routes/ProtectedRoute.jsx](../src/routes/ProtectedRoute.jsx#L22) · `ProtectedRoute` | Returning this element replaces the current entry with the login page. | Open /cart while signed out and then sign in. |
| NavLink | `CONCEPT: NavLink` | [src/components/Layout.jsx](../src/components/Layout.jsx#L79) · `Layout` | Style the catalogue link when it matches the current location. | Navigate between pages and compare the signed-in header and its cart count. |
| Nested Routes | `CONCEPT: Nested Routes` | [src/App.jsx](../src/App.jsx#L27) · `App` | Every page below shares Layout and appears at its Outlet. | Navigate between the catalogue, a private course and the admin page. |
| Nullish Coalescing | `CONCEPT: Nullish Coalescing` | [src/utils/format.js](../src/utils/format.js#L16) · `progressFor`<br>[src/components/Technology.jsx](../src/components/Technology.jsx#L49) · `Technology` | Treat a course with no saved progress as having zero completed lessons. | Complete one of three lessons and inspect the 33% progress. |

### O

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| Object Destructuring | `CONCEPT: Object Destructuring` | [src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx#L38) · `LearningProvider / purchase` | Snapshot the ID, title and purchase-time price of each eligible course. | Purchase a course, complete a lesson and reload My Learning. |
| One-Way Data Flow | `CONCEPT: One-Way Data Flow` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L61) · `SearchBar` | SearchBar receives its value from Catalogue and reports edits through onSearchChange. | Type a topic, clear it and continue typing. |
| Optional Chaining | `CONCEPT: Optional Chaining` | [src/services/storage.js](../src/services/storage.js#L51) · `uniqueId` | Test for crypto and randomUUID before trying to call the method. | Refresh a session or inspect its LearnHub keys in Application storage. |
| Order Creation | `CONCEPT: Order Creation` | [src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx#L45) · `LearningProvider / purchase` | Create one receipt containing a unique ID, buyer, purchase time and price snapshots. | Purchase a course, complete a lesson and reload My Learning. |
| Outlet | `CONCEPT: Outlet` | [src/App.jsx](../src/App.jsx#L52) · `App`<br>[src/routes/ProtectedRoute.jsx](../src/routes/ProtectedRoute.jsx#L18) · `ProtectedRoute`<br>[src/components/Layout.jsx](../src/components/Layout.jsx#L133) · `Layout` | Render the next private match once DataGate has loaded the catalogue. | Navigate between the catalogue, a private course and the admin page. |

### P

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| Page Not Found | `CONCEPT: Page Not Found` | [src/App.jsx](../src/App.jsx#L96) · `App` | Show the reusable empty state with a way back to the catalogue. | Navigate between the catalogue, a private course and the admin page. |
| Pagination | `CONCEPT: Pagination` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L348) · `Catalogue` | Calculate how many pages the filtered results require for the selected size. | Change a catalogue control and inspect the results and URL. |
| Parent-to-Child Communication | `CONCEPT: Parent-to-Child Communication` | [src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L212) · `AccountForm`<br>[src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L141) · `Filters`, `CourseCard`, `Catalogue`<br>[src/pages/Orders.jsx](../src/pages/Orders.jsx#L84) · `Basket` | Supply PasswordField with the current password and its named update handler. | Edit or submit an account form and observe its feedback. |
| Persistent State | `CONCEPT: Persistent State` | [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L33) · `AuthProvider` | Save the updated account records for the next visit on this origin. | Sign in, refresh the page and compare the active account. |
| Preserving Requested Route | `CONCEPT: Preserving Requested Route` | [src/routes/ProtectedRoute.jsx](../src/routes/ProtectedRoute.jsx#L27) · `ProtectedRoute` | Carry pathname, search and hash in navigation state for the return trip. | Open /cart while signed out and then sign in. |
| preventDefault() | `CONCEPT: preventDefault()` | [src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L110) · `AccountForm` | Keep control of validation and navigation instead of letting the browser submit a document. | Edit or submit an account form and observe its feedback. |
| Programmatic Navigation | `CONCEPT: Programmatic Navigation` | [src/components/Layout.jsx](../src/components/Layout.jsx#L47) · `Layout`<br>[src/pages/Orders.jsx](../src/pages/Orders.jsx#L59) · `Basket` | Replace the private page with the public catalogue after logging out. | Navigate between pages and compare the signed-in header and its cart count. |
| Promise | `CONCEPT: Promise` | [src/services/authService.js](../src/services/authService.js#L18) · `authenticate`<br>[scripts/browser-check.mjs](../scripts/browser-check.mjs#L68) · `send` | Return an eventual account or error that AuthProvider can await. | Try a wrong password, then sign in with a demo account. |
| Promise Rejection | `CONCEPT: Promise Rejection` | [src/services/authService.js](../src/services/authService.js#L28) · `authenticate` | Reject with an error that the form can display and retry. | Try a wrong password, then sign in with a demo account. |
| Promise Resolution | `CONCEPT: Promise Resolution` | [src/services/authService.js](../src/services/authService.js#L25) · `authenticate` | Resolve with the matching account only when its password matches too. | Try a wrong password, then sign in with a demo account. |
| Props | `CONCEPT: Props` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L191) · `CourseCard`, `Catalogue`<br>[src/pages/Orders.jsx](../src/pages/Orders.jsx#L193) · `Success` | CourseCard receives course data, its display number, ownership and progress from Catalogue. | Change a catalogue control and inspect the results and URL. |
| Props Destructuring | `CONCEPT: Props Destructuring` | [src/components/Technology.jsx](../src/components/Technology.jsx#L46) · `Technology`<br>[src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L8) · `PasswordField`<br>[src/pages/Orders.jsx](../src/pages/Orders.jsx#L8) · `ItemRow` | Read the course supplied by a card or detail page from the props object. | Inspect the different technology icons on course cards. |
| Protected Route | `CONCEPT: Protected Route` | [src/App.jsx](../src/App.jsx#L46) · `App`<br>[src/routes/ProtectedRoute.jsx](../src/routes/ProtectedRoute.jsx#L4) · `ProtectedRoute` | The authentication guard runs before any private child page can render. | Navigate between the catalogue, a private course and the admin page. |
| Provider Nesting | `CONCEPT: Provider Nesting` | [src/context/Providers.jsx](../src/context/Providers.jsx#L20) · `UserWorkspace` | Cart can read LearningContext because its provider sits inside LearningProvider. | Switch accounts and compare their separate carts and libraries. |
| Provider Value | `CONCEPT: Provider Value` | [src/context/Providers.jsx](../src/context/Providers.jsx#L44) · `Providers`<br>[src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L137) · `AuthProvider` | The supplied callback replaces the current notice with the caller's message. | Switch accounts and compare their separate carts and libraries. |
| Purchase Validation | `CONCEPT: Purchase Validation` | [src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx#L41) · `LearningProvider / purchase` | Require an authenticated buyer and at least one eligible course before recording an order. | Purchase a course, complete a lesson and reload My Learning. |
| Purchased Course Access | `CONCEPT: Purchased Course Access` | [src/routes/PurchasedCourseRoute.jsx](../src/routes/PurchasedCourseRoute.jsx#L29) · `PurchasedCourseRoute`<br>[src/pages/Learning.jsx](../src/pages/Learning.jsx#L45) · `CourseDetails` | Render the lesson route after both existence and ownership checks pass. | Open a lesson URL before and after purchasing its course. |
| Purchased Course Authorization | `CONCEPT: Purchased Course Authorization` | [src/routes/PurchasedCourseRoute.jsx](../src/routes/PurchasedCourseRoute.jsx#L17) · `PurchasedCourseRoute` | Require this particular course to have been purchased before rendering lessons. | Open a lesson URL before and after purchasing its course. |

### Q

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| Query Parameters | `CONCEPT: Query Parameters` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L286) · `Catalogue` | Copy current URL parameters so changing one control preserves the others. | Change a catalogue control and inspect the results and URL. |

### R

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| React Fragment | `CONCEPT: React Fragment` | [src/components/Layout.jsx](../src/components/Layout.jsx#L52) · `Layout` | Group the navigation, main region and footer without adding a wrapper element. | Navigate between pages and compare the signed-in header and its cart count. |
| React Keys | `CONCEPT: React Keys` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L410) · `Catalogue`<br>[src/pages/Admin.jsx](../src/pages/Admin.jsx#L55) · `Admin` | Use the course ID so React can recognize the same card when sorting or filtering. | Change a catalogue control and inspect the results and URL. |
| React Re-rendering | `CONCEPT: React Re-rendering` | [src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx#L36) · `CatalogueProvider` | Setting the resolved courses changes the provider value and refreshes subscribed views. | Block courses.json, refresh, unblock it and select Try again. |
| React.lazy | `CONCEPT: React.lazy` | [src/App.jsx](../src/App.jsx#L13) · `Admin` | Defer downloading the admin page until the dashboard route renders. | Navigate between the catalogue, a private course and the admin page. |
| Redirect | `CONCEPT: Redirect` | [src/routes/PurchasedCourseRoute.jsx](../src/routes/PurchasedCourseRoute.jsx#L21) · `PurchasedCourseRoute` | Send the learner to the course details with a purchase explanation. | Open a lesson URL before and after purchasing its course. |
| Reducer | `CONCEPT: Reducer` | [src/reducers/cartReducer.js](../src/reducers/cartReducer.js#L1) · `cartReducer` | Compute the next array of item IDs solely from its previous value and the dispatched action. | Add an item, remove it and refresh the cart. |
| Remember Me | `CONCEPT: Remember Me` | [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L41) · `AuthProvider / startSession`<br>[src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L234) · `AccountForm` | A checked preference stores the session across browser restarts; otherwise it stays in the tab. | Sign in, refresh the page and compare the active account. |
| Request Cancellation | `CONCEPT: Request Cancellation` | [src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx#L25) · `CatalogueProvider` | Create a signal for this particular catalogue request. | Block courses.json, refresh, unblock it and select Try again. |
| Resource Ownership | `CONCEPT: Resource Ownership` | [src/routes/PurchasedCourseRoute.jsx](../src/routes/PurchasedCourseRoute.jsx#L15) · `PurchasedCourseRoute`<br>[src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx#L66) · `LearningProvider / complete`<br>[src/pages/Orders.jsx](../src/pages/Orders.jsx#L181) · `Success` | The signed-in user's order-derived set determines access, including for admins. | Open a lesson URL before and after purchasing its course. |
| Response Status Validation | `CONCEPT: Response Status Validation` | [src/services/courseService.js](../src/services/courseService.js#L13) · `fetchCourses` | Reject unsuccessful HTTP statuses explicitly because fetch can resolve even for a 404. | Inspect courses.json in the Network panel as the catalogue loads. |
| Responsive Design | `CONCEPT: Responsive Design` | [src/index.css](../src/index.css#L951) · `@media (max-width: 900px)`, `@media (max-width: 680px)` | Switch to two card columns and collapsible navigation at this breakpoint. | Resize the catalogue or navigate its controls with Tab. |
| Restoring Requested Route | `CONCEPT: Restoring Requested Route` | [src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L60) · `AccountForm` | Accept a local return path from navigation state and otherwise choose the catalogue. | Edit or submit an account form and observe its feedback. |
| Role-Based Access Control (RBAC) | `CONCEPT: Role-Based Access Control (RBAC)` | [src/routes/RoleBasedRoute.jsx](../src/routes/RoleBasedRoute.jsx#L8) · `RoleBasedRoute`<br>[src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L121) · `AuthProvider / resetDemo`<br>[src/components/Layout.jsx](../src/components/Layout.jsx#L98) · `Layout` | Check the current role against this route's allowlist; this browser-only check illustrates authorization. | Visit /admin as student2, then as admin. |
| Role-Based Navigation | `CONCEPT: Role-Based Navigation` | [src/components/Layout.jsx](../src/components/Layout.jsx#L96) · `Layout` | Show the admin destination only when this signed-in account has the admin role. | Navigate between pages and compare the signed-in header and its cart count. |
| Role-Based Route | `CONCEPT: Role-Based Route` | [src/App.jsx](../src/App.jsx#L70) · `App` | Supply the allowed admin role to the shared role guard. | Navigate between the catalogue, a private course and the admin page. |
| Role-Based Route Protection | `CONCEPT: Role-Based Route Protection` | [src/routes/RoleBasedRoute.jsx](../src/routes/RoleBasedRoute.jsx#L4) · `RoleBasedRoute` | Use the roles supplied by the parent route to guard its dashboard child. | Visit /admin as student2, then as admin. |
| Root Component | `CONCEPT: Root Component` | [src/App.jsx](../src/App.jsx#L16) · `App` | App defines the page tree mounted inside the router and providers. | Navigate between the catalogue, a private course and the admin page. |
| root.render | `CONCEPT: root.render` | [src/main.jsx](../src/main.jsx#L34) · `createRoot / render` | Schedule the router, providers and page tree on the newly created root. | Reload the catalogue and follow the React root in DevTools. |
| Route | `CONCEPT: Route` | [src/App.jsx](../src/App.jsx#L30) · `App` | The index route renders Catalogue at the parent URL. | Navigate between the catalogue, a private course and the admin page. |
| Route Matching | `CONCEPT: Route Matching` | [src/App.jsx](../src/App.jsx#L22) · `App` | The current pathname determines which layout and nested pages render. | Navigate between the catalogue, a private course and the admin page. |
| Route Parameters | `CONCEPT: Route Parameters` | [src/pages/Learning.jsx](../src/pages/Learning.jsx#L10) · `CourseDetails` | Read the course ID embedded in the details URL. | Open a course and follow progress into My Learning. |
| Router Initialization | `CONCEPT: Router Initialization` | [src/main.jsx](../src/main.jsx#L41) · `createRoot / render` | Read browser history inside the configured base path before matching pages. | Reload the catalogue and follow the React root in DevTools. |
| Routes | `CONCEPT: Routes` | [src/App.jsx](../src/App.jsx#L20) · `App` | Select the matching branch from the route definitions below. | Navigate between the catalogue, a private course and the admin page. |
| Rules of Hooks | `CONCEPT: Rules of Hooks` | [eslint.config.js](../eslint.config.js#L22) · `ESLint flat config` | Flag Hooks used conditionally or outside components and custom Hooks. | Run npm run lint to inspect the source checks used for the UI. |

### S

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| Search | `CONCEPT: Search` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L296) · `Catalogue` | Normalize the query before matching it against the whole catalogue. | Change a catalogue control and inspect the results and URL. |
| Semantic HTML | `CONCEPT: Semantic HTML` | [src/components/Layout.jsx](../src/components/Layout.jsx#L130) · `Layout` | Mark the changing page content as the main landmark and skip-link target. | Navigate between pages and compare the signed-in header and its cart count. |
| Session Cleanup | `CONCEPT: Session Cleanup` | [src/services/storage.js](../src/services/storage.js#L40) · `endSession` | Visit both storage locations so logout cannot leave a remembered login active. | Sign out and inspect both storage locations. |
| Session Persistence | `CONCEPT: Session Persistence` | [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L37) · `AuthProvider / startSession` | Start each new session by selecting one storage location for its stable account ID. | Sign in, refresh the page and compare the active account. |
| Session Restoration | `CONCEPT: Session Restoration` | [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L24) · `AuthProvider`<br>[src/services/storage.js](../src/services/storage.js#L33) · `sessionId` | Pass sessionId as the initializer so refreshing can recover the same account. | Sign in, refresh the page and compare the active account. |
| sessionStorage | `CONCEPT: sessionStorage` | [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L45) · `AuthProvider / startSession`<br>[src/services/storage.js](../src/services/storage.js#L35) · `sessionId`<br>[src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L83) · `AccountForm` | Use tab-scoped storage for an ordinary sign-in. | Sign in, refresh the page and compare the active account. |
| setTimeout | `CONCEPT: setTimeout` | [src/context/Providers.jsx](../src/context/Providers.jsx#L34) · `Providers`<br>[src/services/authService.js](../src/services/authService.js#L21) · `authenticate` | Clear this toast after 3.2 seconds. | Switch accounts and compare their separate carts and libraries. |
| Shared Layout | `CONCEPT: Shared Layout` | [src/components/Layout.jsx](../src/components/Layout.jsx#L135) · `Layout` | Keep navigation and footer in place while React Router replaces this page region. | Navigate between pages and compare the signed-in header and its cart count. |
| Shared State | `CONCEPT: Shared State` | [src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx#L64) · `CatalogueProvider`<br>[src/pages/Orders.jsx](../src/pages/Orders.jsx#L33) · `Basket` | One provider owns the fetched data and request feedback used by all course views. | Block courses.json, refresh, unblock it and select Try again. |
| Short-Circuit Evaluation | `CONCEPT: Short-Circuit Evaluation` | [src/pages/Orders.jsx](../src/pages/Orders.jsx#L15) · `ItemRow` | Only show the remove control when a parent supplied a removal action. | Add a course, confirm checkout and inspect its receipt. |
| Sibling Communication | `CONCEPT: Sibling Communication` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L291) · `Catalogue` | Reset pagination when a sibling search, filter, sort or size control changes. | Change a catalogue control and inspect the results and URL. |
| Simulated API Request | `CONCEPT: Simulated API Request` | [src/services/authService.js](../src/services/authService.js#L15) · `authenticate` | Check fictional local accounts after a timer delay without sending an HTTP request. | Try a wrong password, then sign in with a demo account. |
| Simulated Payment | `CONCEPT: Simulated Payment` | [src/pages/Orders.jsx](../src/pages/Orders.jsx#L55) · `Basket` | Create a local order from eligible cart items when the learner confirms. | Add a course, confirm checkout and inspect its receipt. |
| Sorting | `CONCEPT: Sorting` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L342) · `Catalogue` | Use the signed price difference to choose ascending or descending order. | Change a catalogue control and inspect the results and URL. |
| Spread Operator | `CONCEPT: Spread Operator` | [src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx#L81) · `LearningProvider / complete`<br>[src/pages/Orders.jsx](../src/pages/Orders.jsx#L211) · `Orders` | Copy the progress object and extend only this course's completed lesson list. | Purchase a course, complete a lesson and reload My Learning. |
| Stale Response Handling | `CONCEPT: Stale Response Handling` | [src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx#L40) · `CatalogueProvider` | Ignore failures from a request that this effect has already cancelled. | Block courses.json, refresh, unblock it and select Try again. |
| State Immutability | `CONCEPT: State Immutability` | [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L81) · `AuthProvider / updateProfile` | Create a replacement array on profile edit while preserving unaffected account records. | Edit your username and inspect the preserved role and library. |
| State Initialization | `CONCEPT: State Initialization` | [src/context/CartProvider.jsx](../src/context/CartProvider.jsx#L18) · `CartProvider` | Read previously saved IDs or initialize an empty cart for this storage key. | Add HTML and CSS and inspect the header count and ₹698 cart total. |
| Storage Cleanup | `CONCEPT: Storage Cleanup` | [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L105) · `AuthProvider / resetPassword`, `AuthProvider / resetDemo`<br>[src/services/storage.js](../src/services/storage.js#L43) · `endSession` | Consume the tab's reset handoff after updating the demo password. | Complete the local forgot-password flow in the same tab. |
| Storage Initialization | `CONCEPT: Storage Initialization` | [src/services/storage.js](../src/services/storage.js#L10) · `read` | Use the caller's seed value for missing records or incompatible top-level data. | Refresh a session or inspect its LearnHub keys in Application storage. |
| Storage Persistence | `CONCEPT: Storage Persistence` | [src/services/storage.js](../src/services/storage.js#L28) · `save` | Write the serialized record to the selected store under LearnHub's prefix. | Refresh a session or inspect its LearnHub keys in Application storage. |
| StrictMode | `CONCEPT: StrictMode` | [src/main.jsx](../src/main.jsx#L37) · `createRoot / render` | Repeat development renders and effect setup/cleanup to reveal impure work. | Reload the catalogue and follow the React root in DevTools. |
| String.includes() | `CONCEPT: String.includes()` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L310) · `Catalogue` | Test whether the normalized course text contains the search phrase. | Change a catalogue control and inspect the results and URL. |
| Suspense | `CONCEPT: Suspense` | [src/App.jsx](../src/App.jsx#L76) · `App` | Display a loading message while the lazy admin module is pending. | Navigate between the catalogue, a private course and the admin page. |
| Synthetic Events | `CONCEPT: Synthetic Events` | [src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L102) · `AccountForm` | Read the edited input's value from React's change event. | Edit or submit an account form and observe its feedback. |

### T

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| Tailwind CSS Utility Classes | `CONCEPT: Tailwind CSS Utility Classes` | [src/components/Common.jsx](../src/components/Common.jsx#L38) · `DataGate` | Align the indicator and message with flex layout, centered items and a gap. | Block the JSON request, reload and use Retry after unblocking. |
| Template Literals | `CONCEPT: Template Literals` | [scripts/browser-check.mjs](../scripts/browser-check.mjs#L182) · `browser journey` | Use a multiline JavaScript string to exercise the catalogue search field in Chrome. | Run the optional Chrome journey script after building. |
| Ternary Operator | `CONCEPT: Ternary Operator` | [src/utils/format.js](../src/utils/format.js#L28) · `learningAction` | Choose Continue or Start for a course that is not yet complete. | Inspect prices in the cart or completion percentages in My Learning. |
| try/catch | `CONCEPT: try/catch` | [src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L118) · `AccountForm` | Show a service or validation error on the form so the learner can correct it. | Edit or submit an account form and observe its feedback. |
| try/catch/finally | `CONCEPT: try/catch/finally` | [src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx#L31) · `CatalogueProvider` | Handle fetch failures and finish loading after the current request settles. | Block courses.json, refresh, unblock it and select Try again. |

### U

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| useContext | `CONCEPT: useContext` | [src/context/hooks.js](../src/context/hooks.js#L22) · `useAuth`, `useLearning`, `useCart`, `useCatalogue`, `useNotice`<br>[src/components/Layout.jsx](../src/components/Layout.jsx#L27) · `Layout` | Read AuthProvider's current account and actions for this caller. | Add a course or change accounts and watch subscribed views update. |
| useEffect | `CONCEPT: useEffect` | [src/context/Providers.jsx](../src/context/Providers.jsx#L30) · `Providers`<br>[src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L30) · `AuthProvider`<br>[src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx#L22) · `CatalogueProvider`<br>[src/context/CartProvider.jsx](../src/context/CartProvider.jsx#L22) · `CartProvider`<br>[src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx#L17) · `LearningProvider`<br>[src/components/Layout.jsx](../src/components/Layout.jsx#L39) · `Layout` | Start a dismissal timer when notice changes and clean it up on replacement or unmount. | Switch accounts and compare their separate carts and libraries. |
| useLocation | `CONCEPT: useLocation` | [src/routes/ProtectedRoute.jsx](../src/routes/ProtectedRoute.jsx#L10) · `ProtectedRoute`<br>[src/components/Layout.jsx](../src/components/Layout.jsx#L36) · `Layout`<br>[src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L57) · `AccountForm`<br>[src/pages/Learning.jsx](../src/pages/Learning.jsx#L13) · `CourseDetails` | Capture the private URL that the visitor tried to open. | Open /cart while signed out and then sign in. |
| useNavigate | `CONCEPT: useNavigate` | [src/components/Layout.jsx](../src/components/Layout.jsx#L33) · `Layout` | Get the router's navigation function for the post-logout redirect. | Navigate between pages and compare the signed-in header and its cart count. |
| useParams | `CONCEPT: useParams` | [src/routes/PurchasedCourseRoute.jsx](../src/routes/PurchasedCourseRoute.jsx#L6) · `PurchasedCourseRoute`<br>[src/pages/Learning.jsx](../src/pages/Learning.jsx#L134) · `LessonPage` | Read the requested lesson course ID from the matched route. | Open a lesson URL before and after purchasing its course. |
| User-Specific Cart | `CONCEPT: User-Specific Cart` | [src/context/CartProvider.jsx](../src/context/CartProvider.jsx#L10) · `CartProvider` | Use the stable account ID so a profile rename keeps the same saved cart. | Add HTML and CSS and inspect the header count and ₹698 cart total. |
| User-Specific State | `CONCEPT: User-Specific State` | [src/context/Providers.jsx](../src/context/Providers.jsx#L17) · `UserWorkspace`<br>[src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx#L11) · `LearningProvider` | Mount the learning and cart subtree for this particular account. | Switch accounts and compare their separate carts and libraries. |
| useReducer | `CONCEPT: useReducer` | [src/context/CartProvider.jsx](../src/context/CartProvider.jsx#L13) · `CartProvider`<br>[src/reducers/cartReducer.js](../src/reducers/cartReducer.js#L3) · `cartReducer` | Initialize cart IDs from this user's storage key and route changes through cartReducer. | Add HTML and CSS and inspect the header count and ₹698 cart total. |
| useRef | `CONCEPT: useRef` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L66) · `SearchBar`<br>[src/pages/Orders.jsx](../src/pages/Orders.jsx#L45) · `Basket` | Keep a reference to the search field so clearing the query can restore focus. | Type a topic, clear it and continue typing. |
| useSearchParams | `CONCEPT: useSearchParams` | [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L275) · `Catalogue`<br>[src/pages/Orders.jsx](../src/pages/Orders.jsx#L177) · `Success` | Read and update bookmarkable catalogue controls through React Router. | Change a catalogue control and inspect the results and URL. |
| useState | `CONCEPT: useState` | [src/context/Providers.jsx](../src/context/Providers.jsx#L27) · `Providers`<br>[src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx#L15) · `AuthProvider`<br>[src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx#L6) · `CatalogueProvider`<br>[src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx#L8) · `LearningProvider`<br>[src/components/Layout.jsx](../src/components/Layout.jsx#L30) · `Layout`<br>[src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx#L17) · `PasswordField`, `AccountForm`<br>[src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx#L278) · `Catalogue`<br>[src/pages/Learning.jsx](../src/pages/Learning.jsx#L141) · `LessonPage`<br>[src/pages/Orders.jsx](../src/pages/Orders.jsx#L39) · `Basket`<br>[src/pages/Admin.jsx](../src/pages/Admin.jsx#L11) · `Admin` | Hold the currently visible toast or null when the timer has cleared it. | Switch accounts and compare their separate carts and libraries. |

### V

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| Variable Declaration | `CONCEPT: Variable Declaration` | [src/services/authService.js](../src/services/authService.js#L4) · `findAccount`<br>[scripts/browser-check.mjs](../scripts/browser-check.mjs#L33) · `module scope` | Keep the normalized lookup key constant during this search. | Try a wrong password, then sign in with a demo account. |
| Vite Plugins | `CONCEPT: Vite Plugins` | [vite.config.js](../vite.config.js#L5) · `defineConfig` | Transform React JSX and compile Tailwind utilities when Vite serves or builds the app. | Run npm run dev and open the styled catalogue. |

### W

| Concept | Exact keyword | Source and symbol | What to look for | Try it |
|---|---|---|---|---|
| Wildcard Route | `CONCEPT: Wildcard Route` | [src/App.jsx](../src/App.jsx#L94) · `App` | Catch any URL that matches none of the defined pages. | Navigate between the catalogue, a private course and the admin page. |

## First trace

```text
index.html → main.jsx → StrictMode → ErrorBoundary → BrowserRouter
  → Providers (notices → Auth → Catalogue → Learning → Cart)
  → App → Routes → Layout → Outlet → page → child
  → user event → state update → render → DOM commit → effects
```

## Startup

The browser parses the initial HTML and requests its module. A root element must exist before React can mount. Older React setups often called their entry index.js. Vite commonly uses main.jsx. Follow the script URL to find the real entry in any project.

Find `module script` in [index.html](../index.html). Follow this expression in the surrounding function.

```jsx
<script type="module" src="/src/main.jsx"></script>
```

**Try it.** Open the catalogue with Network recording enabled.

**Common mistake and alternative.** Moving the root ID without changing the mount code breaks startup. A server-rendered application could hydrate HTML instead.

**Interview prompt.** Which file runs first? **Practice.** Trace the document, module and JSON requests in Network.

## Render and commit

createRoot connects a DOM node to React. root.render schedules a component tree. During render React calls functions and reconciles their element descriptions with its previous tree. During commit it updates the actual DOM. Passive effects run after commit. StrictMode repeats selected development calls and checks cleanup. The production build skips these development checks.

Find `createRoot / ErrorBoundary` in [src/main.jsx](../src/main.jsx). Follow this expression in the surrounding function.

```jsx
createRoot(document.getElementById('root')).render(
```

**Try it.** Refresh in development.

**Common mistake and alternative.** Side effects during render can run twice. Put event-driven writes in handlers and external synchronization in effects.

**Interview prompt.** Why might a fetch be aborted in development? **Practice.** Compare development Network activity with the production preview.

## Shared state

createContext supplies a channel for a value. CartProvider owns the reducer. Its Provider exposes items, total and actions to descendants. useCart calls useContext to read the nearest provider. Dispatch changes the array, the provider renders again and consumers receive its new value. A custom hook shares the subscription logic. The provider shares the actual state.

Find `useCart` in [src/context/hooks.js](../src/context/hooks.js). Follow this expression in the surrounding function.

```jsx
export const useCart = () => useContext(CartContext)
```

**Try it.** Add a course and watch the header count.

**Common mistake and alternative.** Creating separate providers for the cart and header creates independent stores. Use props for nearby children. Redux could centralize a larger application's state and tooling.

**Interview prompt.** How does the header know the cart changed? **Practice.** Trace the add action through CartProvider, cartReducer and Layout.

## Session isolation

Auth wraps Catalogue. UserWorkspace reads the authenticated account and keys LearningProvider by its stable ID. Learning wraps Cart so cart items can exclude purchased IDs. The router and layouts sit inside the providers. Changing the key discards the previous account's hook state before initializing the next account's state from storage.

Find `UserWorkspace` in [src/context/Providers.jsx](../src/context/Providers.jsx). Follow this expression in the surrounding function.

```jsx
<LearningProvider key={user?.id ?? 'visitor'}>
```

**Try it.** Log out and switch accounts.

**Common mistake and alternative.** Keying by username would unnecessarily remount after profile edits. An alternative is explicitly reloading all account state in a coordinated transition.

**Interview prompt.** What does changing a component key do? **Practice.** Edit a username and check the library before and after refresh.

## Catalogue request

An async function returns a Promise. fetch sends an actual GET to the local static server. Await unwraps the Response. An HTTP error can still resolve the fetch Promise, so check ok before awaiting response.json(). Parsing is also asynchronous. The caller handles a rejected request or invalid JSON and exposes retry.

Find `fetchCourses` in [src/services/courseService.js](../src/services/courseService.js). Follow this expression in the surrounding function.

```jsx
const response = await fetch(import.meta.env.BASE_URL + 'data/courses.json', { signal })
```

**Try it.** Open Network and inspect courses.json.

**Common mistake and alternative.** Importing JSON statically would skip this request. Ignoring response.ok can turn a server error document into a confusing parse failure.

**Interview prompt.** Why can a 404 resolve fetch? **Practice.** Block the JSON request, reload, unblock it and retry.

## Effects and async cleanup

The effect starts after commit on mount and when attempt changes. A new AbortController belongs to that run. Cleanup cancels the obsolete request. try stores the catalogue, catch records an active error, and finally stops loading for the active request. The retry button clears the error and increments attempt. An empty dependency array runs on mount with cleanup on unmount. Effects with changing dependencies clean up before the next setup.

Find `CatalogueProvider / load` in [src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx). Follow this expression in the surrounding function.

```jsx
return () => controller.abort()
```

**Try it.** Click Try again after a blocked request.

**Common mistake and alternative.** Putting courses in this effect's dependencies while setting courses inside it can create a loop. Derive filtered courses during rendering instead of mirroring them with an effect.

**Interview prompt.** When does cleanup run? **Practice.** Inspect a blocked request and a successful retry in the browser.

## Async sequencing

Await suspends the containing async function while other JavaScript and browser work can continue. Normal synchronous code completes on the current call stack. Awaited rejections enter catch. Finally also runs after success. Authentication awaits a timer-backed Promise. The catalogue awaits a network request.

Find `load` in [src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx). Follow this expression in the surrounding function.

```jsx
setCourses(await fetchCourses(controller.signal))
```

**Try it.** Watch loading change to course cards.

**Common mistake and alternative.** Wrapping an ordinary synchronous computation in an async function does not move CPU work to another thread. Promise chaining is an equivalent syntax.

**Interview prompt.** Which two different async operations does LearnHub demonstrate? **Practice.** Rewrite load using then, catch and finally on a practice branch.

## Login and registration

authenticate returns a pending Promise. The timer looks up a fictional account by normalized username or email and resolves the user or rejects an Error. AccountForm awaits login, displays feedback and restores the original destination. Registration validates uniqueness, password length, confirmation and terms. AuthProvider assigns student, generates a stable ID, appends the account and starts a tab session.

Find `authenticate` in [src/services/authService.js](../src/services/authService.js). Follow this expression in the surrounding function.

```jsx
else reject(new Error('Username, email or password is incorrect.'))
```

**Try it.** Try a wrong password, then the correct password.

**Common mistake and alternative.** A resolved error string would be treated as success unless each caller inspected it. A backend login could return an HTTP response and set a server-managed session.

**Interview prompt.** What makes a simulated Promise different from an HTTP request? **Practice.** Compare the Network panel during login and catalogue loading.

## Session restoration

AuthProvider calls useState(sessionId) with a lazy initializer. sessionId reads the tab session first and falls back to remembered local data. The account lookup and guard therefore agree on the first render. startSession clears both locations before saving one ID. Logout clears active sessions and the reset handoff, resets the ID, remounts the private providers and navigates to the catalogue.

Find `sessionId / endSession` in [src/services/storage.js](../src/services/storage.js). Follow this expression in the surrounding function.

```jsx
return read('session', '', sessionStorage) || read('session', '')
```

**Try it.** Sign in without Remember me and refresh a protected route.

**Common mistake and alternative.** Restoring only inside an effect could redirect an authenticated user before restoration. Storing an entire user object would duplicate mutable profile information.

**Interview prompt.** What survives tab refresh and browser restart? **Practice.** Compare both storage panels after checking and unchecking Remember me.

## Persistent records

Browser storage accepts strings. save namespaces a key and stringifies the value. read parses JSON and returns the provided default for missing, malformed or incompatible top-level data. Effects persist users, carts and progress when their dependencies change. Purchases snapshot item names and prices so later catalogue changes cannot rewrite receipts.

Find `read / save` in [src/services/storage.js](../src/services/storage.js). Follow this expression in the surrounding function.

```jsx
storage.setItem('learnhub_' + key, JSON.stringify(value))
```

**Try it.** Buy a course, refresh and revisit My Orders.

**Common mistake and alternative.** The string 'false' is truthy until parsed. Avoid storing derived totals or passwords for real accounts. A backend database could offer shared durable records.

**Interview prompt.** Why does a username edit preserve purchases? **Practice.** Inspect a receipt and find its stable userId.

## Cookie lab

The dashboard reads document.cookie and searches for the named preference. Set writes an expiry in seconds, Path=/ and SameSite=Lax. Delete writes the same name and path with zero lifetime. Each button rereads the value to show the browser's state.

Find `preference / hasPreference` in [src/services/storage.js](../src/services/storage.js). Follow this expression in the surrounding function.

```jsx
return document.cookie.split('; ').includes('learnhub_preference=compact')
```

**Try it.** Use Set, Read and Delete on the admin dashboard.

**Common mistake and alternative.** Deleting with a different path can leave the original cookie behind. JavaScript cannot create or read HttpOnly cookies. A server can issue them using Set-Cookie.

**Interview prompt.** Which storage mechanism may accompany an HTTP request? **Practice.** Inspect the cookie expiry and observe deletion in Application tools.

## Forms and local state

The form owns controlled values, visibility, pending status and error text. A change handler copies the field object and replaces one property. React calls the component again with the updated values. A synthetic submit event calls preventDefault to keep the document loaded. Native constraints check required, type and length. Cross-field checks happen before the service action.

Find `AccountForm / PasswordField` in [src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx). Follow this expression in the surrounding function.

```jsx
const [busy,setBusy] = useState(false)
```

**Try it.** Toggle Show password or try mismatching passwords.

**Common mistake and alternative.** Mutating fields directly may preserve the same object identity and skip a render. A ref-based uncontrolled field would let the DOM own the value instead.

**Interview prompt.** How do props and state differ? **Practice.** Add a live password-length hint using the existing field value.

## Catalogue pipeline

Catalogue owns query parameters. SearchBar, Filters and Pagination read current values from their parent and emit callbacks. Changing a control updates the URL and resets the page. Search includes titles, content descriptions, categories and lesson keywords. Category, difficulty, price and ownership filter the full result. Sorting uses the fresh filtered array. Slice selects only the current page. Keys use course IDs.

Find `Catalogue / Filters / Pagination` in [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx). Follow this expression in the surrounding function.

```jsx
const visible = found.slice((page - 1) * size, page * size)
```

**Try it.** Search, change page size and use Back.

**Common mistake and alternative.** Filtering after slice misses courses on other pages. Copy before sorting an original state array. Local useState is an alternative when a shareable URL is unnecessary.

**Interview prompt.** How do siblings communicate through their parent? **Practice.** Combine category and price, then copy the URL to another tab.

## Read-only props

A card receives a course, number, ownership flag and progress percentage. Destructuring names these inputs. It selects the details or learning URL from ownership. A child stays predictable when it treats parent data as read-only. Ordinary props keep this short connection visible.

Find `CourseCard` in [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx). Follow this expression in the surrounding function.

```jsx
const url = '/courses/' + course.id + (owned ? '/learn' : '')
```

**Try it.** Change category and observe the card details.

**Common mistake and alternative.** Writing course.title inside a card mutates shared data behind the parent. Intermediate components passing unused props repeatedly create prop drilling. Context can help with distant consumers.

**Interview prompt.** When should data travel as props? **Practice.** Find the parent that supplies every CourseCard input.

## Callback props

A DOM change produces a React change event. SearchBar reads target.value and calls the callback it received. The parent callback closes over update and changes the query. The next parent render sends the new value back to the input and recalculates matching cards.

Find `SearchBar` in [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx). Follow this expression in the surrounding function.

```jsx
onChange={e => onSearchChange(e.target.value)}
```

**Try it.** Type in the search box.

**Common mistake and alternative.** Calling the callback during render causes repeated updates. Pass a function to onChange. Sending the entire DOM event would couple the parent to the input implementation.

**Interview prompt.** Can a child directly assign parent state? **Practice.** Trace Clear search through the same callback.

## Imperative DOM access

React assigns the input DOM node to input.current after commit. Clear search changes the parent query and calls focus on that node. A ref retains identity between renders. Changing current alone does not schedule a render.

Find `SearchBar` in [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx). Follow this expression in the surrounding function.

```jsx
const input = useRef(null)
```

**Try it.** Click Clear search and continue typing.

**Common mistake and alternative.** Reading the node during initial render can find null. Use state for visible data and a ref for imperative handles.

**Interview prompt.** Why does focus use a ref? **Practice.** Confirm the focused element in DevTools after clearing.

## Login guard

The guard reads the restored user and current location. An authenticated parent route renders its Outlet. A visitor receives Navigate with replace and an internal return path in navigation state. AccountForm validates that path, logs in and calls navigate. Registration preserves the same destination.

Find `ProtectedRoute` in [src/routes/ProtectedRoute.jsx](../src/routes/ProtectedRoute.jsx). Follow this expression in the surrounding function.

```jsx
<Navigate
  replace
  to="/login"
  state={{ from: location.pathname + location.search + location.hash }}
/>
```

**Try it.** Open /cart as a visitor, then sign in.

**Common mistake and alternative.** Checking only a navigation link would leave direct URLs accessible. Replace avoids leaving a redirect-only entry in history. A real application must also authorize server requests.

**Interview prompt.** What happens when a user bookmarks checkout? **Practice.** Repeat the journey through Register instead of Log in.

## Role guard

ProtectedRoute checks identity first. RoleBasedRoute compares user.role with allowedRoles. Layout independently controls dashboard link visibility. The resetDemo action repeats the admin check before removing namespaced data and restoring seeds. Profile updates select editable fields explicitly.

Find `RoleBasedRoute / AuthProvider.resetDemo` in [src/routes/RoleBasedRoute.jsx](../src/routes/RoleBasedRoute.jsx). Follow this expression in the surrounding function.

```jsx
allowedRoles.includes(user?.role)
```

**Try it.** Visit /admin as student2 and admin.

**Common mistake and alternative.** Hiding a menu item alone cannot enforce a route. Accepting role from a registration form would allow escalation. These local checks illustrate application behavior; records remain editable in developer tools.

**Interview prompt.** How do authentication, authorization and RBAC differ? **Practice.** Compare the admin route and a paid React lesson under the same admin account.

## Cart transitions

CartProvider initializes IDs from the current user's key. add validates ownership and existence, then dispatches an action with an ID payload. The reducer's add branch checks for duplicates and returns a new array. remove filters, clear returns an empty array. The provider filters catalogue objects and reduces prices to a total. Context updates the header and cart together.

Find `cartReducer / CartProvider` in [src/reducers/cartReducer.js](../src/reducers/cartReducer.js). Follow this expression in the surrounding function.

```jsx
case 'add': return ids.includes(action.id) ? ids : [...ids, action.id]
```

**Try it.** Add HTML and CSS, remove one and refresh.

**Common mistake and alternative.** Mutating with push inside the reducer creates hidden side effects. Writing storage inside the reducer would undermine purity. useState is also reasonable for a single simple value.

**Interview prompt.** Why use a reducer for this cart? **Practice.** Sketch the previous state, action and next state for removing HTML.

## Orders and progress

Basket checks its synchronous ref lock and passes visible cart items to purchase. The action checks identity and eligible items, snapshots names and prices, creates an ID/date, saves the order, then returns its ID. Basket clears the cart and navigates. Success reads only an existing order belonging to this account. Purchased IDs derive from order items. complete saves a lesson ID once; progressFor calculates a percentage from valid IDs.

Find `LearningProvider / purchase / complete` in [src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx). Follow this expression in the surrounding function.

```jsx
const purchased = new Set(
  orders.flatMap((order) => order.items.map((item) => item.id)),
)
```

**Try it.** Buy an item, refresh the receipt, complete one lesson.

**Common mistake and alternative.** Creating orders during success-page rendering would repeat them on refresh. Storing a separate purchased flag risks disagreement. Production transactions belong on a server.

**Interview prompt.** What prevents a second payment on receipt refresh? **Practice.** Inspect the JSON after completing one lesson twice.

## Purchased lesson guard

The parent guards authentication and waits for catalogue data. useParams reads courseId. An unknown ID yields a not-found state. A known unpurchased course redirects to details with an explanation. An owned course renders the lesson Outlet. Both admin and student follow the same rule.

Find `PurchasedCourseRoute` in [src/routes/PurchasedCourseRoute.jsx](../src/routes/PurchasedCourseRoute.jsx). Follow this expression in the surrounding function.

```jsx
if (!courses.some(course => course.id === courseId)) return <Empty title="Course not found"/>
```

**Try it.** Open /courses/react/learn without buying React.

**Common mistake and alternative.** Using only a role check would give all students the same library. Hiding the link alone misses direct navigation.

**Interview prompt.** Why can an administrator be denied a lesson? **Practice.** Compare three URLs for a missing, purchased and unpurchased course.

## Route matching

BrowserRouter translates browser history into a location. Routes chooses a match. Link changes location, NavLink can style the active match, useNavigate moves after an action, and Navigate represents a redirect during render. Layout renders the child at Outlet. The wildcard handles unmatched URLs. Lazy loading defers the admin module and Suspense provides its loading UI.

Find `App / Layout` in [src/App.jsx](../src/App.jsx). Follow this expression in the surrounding function.

```jsx
const Admin = lazy(() => import('./pages/Admin'))
```

**Try it.** Use the catalogue, Back, Forward and an unknown path.

**Common mistake and alternative.** Using a plain anchor for internal page changes reloads the whole document. A production host needs an HTML fallback for deep links.

**Interview prompt.** How do route parameters differ from search parameters? **Practice.** Refresh a deep link in preview and inspect the document request.

## HTTP and asynchronous JavaScript reference

A request has a method, URL, headers and sometimes a body. A response has a status, headers and often a body. The catalogue GET has no request body. Its response body contains JSON. A network failure can reject fetch before any HTTP response exists. A rejected sign-in in this demo is an application decision inside a timer. Client-side checks improve feedback; a real server must independently validate input, identity, permission and price.

| Method | Typical backend operation | Example for discussion |
|---|---|---|
| GET | Read a resource | Read the catalogue |
| POST | Create or submit work | Submit a new order |
| PUT | Replace a resource | Replace a complete profile |
| PATCH | Update selected fields | Change the displayed username |
| DELETE | Remove a resource | Remove a saved cart entry |

Only the catalogue GET is implemented over HTTP. Example statuses include 200 success, 201 created, 204 success with no body, 400 invalid request, 401 authentication required, 403 permission denied, 404 missing resource and 500 unexpected server failure.

The following is a documentation-only Promise-chain equivalent of the catalogue request. The running app uses an async function with try/catch/finally.

```js
fetchCourses(controller.signal)
  .then(setCourses)
  .catch(problem => {
    if (!controller.signal.aborted) setError(problem.message)
  })
  .finally(() => {
    if (!controller.signal.aborted) setLoading(false)
  })
```

## Browser storage comparison

| Property | localStorage | sessionStorage | Cookies |
|---|---|---|---|
| Lifetime | Across sessions until cleared | Tab browsing session including refresh | Session or configured expiration |
| Access | Same-origin JavaScript | Same-origin JavaScript in the tab | Depends on domain, path and attributes; HttpOnly excludes JS |
| Sent with HTTP | No | No | Matching cookies may be sent |
| LearnHub example | Orders, cart, remembered ID | Temporary session ID and reset handoff | Admin preference |
| Sensitive credentials | Unsuitable | Unsuitable | Server security, transport and attributes matter |

## Read the JavaScript in context

| Pattern | Find it | What to notice |
|---|---|---|
| let, const, function declarations, arrow functions, modules | Catalogue.jsx, storage.js | A const binding can still refer to a mutable array. Exports and imports define module boundaries. |
| Objects, arrays, spread, destructuring | AccountForm.jsx, LearningProvider.jsx | Object spread preserves other fields. Destructuring selects item properties for a receipt. Rest syntax collects remaining properties or arguments and is an interview extension. |
| map, filter, find, some, includes | Catalogue.jsx, authService.js | map transforms, filter keeps matching entries, find returns the first match, some short-circuits, includes tests membership. every asks whether all entries pass and is a documentation-only comparison. |
| sort, slice, reduce | Catalogue.jsx, CartProvider.jsx | sort mutates its receiver; slice creates a page; reduce accumulates a numeric total from zero. |
| Closures and higher-order functions | Catalogue.jsx | A callback remembers update in the parent scope. filter is higher-order because it accepts a predicate. |
| Optional chaining, nullish coalescing, logical expressions | storage.js, LearningProvider.jsx | Missing properties can yield undefined. A nullish default preserves valid zero and empty-string values. |
| Date and Intl.NumberFormat | Orders.jsx, utils/format.js | Store an ISO instant and numeric prices. Format at the presentation boundary. |
| Strings and template literals | Catalogue.jsx, browser-check.mjs | Search normalizes case before includes. Template literals are an alternative to the string concatenation used for course URLs. |

## Components, markup and tooling

JSX is JavaScript syntax for describing elements. Curly braces evaluate expressions. A functional component receives props and returns a tree. A Fragment groups siblings without a wrapper DOM element. Default parameters supply missing props (see Empty and Basket). The children prop lets DataGate surround different content with the same loading behavior. A key identifies a sibling between renders. Keys based on stable IDs preserve the intended child during reordering.

React event handlers receive normalized event objects. Controlled fields take value/checked from React and update on change. Component lifecycle can be understood as mount, update and unmount; effects synchronize external resources across these stages. Hooks must run in consistent order inside components or custom Hooks. Shared hook logic alone does not share state between two component instances.

Grid arranges the catalogue sidebar and course cards. Flexbox arranges header links and card actions. Media queries adapt columns and reveal mobile controls. Semantic headings, labels, fieldsets, buttons, dialogs, visible focus and status regions support keyboard and assistive technology. Tailwind utilities and component CSS share one Vite stylesheet. CSS transitions give hover feedback.

npm resolves packages from package.json; the lockfile pins a reproducible dependency tree. Vite serves ES modules and refreshes components in development. The production build bundles optimized assets under dist. ESLint catches static errors and validates hook ordering/dependencies. A class error boundary handles unexpected descendant rendering errors. Service rejections still require ordinary try/catch.

## Documentation-only interview extensions

useMemo can cache an expensive computed value by dependencies. useCallback can retain a function identity for a memoized child. React.memo can skip a component render when its props compare equal. Profile before adding these to a small catalogue. Redux provides a separate store, actions and developer tooling. LearnHub uses a reducer for transitions and Context to distribute state. Server authentication, server authorization, HttpOnly session cookies and transactional payment handling require infrastructure beyond this local project.


The account and catalogue inputs are controlled. The search input ref demonstrates DOM focus. A ref-driven uncontrolled form, the rest operator and Array.every() are additional study topics without an application implementation. Template literals appear in the browser-check script. useMemo, useCallback and React.memo are discussed above as interview topics.
