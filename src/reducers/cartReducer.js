// CONCEPT: Reducer
// Compute the next array of item IDs solely from its previous value and the dispatched action.
// CONCEPT: useReducer
// React calls this reducer with the latest cart IDs and the action dispatched by CartProvider.
export function cartReducer(ids, action) {
  // CONCEPT: Action Type
  // Select the cart transition described by the action's type.
  switch (action.type) {
    case 'add':
      // CONCEPT: Duplicate Prevention
      // Reuse the current array when the selected ID is already present.
      // CONCEPT: Array.includes()
      // Check membership before appending a digital course.
      return ids.includes(action.id) ? ids : [...ids, action.id]
    case 'remove':
      // CONCEPT: Array.filter()
      // Return a fresh array containing every cart ID except the removed one.
      return ids.filter((id) => id !== action.id)
    case 'clear':
      return []
    default:
      return ids
  }
}
