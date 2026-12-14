import { useState, useEffect } from 'react'
import { AuthContext } from './hooks'
import { demoUsers } from '../data/demoUsers'
import {
  read,
  save,
  endSession,
  sessionId,
  uniqueId,
  preference,
} from '../services/storage'
import { authenticate, validateIdentity } from '../services/authService'

export default function AuthProvider({ children }) {
  // CONCEPT: useState
  // Load saved users once for this provider or start with the fictional accounts.
  // CONCEPT: Lazy State Initialization
  // Passing a reader function defers the browser storage read until initialization.
  const [users, setUsers] = useState(() => read('users', demoUsers))
  // CONCEPT: useState
  // Track which account ID is currently signed in.
  // CONCEPT: Authentication Initialization
  // Read the active session before the first protected route renders.
  // CONCEPT: Session Restoration
  // Pass sessionId as the initializer so refreshing can recover the same account.
  const [id, setId] = useState(sessionId)
  // CONCEPT: Authentication State
  // Resolve the session ID to the current user record, including later profile edits.
  const user = users.find((account) => account.id === id)
  // CONCEPT: useEffect
  // Write the users collection after mount and whenever registration or edits replace it.
  useEffect(() => {
    // CONCEPT: Persistent State
    // Save the updated account records for the next visit on this origin.
    save('users', users)
  }, [users])
  // CONCEPT: Session Persistence
  // Start each new session by selecting one storage location for its stable account ID.
  function startSession(account, remember) {
    endSession()
    // CONCEPT: Remember Me
    // A checked preference stores the session across browser restarts; otherwise it stays in the tab.
    // CONCEPT: localStorage
    // Use persistent storage for a remembered sign-in.
    // CONCEPT: sessionStorage
    // Use tab-scoped storage for an ordinary sign-in.
    save('session', account.id, remember ? localStorage : sessionStorage)
    // CONCEPT: Context State Update
    // Changing the ID makes consumers see the newly authenticated account.
    setId(account.id)
  }
  // CONCEPT: Login
  // Wait for the simulated credential check before creating a session.
  async function login(identity, password, remember) {
    // CONCEPT: async/await
    // Continue to startSession only when authenticate resolves with a matching account.
    const account = await authenticate(users, identity, password)
    startSession(account, remember)
  }
  function register(username, email, password) {
    const error = validateIdentity(users, username, email)
    if (error || password.length < 8)
      throw new Error(error || 'Use at least 8 characters.')
    const account = {
      id: uniqueId(),
      // CONCEPT: Authorization
      // Assign the student role inside registration, independent of form input.
      role: 'student',
      username: username.trim(),
      email: email.trim(),
      password,
    }
    // CONCEPT: Functional State Update
    // Append the new account to the latest users array supplied by React.
    setUsers((previous) => [...previous, account])
    startSession(account, false)
  }
  function updateProfile(username, email) {
    const error = validateIdentity(users, username, email, id)
    if (error) throw new Error(error)
    // CONCEPT: State Immutability
    // Create a replacement array on profile edit while preserving unaffected account records.
    setUsers((previous) =>
      previous.map((account) =>
        account.id === id
          // CONCEPT: Immutable Object Update
          // Copy the account before replacing its editable fields, retaining its ID and role.
          ? { ...account, username: username.trim(), email: email.trim() }
          : account,
      ),
    )
  }
  function resetPassword(accountId, password) {
    if (
      !accountId ||
      read('reset', '', sessionStorage) !== accountId ||
      password.length < 8
    )
      throw new Error('Start a new demo reset.')
    setUsers((previous) =>
      previous.map((account) =>
        account.id === accountId ? { ...account, password } : account,
      ),
    )
    // CONCEPT: Storage Cleanup
    // Consume the tab's reset handoff after updating the demo password.
    sessionStorage.removeItem('learnhub_reset')
  }
  // CONCEPT: Logout
  // End the browser session and clear the visible account while retaining its records.
  function logout() {
    endSession()
    sessionStorage.removeItem('learnhub_reset')
    // CONCEPT: Context State Update
    // Clearing the active ID returns the provider to visitor state.
    setId('')
  }
  function resetDemo() {
    // CONCEPT: Action-Level Permission Check
    // Recheck the admin role here before resetting browser data; users can edit local data in this demo.
    // CONCEPT: Role-Based Access Control (RBAC)
    // Require an admin account before deleting namespaced demo data.
    if (user?.role !== 'admin') return
    for (const key of Object.keys(localStorage)) {
      // CONCEPT: Storage Cleanup
      // Remove only the marketplace's namespaced persistent keys.
      if (key.startsWith('learnhub_')) localStorage.removeItem(key)
    }
    preference(false)
    setUsers(demoUsers)
    logout()
  }
  return (
    // CONCEPT: Context Provider
    // Supply the account and account actions to the routed subtree.
    <AuthContext.Provider
      // CONCEPT: Provider Value
      // Expose user records and the actions that perform login, updates and reset.
      value={{
        users,
        user,
        login,
        register,
        updateProfile,
        resetPassword,
        logout,
        resetDemo,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
