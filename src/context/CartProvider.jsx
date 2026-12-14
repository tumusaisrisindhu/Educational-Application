import { useReducer, useEffect } from 'react'
import { CartContext, useAuth, useCatalogue, useLearning } from './hooks'
import { cartReducer } from '../reducers/cartReducer'
import { read, save } from '../services/storage'

export default function CartProvider({ children }) {
  const { user } = useAuth()
  const { courses } = useCatalogue()
  const { purchased } = useLearning()
  // CONCEPT: User-Specific Cart
  // Use the stable account ID so a profile rename keeps the same saved cart.
  const key = 'cart_' + user?.id
  // CONCEPT: useReducer
  // Initialize cart IDs from this user's storage key and route changes through cartReducer.
  // CONCEPT: Array Destructuring
  // Take the current IDs and the dispatch function from the reducer hook's pair.
  const [ids, dispatch] = useReducer(cartReducer, key, (storageKey) =>
    // CONCEPT: State Initialization
    // Read previously saved IDs or initialize an empty cart for this storage key.
    read(storageKey, []),
  )
  // CONCEPT: useEffect
  // Persist cart changes when user, storage key or IDs change.
  useEffect(() => {
    if (user) save(key, ids)
  }, [user, key, ids])
  // CONCEPT: Derived State
  // Resolve saved IDs to courses that still exist and are not yet owned.
  const items = courses.filter(
    (course) => ids.includes(course.id) && !purchased.has(course.id),
  )
  // CONCEPT: Derived Cart Total
  // Sum currently eligible items on each render without storing a second total.
  // CONCEPT: Array.reduce()
  // Accumulate item prices from zero to compute the cart total.
  const total = items.reduce((sum, course) => sum + course.price, 0)
  function add(id) {
    if (
      user &&
      !purchased.has(id) &&
      courses.some((course) => course.id === id)
    )
      // CONCEPT: Dispatch
      // Send the validated course ID to the add branch of cartReducer.
      dispatch({ type: 'add', id })
  }
  // CONCEPT: Action Payload
  // Pass the selected ID with the remove action so the reducer knows which item to drop.
  const remove = (id) => dispatch({ type: 'remove', id })
  const clear = () => dispatch({ type: 'clear' })
  return (
    // CONCEPT: Context Provider
    // Provide current items, total and actions to both the basket and header.
    // CONCEPT: Context API
    // Publish cart state once for both the header and the checkout subtree.
    <CartContext.Provider value={{ items, total, add, remove, clear }}>
      {children}
    </CartContext.Provider>
  )
}
