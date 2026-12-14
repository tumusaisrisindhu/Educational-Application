# LearnHub interview questions

Each section identifies the source to open while rehearsing the answers.

## React fundamentals · index.html, src/main.jsx

**1. Which file loads first?**  
The browser requests index.html. Its module script loads src/main.jsx, which mounts the application.

**2. How do main.jsx and App.jsx differ?**  
main.jsx connects React to the DOM and installs providers. App describes the page tree and route matches.

**3. What does createRoot do?**  
It creates a React root for the existing DOM container. Calling render supplies the component tree.

**4. What is JSX?**  
Syntax for writing an element tree with JavaScript expressions. CourseCard uses braces to display a course title.

**5. What is reconciliation?**  
React compares the newly rendered tree with the previous one to determine which DOM changes to commit.

**6. What causes a re-render?**  
State updates, parent renders and changed consumed Context values can trigger another render. Updating a ref alone does not.

**7. Why use StrictMode?**  
Development checks repeat certain calls to uncover impure rendering and missing effect cleanup. CatalogueProvider aborts obsolete requests.

## Components and props · src/components/Common.jsx, src/pages/Catalogue.jsx

**8. What does a functional component return?**  
A description of its UI, usually JSX. Empty returns a reusable state with a heading and navigation.

**9. How do default props work here?**  
Default parameters supply values for omitted or undefined props. Empty defaults its link to /courses.

**10. Why destructure props?**  
Naming course, number and owned in the CourseCard signature makes its inputs visible at the call boundary.

**11. How does composition work?**  
DataGate receives children and renders them after loading succeeds. The caller controls which UI it wraps.

**12. Why use a Fragment?**  
It lets a component return adjacent children without adding a wrapper DOM element, as Layout does.

**13. Why use stable list keys?**  
Keys identify siblings across updates. The catalogue uses course.id so sorting keeps each child associated with the same course.

## State and Hooks · src/context/CatalogueProvider.jsx, src/reducers/cartReducer.js

**14. How do useState and useEffect differ?**  
State remembers a renderable value. An effect synchronizes with something outside rendering, such as the catalogue HTTP request.

**15. Why avoid direct mutation?**  
React relies on new identities for updates. Reusing a mutated cart array can hide changes and contaminate previous state.

**16. When use a functional state updater?**  
When the next value depends on the previous one. Retry increments attempt with an updater.

**17. What does a dependency array control?**  
React re-runs an effect when a listed dependency changes. CatalogueProvider watches attempt.

**18. When does cleanup run?**  
Before a changed effect is set up again and on unmount. Catalogue cleanup aborts the previous request.

**19. How can an effect loop arise?**  
An effect that updates a dependency on every run can schedule another render indefinitely.

**20. Why useReducer for this cart?**  
Three named actions describe all transitions. The pure reducer can be inspected independently of storage and UI.

**21. What is dispatch?**  
A function supplied by useReducer that submits an action such as {type:'remove', id}.

**22. When is useRef appropriate?**  
For persistent values whose change should not render UI. SearchBar uses an input ref to focus after clearing.

**23. Why must Hooks stay in consistent order?**  
React associates hook state with call order. A conditional hook can associate later calls with the wrong state.

## Context and communication · src/context/hooks.js, src/context/Providers.jsx, src/pages/Catalogue.jsx

**24. How does Context avoid prop drilling?**  
A descendant reads the nearest provider value with useContext, without intermediate components forwarding it.

**25. What makes a custom Hook different from shared state?**  
A custom Hook reuses logic. useCart shares the actual state because every caller reads the same provider.

**26. How does the header know the cart changed?**  
Layout consumes CartContext. Dispatch updates the provider, so Layout renders the new items.length.

**27. How does a child update its parent?**  
SearchBar calls onSearchChange with text. Catalogue supplies that callback and changes its URL parameters.

**28. How do sibling controls coordinate?**  
Catalogue owns the query parameters. Changing a filter resets the page and both controls receive the new values.

**29. Why are props read-only?**  
Their owner determines the authoritative value. A card treating its course as immutable makes updates traceable.

**30. Why keep ordinary props?**  
SearchBar and its parent are adjacent. An explicit value and callback show the full interaction in one call site.

## Routing · src/App.jsx, src/routes/

**31. How does ProtectedRoute work?**  
It reads the restored user, renders Outlet for an authenticated account, or redirects to login with the current internal location.

**32. How does RoleBasedRoute work?**  
Inside the authentication guard it tests allowedRoles against the current role and redirects disallowed accounts to /unauthorized.

**33. What does an Outlet render?**  
The next matched nested route. Layout keeps the header mounted while the page inside its Outlet changes.

**34. How does Link differ from a normal anchor?**  
For internal navigation it updates browser history and the current route without fetching a new HTML document.

**35. What is a dynamic segment?**  
A portion such as :courseId. useParams reads the matched value to locate a course.

**36. How are query parameters useful?**  
Search, sort, filters and page can travel with a bookmark and participate in Back/Forward navigation.

**37. How does the project handle an invalid URL?**  
The wildcard route shows a 404 state. An unknown ID inside a valid course route has its own missing-course state.

## Authentication, authorization and RBAC · src/context/AuthProvider.jsx, src/routes/

