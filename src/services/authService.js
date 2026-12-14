// CONCEPT: Function Declaration
// Give account lookup a name that login, reset and duplicate checks can reuse.
export function findAccount(users, identity) {
  // CONCEPT: Variable Declaration
  // Keep the normalized lookup key constant during this search.
  const key = identity.trim().toLowerCase()
  // CONCEPT: Array.find()
  // Return the first account matching the supplied username or email.
  return users.find((user) =>
    // CONCEPT: Array.some()
    // Either of the two case-insensitive identifiers can match.
    [user.username, user.email].some((value) => value.toLowerCase() === key),
  )
}
// CONCEPT: Simulated API Request
// Check fictional local accounts after a timer delay without sending an HTTP request.
export function authenticate(users, identity, password) {
  // CONCEPT: Promise
  // Return an eventual account or error that AuthProvider can await.
  return new Promise((resolve, reject) => {
    // CONCEPT: setTimeout
    // Schedule the credential check so the login form can show pending feedback.
    setTimeout(() => {
      const user = findAccount(users, identity)
      // CONCEPT: Promise Resolution
      // Resolve with the matching account only when its password matches too.
      if (user && user.password === password) resolve(user)
      // CONCEPT: Promise Rejection
      // Reject with an error that the form can display and retry.
      else reject(new Error('Username, email or password is incorrect.'))
    }, 300)
  })
}
// CONCEPT: Form Validation
// Check identity format and uniqueness for registration and profile editing.
export function validateIdentity(users, username, email, ownId) {
  if (username.trim().length < 3 || username.includes('@'))
    return 'Use at least 3 characters for your username and leave out @.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    return 'Enter a valid fictional email address.'
  // CONCEPT: Array.filter()
  // Exclude the current account so keeping its own email is a valid profile edit.
  const others = users.filter((user) => user.id !== ownId)
  if (findAccount(others, username)) return 'That username is taken.'
  if (findAccount(others, email)) return 'That email is already registered.'
  return ''
}
