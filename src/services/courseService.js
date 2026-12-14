// CONCEPT: Async Function
// Return a Promise for parsed courses, or reject when the request or validation fails.
export async function fetchCourses(signal) {
  // CONCEPT: HTTP GET Request
  // With no method override, fetch requests the static courses.json resource using GET.
  // CONCEPT: HTTP Response
  // Await the browser's Response object before reading its status or body.
  // CONCEPT: Fetch API
  // Request the course file from the site's base URL using the browser's native fetch.
  const response = await fetch(import.meta.env.BASE_URL + 'data/courses.json', {
    signal,
  })
  // CONCEPT: Response Status Validation
  // Reject unsuccessful HTTP statuses explicitly because fetch can resolve even for a 404.
  if (!response.ok)
    throw new Error('Catalogue request failed (' + response.status + ').')
  // CONCEPT: JSON Parsing
  // Await the response body's JSON decoder before validating the catalogue shape.
  const courses = await response.json()
  if (!Array.isArray(courses)) throw new Error('Invalid catalogue.')
  return courses
}
