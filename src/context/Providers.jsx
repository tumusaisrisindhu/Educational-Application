import { useState, useEffect } from 'react'
import AuthProvider from './AuthProvider'
import CatalogueProvider from './CatalogueProvider'
import LearningProvider from './LearningProvider'
import CartProvider from './CartProvider'
import { NoticeContext, useAuth } from './hooks'

// CONCEPT: Children Prop
// Receive the application subtree and place it inside the account-specific providers.
function UserWorkspace({ children }) {
  // CONCEPT: Context Consumer
  // Read the active account to decide which private workspace to mount.
  const { user } = useAuth()
  return (
    // CONCEPT: Data Isolation
    // Changing the account ID changes this key and remounts private learning and cart state.
    // CONCEPT: User-Specific State
    // Mount the learning and cart subtree for this particular account.
    <LearningProvider key={user?.id ?? 'visitor'}>
      {/* CONCEPT: Provider Nesting
          Cart can read LearningContext because its provider sits inside LearningProvider. */}
      <CartProvider>{children}</CartProvider>
    </LearningProvider>
  )
}
export default function Providers({ children }) {
  // CONCEPT: useState
  // Hold the currently visible toast or null when the timer has cleared it.
  const [notice, setNotice] = useState(null)
  // CONCEPT: useEffect
  // Start a dismissal timer when notice changes and clean it up on replacement or unmount.
  useEffect(() => {
    if (!notice) return
    // CONCEPT: setTimeout
    // Clear this toast after 3.2 seconds.
    const timer = setTimeout(() => setNotice(null), 3200)
    // CONCEPT: Effect Cleanup
    // Cancel the previous notice's timer before starting another.
    return () => clearTimeout(timer)
  }, [notice])
  return (
    // CONCEPT: Context Provider
    // Publish the notice action to all pages under this provider.
    // CONCEPT: Provider Value
    // The supplied callback replaces the current notice with the caller's message.
    <NoticeContext.Provider value={(message) => setNotice({ message })}>
      {/* CONCEPT: Component Composition
          Auth wraps Catalogue and the private workspace so descendants can consume their values. */}
      <AuthProvider>
        <CatalogueProvider>
          <UserWorkspace>{children}</UserWorkspace>
        </CatalogueProvider>
      </AuthProvider>
      {/* CONCEPT: Accessibility
          The live status region announces the current notification. */}
      <div role="status" className={notice ? 'toast' : ''}>
        {notice?.message}
      </div>
    </NoticeContext.Provider>
  )
}
