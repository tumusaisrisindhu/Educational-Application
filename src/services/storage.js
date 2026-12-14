// CONCEPT: Default Parameter Values
// Default to persistent storage when the caller does not pass a tab-specific store.
export function read(key, fallback, storage = localStorage) {
  try {
    // CONCEPT: JSON.parse()
    // Decode the stored string before checking that its top-level shape matches the expected fallback.
    // CONCEPT: localStorage
    // By default, read a persistent LearnHub record from the current origin.
    const value = JSON.parse(storage.getItem('learnhub_' + key))
    // CONCEPT: Storage Initialization
    // Use the caller's seed value for missing records or incompatible top-level data.
    if (
      value === null ||
      typeof value !== typeof fallback ||
      Array.isArray(value) !== Array.isArray(fallback)
    )
      return fallback
    return value
  } catch {
    // CONCEPT: Error Handling
    // Recover from unreadable storage or invalid JSON using this record's safe default.
    return fallback
  }
}
export function save(key, value, storage = localStorage) {
  // CONCEPT: JSON.stringify()
  // Serialize the value because Web Storage stores strings.
  // CONCEPT: Storage Persistence
  // Write the serialized record to the selected store under LearnHub's prefix.
  storage.setItem('learnhub_' + key, JSON.stringify(value))
}
export function sessionId() {
  // CONCEPT: Session Restoration
  // Read the tab's session ID first and fall back to the remembered local ID.
  // CONCEPT: sessionStorage
  // Try the tab's active session before falling back to local storage.
  return read('session', '', sessionStorage) || read('session', '')
}
export function endSession() {
  // CONCEPT: Session Cleanup
  // Visit both storage locations so logout cannot leave a remembered login active.
  for (const storage of [localStorage, sessionStorage])
    // CONCEPT: Storage Cleanup
    // Remove the session key without deleting purchases or the user's cart.
    storage.removeItem('learnhub_session')
}
export function uniqueId() {
  return (
    // CONCEPT: Browser APIs
    // Prefer the browser's UUID generator when it is available.
    // CONCEPT: Optional Chaining
    // Test for crypto and randomUUID before trying to call the method.
    globalThis.crypto?.randomUUID?.() ??
    Date.now().toString(36) + Math.random().toString(36).slice(2)
  )
}
export function preference(enabled) {
  // CONCEPT: Cookies
  // Write a JavaScript-readable preference scoped to the root path with SameSite=Lax.
  document.cookie =
    'learnhub_preference=compact; Path=/; SameSite=Lax; Max-Age=' +
    // CONCEPT: Cookie Expiration
    // A positive Max-Age keeps the preference for one day.
    // CONCEPT: Cookie Deletion
    // Passing false sets a zero lifetime on the same cookie name and path.
    (enabled ? 86400 : 0)
}
export function hasPreference() {
  // CONCEPT: Cookies
  // Read the browser's current cookie string to show whether the preference is set.
  return document.cookie.split('; ').includes('learnhub_preference=compact')
}
