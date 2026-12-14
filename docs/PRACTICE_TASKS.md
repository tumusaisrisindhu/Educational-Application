# Practice tasks

Try one exercise at a time on a separate practice copy. Begin with unchanged demo data. The acceptance check gives you an observable finish line.

## Beginner

### 1. Add a course

**Objective and requirements.** Create a practice-only 21st entry with a unique ID and three lessons.

**Inspect** [public/data/courses.json](../public/data/courses.json), [src/components/Technology.jsx](../src/components/Technology.jsx). **Concepts:** JSON, map, keys.

**Hint.** Reuse the shape of HTML, then choose an icon identifier.

**Acceptance check.** The new entry appears in search and can be purchased and completed.

### 2. Introduce a category

**Objective and requirements.** Move a practice course into a new subject category.

**Inspect** [public/data/courses.json](../public/data/courses.json), [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx). **Concepts:** Set, derived data.

**Hint.** Find where the sidebar gets its list.

**Acceptance check.** The new filter and its count appear without editing the filter labels.

### 3. Change a course card

**Objective and requirements.** Move the level above the description while preserving the purchase action.

**Inspect** [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx), [src/index.css](../src/index.css). **Concepts:** Props, semantic markup, Flexbox.

**Hint.** Inspect CourseCard at two widths.

**Acceptance check.** All data remains readable and the link can be reached from the keyboard.

### 4. Sort by lesson title

**Objective and requirements.** Offer a new ordering based on the first lesson title.

**Inspect** [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx). **Concepts:** sort, localeCompare, immutability.

**Hint.** Apply it before slice.

**Acceptance check.** Changing sort resets page two to page one and leaves Featured intact.

### 5. Add a page size

**Objective and requirements.** Support 15 alongside 5, 10 and 20.

**Inspect** [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx). **Concepts:** Query parameters, slice.

**Hint.** Check both the selector and the accepted values.

**Acceptance check.** Selecting 15 shows fifteen cards; refreshing preserves the choice.

### 6. Strengthen username validation

**Objective and requirements.** Allow letters, digits and underscores after trimming.

**Inspect** [src/services/authService.js](../src/services/authService.js), [src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx). **Concepts:** Validation, reuse.

**Hint.** Profile and registration share one validator.

**Acceptance check.** A spaced username fails in both forms with a clear message.

### 7. Show search matches

**Objective and requirements.** Show the user's current search phrase near the count.

**Inspect** [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx). **Concepts:** Controlled input, conditional rendering.

**Hint.** Use the query already owned by Catalogue.

**Acceptance check.** Typing and clearing update the summary without a second state variable.

### 8. Add a password hint

**Objective and requirements.** Show how many characters are still needed during registration.

**Inspect** [src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx). **Concepts:** Derived state, accessibility.

**Hint.** Calculate from the controlled value.

**Acceptance check.** The hint disappears at eight characters and never reveals the password.

### 9. Add a completion date label

**Objective and requirements.** Display a friendly formatted order weekday in each receipt.

**Inspect** [src/pages/Orders.jsx](../src/pages/Orders.jsx). **Concepts:** Date, locale formatting.

**Hint.** Use the stored ISO timestamp.

**Acceptance check.** The same receipt still shows the original purchase date after refreshing.

## Intermediate

### 10. Filter order history

**Objective and requirements.** Filter successful orders by purchased course name.

**Inspect** [src/pages/Orders.jsx](../src/pages/Orders.jsx). **Concepts:** filter, some, includes.

**Hint.** Check each receipt's items.

**Acceptance check.** Mixed-case searches match, and another account's orders never appear.

### 11. Filter My Learning

**Objective and requirements.** Add Not started, In progress and Completed selections.

**Inspect** [src/pages/Learning.jsx](../src/pages/Learning.jsx), [src/utils/format.js](../src/utils/format.js). **Concepts:** Derived state, predicates.

**Hint.** Reuse progressFor.

**Acceptance check.** A newly completed course moves to the correct group.

### 12. Persist a theme

**Objective and requirements.** Add a compact/high-contrast theme preference.

**Inspect** [src/components/Layout.jsx](../src/components/Layout.jsx), [src/index.css](../src/index.css), [src/services/storage.js](../src/services/storage.js). **Concepts:** State, effects, persistence.

**Hint.** Store a namespaced preference.

**Acceptance check.** The choice survives refresh and keyboard focus remains visible.

### 13. Build a wishlist

**Objective and requirements.** Allow signed-in learners to save and remove courses.

**Inspect** [src/context/Providers.jsx](../src/context/Providers.jsx), [src/context/CartProvider.jsx](../src/context/CartProvider.jsx). **Concepts:** Context, account isolation.

**Hint.** Decide which provider owns IDs.

**Acceptance check.** Two students can have different lists after signing out and back in.

### 14. Add a demo coupon

**Objective and requirements.** Apply a fixed discount at checkout and snapshot it on the receipt.

**Inspect** [src/pages/Orders.jsx](../src/pages/Orders.jsx), [src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx). **Concepts:** Validation, immutable snapshots.

