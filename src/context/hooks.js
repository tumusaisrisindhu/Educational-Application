import { createContext, useContext } from 'react'

// CONCEPT: Context API
// Share one current account and its actions across forms, routes and navigation.
// CONCEPT: createContext
// Create the channel that AuthProvider fills and useAuth reads.
export const AuthContext = createContext(null)
// CONCEPT: createContext
// Create a channel for purchase history, ownership and progress.
export const LearningContext = createContext(null)
// CONCEPT: createContext
// Connect cart consumers to the nearest CartProvider.
export const CartContext = createContext(null)
// CONCEPT: createContext
// Share the catalogue request result and retry action with pages.
export const CatalogueContext = createContext(null)
// CONCEPT: createContext
// Expose the toast action without threading it through page props.
export const NoticeContext = createContext(null)
// CONCEPT: Custom Hook
// useAuth wraps the subscription so callers use the same account channel.
// CONCEPT: useContext
// Read AuthProvider's current account and actions for this caller.
// CONCEPT: Context API
// AccountForm and the route guards read the same account from the nearest auth provider.
export const useAuth = () => useContext(AuthContext)
// CONCEPT: useContext
// Subscribe the calling component to learning data and actions.
export const useLearning = () => useContext(LearningContext)
// CONCEPT: Context API
// A header or basket can read cart state from its common ancestor.
// CONCEPT: useContext
// Subscribe to the item list, total and actions from CartProvider.
export const useCart = () => useContext(CartContext)
// CONCEPT: useContext
// Read courses and the pending or failed request state.
export const useCatalogue = () => useContext(CatalogueContext)
// CONCEPT: useContext
// Read the notification callback from the nearest NoticeContext provider.
export const useNotice = () => useContext(NoticeContext)