**38. How does authentication differ from authorization?**  
Authentication establishes which demo account is active. Authorization decides which pages, actions and lessons that account can use.

**39. What is RBAC?**  
Permissions based on an assigned role. Both authenticated roles can shop, while admin alone can open the dashboard and reset data.

**40. How is course access checked?**  
PurchasedCourseRoute checks existence and membership in the current user's purchased ID set derived from orders.

**41. Why check an action after checking a route?**  
The action owns the mutation. resetDemo rechecks the role before changing namespaced records.

**42. Why is this authentication insecure for production?**  
The code, credentials, user records and lesson content all reside in the browser and can be modified or inspected.

**43. What prevents role selection during registration?**  
register constructs a new account with a literal student role. Profile updates only copy validated username and email.

**44. Why use an immutable account ID?**  
Cart, orders, session and progress stay associated with the same account when its username or email changes.

## Browser storage · src/services/storage.js

**45. How is authentication restored after refresh?**  
AuthProvider uses a lazy state initializer to read the stored account ID before evaluating route guards.

**46. What happens without Remember me?**  
The session ID goes to sessionStorage. Refresh retains it in the same tab browsing session.

**47. How do localStorage and sessionStorage differ?**  
Both hold origin-scoped strings; localStorage persists across sessions and sessionStorage belongs to a tab browsing session.

**48. How are cookies different?**  
Matching cookies may travel with HTTP requests. Local and session storage require explicit JavaScript access.

**49. Can JavaScript set an HttpOnly cookie?**  
No. A server sets HttpOnly through a response header and ordinary frontend JavaScript cannot read it.

**50. What survives logout?**  
The account records, cart, orders and progress persist. The active session ID and visible private state are cleared.

## JavaScript arrays and objects · src/pages/Catalogue.jsx, src/context/LearningProvider.jsx

**51. How do map and filter differ?**  
Map transforms items, as when creating receipt snapshots. Filter selects a subset, as when restricting courses by category.

**52. Why sort before pagination?**  
Sorting just the visible page would leave courses on other pages out of global price or title order.

**53. Why is sort safe in Catalogue?**  
It sorts a new array returned by filter. Sorting courses directly would mutate shared catalogue state.

**54. How does reduce compute the cart total?**  
Start at zero and add the numeric price of each eligible item. An empty cart totals zero.

**55. How do find, some and every differ?**  
Find returns the first match. Some reports whether any item passes. Every checks all items. The guard uses some for course existence.

**56. What does object spread do for a form?**  
It creates a shallow copy. Replacing the changed field preserves the other fields without modifying previous state.

**57. What is a closure here?**  
The callback passed to SearchBar remembers Catalogue's update function and can use it when typing occurs.

## Asynchronous JavaScript and Fetch · src/services/courseService.js, src/services/authService.js

**58. What does fetch return?**  
A Promise for a Response. The response body is read separately with response.json().

**59. Why check response.ok?**  
HTTP failures such as 404 can resolve the fetch Promise. ok identifies a successful HTTP status.

**60. How do Promise chaining and async/await compare?**  
Both express sequencing and rejection handling. Await uses ordinary try/catch/finally around awaited Promises.

**61. What is the difference between a network and application error?**  
A network failure prevents delivery. A wrong demo password is an application decision even though the timer completed successfully.

**62. How does retry work?**  
It clears the error, shows loading and increments attempt, triggering a fresh catalogue effect.

**63. What distinguishes the auth request from the catalogue request?**  
Authentication uses a timer-backed Promise and local data. Fetching courses.json produces actual HTTP traffic.

## Forms and validation · src/pages/AccountForm.jsx

**64. What is a controlled input?**  
React supplies its value and updates state on change. AccountForm owns its username and email fields.

**65. Why call preventDefault?**  
It prevents normal document navigation on submit while the form validates, awaits login and navigates internally.

**66. Where are duplicate accounts rejected?**  
validateIdentity normalizes identities, checks the other users and excludes the current ID during profile edits.

**67. Why repeat validation on a real server?**  
The browser can be bypassed or modified. A real server must enforce integrity and permissions independently.

## Architecture, tools and project walkthrough · README.md, src/pages/Orders.jsx

**68. Why was Redux unnecessary?**  
The app's shared state has a few clear owners. Context distributes it and a small reducer covers the cart transitions.

**69. What would change with a backend?**  
Move accounts, credentials, authorization, prices, orders and protected content to a trusted service. The UI would request authorized data.

**70. What does Vite do in development and production?**  
It serves modules with fast updates during development and produces optimized static bundles for deployment.

**71. Why keep package-lock.json?**  
It records resolved versions and integrity data so npm can reproduce the dependency tree.

**72. How do ESLint and the browser check differ?**  
ESLint inspects source rules. The browser check performs interactions and observes rendered outcomes.

**73. Why does refreshing a receipt avoid creating a new order?**  
Success looks up an existing order by ID and account. Only the checkout button creates an order.

**74. Why store purchase-time prices?**  
An order describes a past transaction. Looking up the latest catalogue price could change an old receipt.

**75. How do you avoid double-counting lessons?**  
LearningProvider.complete validates membership and returns the previous state when the lesson ID is already present.
