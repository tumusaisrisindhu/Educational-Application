import { lazy, Suspense } from 'react'
import { Routes, Route, Outlet } from 'react-router-dom'
import Layout from './components/Layout'
import { Empty, DataGate } from './components/Common'
import Catalogue from './pages/Catalogue'
import AccountForm from './pages/AccountForm'
import { CourseDetails, MyLearning, LessonPage } from './pages/Learning'
import { Basket, Orders, Success } from './pages/Orders'
import ProtectedRoute from './routes/ProtectedRoute'
import RoleBasedRoute from './routes/RoleBasedRoute'
import PurchasedCourseRoute from './routes/PurchasedCourseRoute'

// CONCEPT: React.lazy
// Defer downloading the admin page until the dashboard route renders.
const Admin = lazy(() => import('./pages/Admin'))
// CONCEPT: Root Component
// App defines the page tree mounted inside the router and providers.
export default function App() {
  return (
    // CONCEPT: Routes
    // Select the matching branch from the route definitions below.
    // CONCEPT: Route Matching
    // The current pathname determines which layout and nested pages render.
    // CONCEPT: Client-Side Routing
    // Resolve the current location in React without replacing the HTML document.
    <Routes>
      {/* CONCEPT: Nested Routes
          Every page below shares Layout and appears at its Outlet. */}
      <Route element={<Layout />}>
        {/* CONCEPT: Route
            The index route renders Catalogue at the parent URL. */}
        <Route index element={<Catalogue />} />
        <Route path="courses" element={<Catalogue />} />
        {Object.entries({
          login: 'login',
          register: 'register',
          'forgot-password': 'forgot',
          'reset-password': 'reset',
        }).map(([path, mode]) => (
          <Route
            key={path}
            path={path}
            element={<AccountForm key={mode} mode={mode} />}
          />
        ))}
        {/* CONCEPT: Protected Route
            The authentication guard runs before any private child page can render. */}
        <Route element={<ProtectedRoute />}>
          <Route
            element={
              <DataGate>
                {/* CONCEPT: Outlet
                    Render the next private match once DataGate has loaded the catalogue. */}
                <Outlet />
              </DataGate>
            }
          >
            {/* CONCEPT: Dynamic Routes
                The courseId segment selects the course shown on the details page. */}
            <Route path="courses/:courseId" element={<CourseDetails />} />
            <Route element={<PurchasedCourseRoute />}>
              <Route path="courses/:courseId/learn" element={<LessonPage />} />
            </Route>
            <Route path="cart" element={<Basket />} />
            <Route path="checkout" element={<Basket checkout />} />
            <Route path="purchase-success" element={<Success />} />
            <Route path="my-learning" element={<MyLearning />} />
            <Route path="my-orders" element={<Orders />} />
            <Route path="profile" element={<AccountForm mode="profile" />} />
            {/* CONCEPT: Role-Based Route
                Supply the allowed admin role to the shared role guard. */}
            <Route element={<RoleBasedRoute allowedRoles={['admin']} />}>
              <Route
                path="admin"
                element={
                  // CONCEPT: Suspense
                  // Display a loading message while the lazy admin module is pending.
                  <Suspense fallback={<p>Loading dashboard…</p>}>
                    <Admin />
                  </Suspense>
                }
              />
            </Route>
          </Route>
        </Route>
        <Route
          path="unauthorized"
          element={
            <Empty title="Access denied">
              <p>This page requires an administrator account.</p>
            </Empty>
          }
        />
        {/* CONCEPT: Wildcard Route
            Catch any URL that matches none of the defined pages. */}
        {/* CONCEPT: Page Not Found
            Show the reusable empty state with a way back to the catalogue. */}
        <Route path="*" element={<Empty title="404 · Page not found" />} />
      </Route>
    </Routes>
  )
}
