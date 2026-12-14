import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/hooks'

// CONCEPT: Role-Based Route Protection
// Use the roles supplied by the parent route to guard its dashboard child.
export default function RoleBasedRoute({ allowedRoles }) {
  const { user } = useAuth()
  // CONCEPT: Role-Based Access Control (RBAC)
  // Check the current role against this route's allowlist; this browser-only check illustrates authorization.
  // CONCEPT: Authorization
  // A signed-in account still needs an allowed role to render the child.
  return allowedRoles.includes(user?.role) ? (
    <Outlet />
  ) : (
    // CONCEPT: Access Denied
    // Send a signed-in user with a disallowed role to the unauthorized page.
    <Navigate to="/unauthorized" replace />
  )
}
