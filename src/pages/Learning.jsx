import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { LuCheck, LuArrowLeft } from 'react-icons/lu'
import { useCart, useLearning, useCatalogue, useNotice } from '../context/hooks'
import { Empty, PageTitle } from '../components/Common'
import Technology from '../components/Technology'
import { money, progressFor, learningAction } from '../utils/format'

export function CourseDetails() {
  // CONCEPT: Route Parameters
  // Read the course ID embedded in the details URL.
  const { courseId } = useParams()
  // CONCEPT: useLocation
  // Read the explanation passed by a redirect from a locked lesson.
  const { state } = useLocation()
  const { courses } = useCatalogue()
  const { items, add } = useCart()
  const { purchased, progress } = useLearning()
  const notice = useNotice()
  // CONCEPT: Array.find()
  // Select the course whose ID matches the current URL.
  const course = courses.find((item) => item.id === courseId)
  if (!course) return <Empty title="Course not found" />
  return (
    <section className="reading">
      <Link className="back" to="/courses">
        <LuArrowLeft /> Course catalogue
      </Link>
      <div className="panel">
        <div className="detail-icon">
          <Technology course={course} />
        </div>
        <span className="category">{course.category}</span>
        <PageTitle title={course.title}>{course.description}</PageTitle>
        <p>{course.difficulty} · 3 lessons · Self-paced</p>
        <h2>What you’ll learn</h2>
        <ul>
          {course.objectives.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
        {state?.message && <p role="status">{state.message}</p>}
        <div className="actions">
          <strong>{money(course.price)}</strong>
          {/* CONCEPT: Purchased Course Access
              Choose a learning link only for a course included in the current user's purchases. */}
          {purchased.has(courseId) ? (
            <Link className="btn primary" to="learn">
              {learningAction(progressFor(course, progress))}
            </Link>
          ) : items.some((item) => item.id === courseId) ? (
            <Link className="btn primary" to="/cart">
              Go to cart
            </Link>
          ) : (
            <button
              className="primary"
              onClick={() => {
                // CONCEPT: Context State Update
                // Ask the cart provider to add this course and notify its other consumers.
                add(courseId)
                notice(course.title + ' added to cart')
              }}
            >
              Add to cart
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
export function MyLearning() {
  const { courses } = useCatalogue()
  const { purchased, progress } = useLearning()
  // CONCEPT: Array.filter()
  // Limit My Learning to courses in this account's purchased ID set.
  const library = courses.filter((course) => purchased.has(course.id))
  // CONCEPT: Array.map()
  // Compute one completion percentage per owned course for the summary.
  const percents = library.map((course) => progressFor(course, progress))
  return (
    <>
      <PageTitle title="My Learning">
        Your courses and lesson progress.
      </PageTitle>
      <div className="stats">
        {[
          ['Purchased', library.length],
          ['Not started', percents.filter((p) => !p).length],
          ['In progress', percents.filter((p) => p > 0 && p < 100).length],
          ['Completed', percents.filter((p) => p === 100).length],
        ].map(([label, n]) => (
          <div key={label}>
            <strong>{n}</strong>
            {label}
          </div>
        ))}
      </div>
      {library.length ? (
        <div className="learning-grid">
          {library.map((course) => {
            const percent = progressFor(course, progress)
            return (
              <article className="panel" key={course.id}>
                <div className="detail-icon">
                  <Technology course={course} />
                </div>
                <h2>{course.title}</h2>
                <p>{percent}% complete</p>
                <progress max="100" value={percent} />
                <Link
                  className="btn primary"
                  to={'/courses/' + course.id + '/learn'}
                >
                  {learningAction(percent)}
                </Link>
              </article>
            )
          })}
        </div>
      ) : (
        <Empty title="Your library is ready">
          <p>Purchase a course to start your first lesson.</p>
        </Empty>
      )}
      <Link className="back" to="/courses">
        Browse courses
      </Link>
    </>
  )
}
export function LessonPage() {
  // CONCEPT: useParams
  // Read the dynamic course segment so the lesson view selects the correct course.
  const { courseId } = useParams()
  const { courses } = useCatalogue()
  const { progress, complete } = useLearning()
  const course = courses.find((c) => c.id === courseId)
  const done = progress[courseId] ?? []
  // CONCEPT: useState
  // Track which lesson the learner is viewing without changing completion progress.
  // CONCEPT: Lazy State Initialization
  // Choose the first incomplete lesson on mount and fall back to the first for review.
  const [index, setIndex] = useState(() =>
    Math.max(
      0,
      course.lessons.findIndex((item) => !done.includes(item.id)),
    ),
  )
  const lesson = course.lessons[index]
  return (
    <div className="reading">
      <Link className="back" to="/my-learning">
        <LuArrowLeft /> My Learning
      </Link>
      <PageTitle title={course.title}>
        {progressFor(course, progress)}% complete
      </PageTitle>
      <progress max="100" value={progressFor(course, progress)} />
      <div className="lesson-nav">
        {/* CONCEPT: List Rendering
            Build the lesson navigation from this course's actual lesson sequence. */}
        {course.lessons.map((item, i) => (
          <button
            key={item.id}
            aria-current={i === index ? 'step' : undefined}
            onClick={() => setIndex(i)}
          >
            {i + 1}. {item.title}{' '}
            {done.includes(item.id) && <LuCheck aria-label="completed" />}
          </button>
        ))}
      </div>
      <article className="panel">
        <span className="category">
          Lesson {index + 1} of {course.lessons.length}
        </span>
        <h2>{lesson.title}</h2>
        <p>{lesson.content}</p>
        {/* CONCEPT: Learning Progress
            Submit the displayed lesson ID to the provider and disable repeat completion. */}
        <button
          className="primary"
          disabled={done.includes(lesson.id)}
          onClick={() => complete(course, lesson.id)}
        >
          {done.includes(lesson.id) ? 'Completed ✓' : 'Mark as completed'}
        </button>
      </article>
      <div className="paging">
        <button disabled={!index} onClick={() => setIndex(index - 1)}>
          Previous lesson
        </button>
        <button
          disabled={index === course.lessons.length - 1}
          onClick={() => setIndex(index + 1)}
        >
          Next lesson
        </button>
      </div>
    </div>
  )
}
