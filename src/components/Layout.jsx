import { useEffect, useState } from 'react'
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import {
  LuGraduationCap,
  LuShoppingCart,
  LuMenu,
  LuX,
  LuLibraryBig,
  LuArrowRight,
} from 'react-icons/lu'
import { useAuth, useCart, useNotice } from '../context/hooks'

export default function Layout() {
  const { user, logout } = useAuth()
  const { items } = useCart()
  const notice = useNotice()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    const name = pathname.split('/').filter(Boolean).pop() || 'Course catalogue'
    document.title = name.replaceAll('-', ' ') + ' · LearnHub'
  }, [pathname])

  async function leave() {
    try {
      await logout()
      navigate('/', { replace: true })
    } catch (error) {
      notice(error.message)
    }
  }
  
  return (
    // CONCEPT: React Fragment
    // Group the navigation, main region and footer without adding a wrapper element.
    <>
      {/* CONCEPT: Keyboard Focus
          Keyboard users can follow this skip link to bypass the menu. */}
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <div className="bar shell">
          {/* CONCEPT: Link
              Navigate home through browser history without reloading the document. */}
          <Link className="brand" to="/">
            <span>
              <LuGraduationCap />
            </span>
            LearnHub
          </Link>
          <button
            className="mobile-toggle"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <LuX /> : <LuMenu />}
          </button>
          <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
            {/* CONCEPT: NavLink
                Style the catalogue link when it matches the current location. */}
            <NavLink
              className={({ isActive }) =>
                isActive || pathname === '/' ? 'active' : ''
              }
              to="/courses"
            >
              <LuLibraryBig />
              Catalogue
            </NavLink>
            {/* CONCEPT: Conditional Navigation Visibility
                Render personal library and order links only for a signed-in account. */}
            {user && (
              <>
                <NavLink to="/my-learning">My Learning</NavLink>
                <NavLink to="/my-orders">My Orders</NavLink>
                {/* CONCEPT: Role-Based Navigation
                    Show the admin destination only when this signed-in account has the admin role. */}
                {/* CONCEPT: Role-Based Access Control (RBAC)
                    Use role for menu visibility; the dashboard route and reset action check it independently. */}
                {user.role === 'admin' && (
                  <NavLink to="/admin">Admin Dashboard</NavLink>
                )}
              </>
            )}
            <span className="nav-space" />
            <Link
              aria-label={'Cart, ' + items.length + ' courses'}
              to="/cart"
              className="cart-link"
            >
              <LuShoppingCart />
              <small>{items.length}</small>
            </Link>
            {user ? (
              <>
                <NavLink to="/profile">{user.username}</NavLink>
                <button onClick={leave}>Log out</button>
              </>
            ) : (
              <>
                <Link to="/login">Log in</Link>
                <Link className="btn primary" to="/register">
                  Register <LuArrowRight />
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>
      {/* CONCEPT: Semantic HTML
          Mark the changing page content as the main landmark and skip-link target. */}
      <main className="shell" id="main">
        {/* CONCEPT: Outlet
            Insert the matched child page while keeping the surrounding layout mounted. */}
        {/* CONCEPT: Shared Layout
            Keep navigation and footer in place while React Router replaces this page region. */}
        <Outlet />
      </main>
      <footer>
        <div className="shell">
          <b>
            <LuGraduationCap /> LearnHub
          </b>
          <span>Educational demo · Fictional accounts and payments only</span>
        </div>
      </footer>
    </>
  )
}
