import { useState, useEffect } from 'react'
import { CatalogueContext } from './hooks'
import { fetchCourses } from '../services/courseService'

export default function CatalogueProvider({ children }) {
  // CONCEPT: useState
  // Store the catalogue array that the completed HTTP request returns.
  const [courses, setCourses] = useState([])
  // CONCEPT: useState
  // Keep the loading indicator visible while the current request is pending.
  // CONCEPT: Loading State
  // Start in the pending state so the first render can show progress before courses arrive.
  const [loading, setLoading] = useState(true)
  // CONCEPT: useState
  // Store the request failure message displayed beside Retry.
  const [error, setError] = useState('')
  // CONCEPT: useState
  // Count retry attempts to trigger a fresh request.
  const [attempt, setAttempt] = useState(0)
  // CONCEPT: Effect Dependencies
  // Changing attempt reruns the catalogue effect after cleaning up the previous request.
  // CONCEPT: useEffect
  // Request new catalogue data on mount and on a retry.
  useEffect(() => {
    // CONCEPT: Request Cancellation
    // Create a signal for this particular catalogue request.
    const controller = new AbortController()
    // CONCEPT: Async Function
    // Run the asynchronous load inside the effect so the effect can return synchronous cleanup.
    async function load() {
      // CONCEPT: try/catch/finally
      // Handle fetch failures and finish loading after the current request settles.
      try {
        // CONCEPT: async/await
        // Wait for the JSON catalogue before replacing the courses array.
        // CONCEPT: React Re-rendering
        // Setting the resolved courses changes the provider value and refreshes subscribed views.
        setCourses(await fetchCourses(controller.signal))
      } catch (problem) {
        // CONCEPT: Stale Response Handling
        // Ignore failures from a request that this effect has already cancelled.
        if (!controller.signal.aborted) setError(problem.message)
      // CONCEPT: finally
      // Run the pending-state cleanup on both success and failure.
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    load()
    // CONCEPT: Effect Cleanup
    // Abort this request when the effect is replaced or the provider unmounts.
    return () => controller.abort()
  }, [attempt])
  function retry() {
    setError('')
    setLoading(true)
    // CONCEPT: Functional State Update
    // Increment the latest attempt number even if other updates are queued.
    setAttempt((previous) => previous + 1)
  }
  return (
    // CONCEPT: Context Provider
    // Share the same request result and retry callback with every catalogue consumer.
    // CONCEPT: Shared State
    // One provider owns the fetched data and request feedback used by all course views.
    <CatalogueContext.Provider value={{ courses, loading, error, retry }}>
      {children}
    </CatalogueContext.Provider>
  )
}
