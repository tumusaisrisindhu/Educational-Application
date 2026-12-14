// CONCEPT: Intl.NumberFormat
// Configure Indian rupee formatting once for prices and receipt totals.
const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})
// CONCEPT: Arrow Function
// Expose a short formatter that uses the reusable currency formatter.
export const money = (value) => currency.format(value)
export const sumPrices = (items) =>
  // CONCEPT: Array.reduce()
  // Add purchase-time prices starting from zero to obtain a receipt total.
  items.reduce((sum, item) => sum + item.price, 0)
export function progressFor(course, progress) {
  // CONCEPT: Nullish Coalescing
  // Treat a course with no saved progress as having zero completed lessons.
  const completed = progress[course.id] ?? []
  const count = course.lessons.filter((lesson) =>
    completed.includes(lesson.id),
  ).length
  // CONCEPT: Learning Progress
  // Express the count of valid completed lessons as a rounded percentage.
  return Math.round((count / course.lessons.length) * 100)
}
export function learningAction(percent) {
  if (percent === 100) return 'Review course'
  // CONCEPT: Ternary Operator
  // Choose Continue or Start for a course that is not yet complete.
  return percent ? 'Continue learning' : 'Start learning'
}
