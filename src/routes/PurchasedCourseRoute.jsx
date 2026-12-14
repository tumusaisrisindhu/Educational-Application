import { Navigate, Outlet, useParams } from 'react-router-dom'
import { useCatalogue, useLearning } from '../context/hooks'
import { Empty } from '../components/Common'

export default function PurchasedCourseRoute() {
  // CONCEPT: useParams
  // Read the requested lesson course ID from the matched route.
  const { courseId } = useParams()
  const { courses } = useCatalogue()
  const { purchased } = useLearning()
  // CONCEPT: Array.some()
  // Check whether any catalogue entry matches before looking up ownership.
  if (!courses.some((course) => course.id === courseId))
    return <Empty title="Course not found" />
  // CONCEPT: Resource Ownership
  // The signed-in user's order-derived set determines access, including for admins.
  // CONCEPT: Purchased Course Authorization
  // Require this particular course to have been purchased before rendering lessons.
  if (!purchased.has(courseId))
    return (
      // CONCEPT: Redirect
      // Send the learner to the course details with a purchase explanation.
      <Navigate
        replace
        to={'/courses/' + courseId}
        state={{ message: 'Purchase this course to unlock its lessons.' }}
      />
    )
  // CONCEPT: Purchased Course Access
  // Render the lesson route after both existence and ownership checks pass.
  return <Outlet />
}
