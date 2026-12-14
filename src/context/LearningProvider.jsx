import { useState, useEffect } from 'react'
import { LearningContext, useAuth } from './hooks'
import { read, save, uniqueId } from '../services/storage'
import { starterOrders } from '../data/demoUsers'

export default function LearningProvider({ children }) {
  const { user } = useAuth()
  // CONCEPT: useState
  // Initialize the shared order history from storage or the starter HTML and CSS order.
  const [allOrders, setOrders] = useState(() => read('orders', starterOrders))
  // CONCEPT: User-Specific State
  // Build an account-specific progress key from the stable user ID.
  const key = 'progress_' + user?.id
  // CONCEPT: useState
  // Restore completed lesson IDs for this account when the workspace mounts.
  const [progress, setProgress] = useState(() => read(key, {}))
  // CONCEPT: useEffect
  // Persist the full history on mount and when a purchase replaces allOrders.
  useEffect(() => {
    save('orders', allOrders)
  }, [allOrders])
  // CONCEPT: useEffect
  // Persist the active account's progress when the user, key or progress changes.
  useEffect(() => {
    if (user) save(key, progress)
  }, [key, progress, user])
  // CONCEPT: Data Isolation
  // Select only receipts whose userId matches the current account.
  const orders = allOrders.filter((order) => order.userId === user?.id)
  // CONCEPT: Derived State
  // Build ownership from the signed-in account's order items each time its history changes.
  const purchased = new Set(
    orders.flatMap((order) => order.items.map((item) => item.id)),
  )
  function purchase(courses) {
    const items = courses
      .filter((course) => !purchased.has(course.id))
      // CONCEPT: Object Destructuring
      // Snapshot the ID, title and purchase-time price of each eligible course.
      .map(({ id, title, price }) => ({ id, title, price }))
    // CONCEPT: Purchase Validation
    // Require an authenticated buyer and at least one eligible course before recording an order.
    if (!user || !items.length)
      throw new Error('Choose an available course first.')
    // CONCEPT: Order Creation
    // Create one receipt containing a unique ID, buyer, purchase time and price snapshots.
    const order = {
      id: uniqueId(),
      userId: user.id,
      // CONCEPT: Date
      // Record the purchase instant as an ISO timestamp that receipts can format later.
      date: new Date().toISOString(),
      status: 'Successful',
      items,
    }
    // CONCEPT: Immutable Array Update
    // Append the order to a new history array and preserve previous receipts.
    const updated = [...allOrders, order]
    save('orders', updated)
    // CONCEPT: Context State Update
    // Publishing the new history updates order views and derived ownership.
    setOrders(updated)
    return order.id
  }
  function complete(course, lessonId) {
    // CONCEPT: Resource Ownership
    // Only accept completion for an owned course and a lesson belonging to it.
    if (
      !purchased.has(course.id) ||
      !course.lessons.some((lesson) => lesson.id === lessonId)
    )
      return
    // CONCEPT: Functional State Update
    // Use the latest progress map supplied by React when recording completion.
    setProgress((previous) => {
      const ids = previous[course.id] ?? []
      // CONCEPT: Duplicate Prevention
      // Return the previous progress unchanged when this lesson has already been counted.
      return ids.includes(lessonId)
        ? previous
        // CONCEPT: Spread Operator
        // Copy the progress object and extend only this course's completed lesson list.
        : { ...previous, [course.id]: [...ids, lessonId] }
    })
  }
  return (
    // CONCEPT: Context Provider
    // Share the account's order-derived access and lesson-completion actions.
    <LearningContext.Provider
      value={{ allOrders, orders, purchased, progress, complete, purchase }}
    >
      {children}
    </LearningContext.Provider>
  )
}