**Hint.** Clamp the final total at zero.

**Acceptance check.** Invalid codes explain the problem and a refreshed receipt keeps its original discount.

### 15. Compare props and Context

**Objective and requirements.** Pass cart count into a small header child through props.

**Inspect** [src/components/Layout.jsx](../src/components/Layout.jsx), [src/context/hooks.js](../src/context/hooks.js). **Concepts:** Props, Context, composition.

**Hint.** Keep the subscription in the parent.

**Acceptance check.** Both routes and counts behave the same; explain the trade-off.

### 16. Refactor form field transitions

**Objective and requirements.** Use a reducer for AccountForm field values only.

**Inspect** [src/pages/AccountForm.jsx](../src/pages/AccountForm.jsx), [src/reducers/cartReducer.js](../src/reducers/cartReducer.js). **Concepts:** Reducer, dispatch.

**Hint.** Sketch actions for editing text and toggling checkboxes.

**Acceptance check.** Registration, Remember me and validation still work.

### 17. Rewrite async loading

**Objective and requirements.** Refactor the catalogue loader to Promise chaining.

**Inspect** [src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx), [src/services/courseService.js](../src/services/courseService.js). **Concepts:** Promises, cleanup.

**Hint.** Preserve abort checks on failure and completion.

**Acceptance check.** Success, retry, and StrictMode cancellation all retain their existing behavior.

### 18. Add a cookie preference

**Objective and requirements.** Save a non-sensitive text-size choice with expiry.

**Inspect** [src/services/storage.js](../src/services/storage.js), [src/pages/Admin.jsx](../src/pages/Admin.jsx). **Concepts:** Cookie attributes, DOM.

**Hint.** Read a specific name rather than a substring.

**Acceptance check.** Set, read and delete work without changing the existing preference cookie.

## Advanced

### 19. Introduce a reviewer role

**Objective and requirements.** Add a read-only statistics role while restricting reset to admin.

**Inspect** [src/routes/RoleBasedRoute.jsx](../src/routes/RoleBasedRoute.jsx), [src/pages/Admin.jsx](../src/pages/Admin.jsx), [src/context/AuthProvider.jsx](../src/context/AuthProvider.jsx). **Concepts:** RBAC, action guards.

**Hint.** Distinguish viewing from mutation.

**Acceptance check.** A reviewer sees statistics, cannot reset and still must purchase lessons.

### 20. Test the cart reducer

**Objective and requirements.** Write native Node assertions for add, duplicate, remove and clear.

**Inspect** [src/reducers/cartReducer.js](../src/reducers/cartReducer.js). **Concepts:** Pure functions, immutability.

**Hint.** Freeze the original array for a mutation check.

**Acceptance check.** All assertions pass and the starting array remains unchanged.

### 21. Simulate one failed request

**Objective and requirements.** Add an opt-in local demo that fails once, then succeeds on retry.

**Inspect** [src/context/CatalogueProvider.jsx](../src/context/CatalogueProvider.jsx), [src/services/courseService.js](../src/services/courseService.js). **Concepts:** Error states, retry.

**Hint.** Keep the normal JSON request for the successful attempt.

**Acceptance check.** One failure produces the retry control; retry loads all twenty courses.

### 22. Add a lesson bookmark

**Objective and requirements.** Remember the last viewed lesson independently of completion.

**Inspect** [src/pages/Learning.jsx](../src/pages/Learning.jsx), [src/services/storage.js](../src/services/storage.js). **Concepts:** Stable IDs, persistence.

**Hint.** Use both account and course IDs.

**Acceptance check.** Returning to one course restores its bookmark without marking any lesson complete.

### 23. Audit accessibility

**Objective and requirements.** Improve keyboard navigation for the filter disclosure and pagination.

**Inspect** [src/pages/Catalogue.jsx](../src/pages/Catalogue.jsx), [src/index.css](../src/index.css). **Concepts:** ARIA, focus, responsive design.

**Hint.** Inspect the accessibility tree at a narrow viewport.

**Acceptance check.** A keyboard user can discover expansion state, select a filter and identify the current page.

### 24. Handle historical receipts

**Objective and requirements.** Support a practice receipt whose course is no longer in the catalogue.

**Inspect** [src/pages/Orders.jsx](../src/pages/Orders.jsx), [src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx). **Concepts:** Data modeling, snapshots.

**Hint.** Trace which views rely on the current catalogue.

**Acceptance check.** A receipt stays readable and My Learning offers no broken lesson link.

### 25. Design a backend migration

**Objective and requirements.** Draft the server contracts for login, course content and checkout.

**Inspect** [src/services/authService.js](../src/services/authService.js), [src/routes/PurchasedCourseRoute.jsx](../src/routes/PurchasedCourseRoute.jsx), [src/context/LearningProvider.jsx](../src/context/LearningProvider.jsx). **Concepts:** HTTP, authorization, validation.

**Hint.** Identify which browser-supplied values the server must verify.

**Acceptance check.** Your design describes request/response shapes, failure statuses, session handling and duplicate order protection.
