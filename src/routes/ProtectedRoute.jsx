import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/hooks'

// CONCEPT: Protected Route
// Gate every nested private page using the session restored by AuthProvider.
export default function ProtectedRoute() {
  // CONCEPT: Authentication
  // Read the account corresponding to the active browser session.
  const { user } = useAuth()
  // CONCEPT: useLocation
  // Capture the private URL that the visitor tried to open.
  const location = useLocation()
  // CONCEPT: Authentication Check
  // An existing account permits the child route; a missing account starts login.
  // CONCEPT: Conditional Rendering
  // Return either the authenticated child route or the login redirect.
  return user ? (
    // CONCEPT: Outlet
    // Render the matched private child for the authenticated account.
    <Outlet />
  ) : (
    // CONCEPT: Navigate
    // Returning this element replaces the current entry with the login page.
    <Navigate
      replace
      to="/login"
      // CONCEPT: Preserving Requested Route
      // Carry pathname, search and hash in navigation state for the return trip.
      state={{ from: location.pathname + location.search + location.hash }}
    />
  )
}
