import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  LuArrowRight,
  LuSearch,
  LuSlidersHorizontal,
  LuLayers,
  LuBookOpen,
  LuLayoutGrid,
  LuCodeXml,
  LuChevronLeft,
  LuChevronRight,
  LuRotateCcw,
} from 'react-icons/lu'
import { useCatalogue, useLearning, useAuth } from '../context/hooks'
import { DataGate } from '../components/Common'
import Technology from '../components/Technology'
import { money, progressFor, learningAction } from '../utils/format'

function Hero({ courses }) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="light-dot" /> LEARNING LIBRARY
        </div>
        <h1>
          Course catalogue<span>.</span>
        </h1>
        <p>Practical, bite-sized courses for your next developer skill.</p>
        <div className="hero-stats">
          <span>
            <LuBookOpen />
            {courses.length} courses
          </span>
          <span>
            <LuLayoutGrid />
            {new Set(courses.map((c) => c.category)).size} categories
          </span>
          <span>
            <LuLayers />
            Self-paced
          </span>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <i className="orbit o1" />
        <i className="orbit o2" />
        <div className="plate p3" />
        <div className="plate p2" />
        <div className="plate p1">
          <LuCodeXml />
        </div>
        <i className="spark s1">✦</i>
        <i className="spark s2">✧</i>
        <i className="spark s3">+</i>
      </div>
    </section>
  )
}
// CONCEPT: One-Way Data Flow
// SearchBar receives its value from Catalogue and reports edits through onSearchChange.
function SearchBar({ value, onSearchChange }) {
  // CONCEPT: DOM Reference
  // React fills input.current with the mounted search field for imperative focus.
  // CONCEPT: useRef
  // Keep a reference to the search field so clearing the query can restore focus.
  const input = useRef(null)
  return (
    <label className="search">
      <LuSearch />
      {/* CONCEPT: Child-to-Parent Communication
          Report the typed text to Catalogue through the parent's onSearchChange callback. */}
      {/* CONCEPT: Controlled Component
          Render the search text from the parent's query state on every change. */}
      <input
        ref={input}
        aria-label="Search courses"
        placeholder="Search courses, topics, or technologies..."
        value={value}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            // CONCEPT: Browser Event
            // A click on Clear search reports an empty query before returning focus to the input.
            onSearchChange('')
            // CONCEPT: DOM Interaction
            // Move keyboard focus back to the input after clearing its search text.
            input.current.focus()
          }}
        >
          ×
        </button>
      )}
    </label>
  )
}
function FilterGroup({ name, options, value, onChange }) {
  return (
    <fieldset>
      <legend>{name}</legend>
      {/* CONCEPT: Array Destructuring
          Separate each filter option tuple into its ID, label and optional count. */}
      {options.map(([id, label, count]) => (
        <label
          key={id}
          className={'filter-option ' + (value === id ? 'selected' : '')}
        >
          {/* CONCEPT: Callback Props
              Send the selected option's ID up to the filter group owner. */}
          <input
            type="radio"
            name={name}
            checked={value === id}
            onChange={() => onChange(id)}
          />
          <span>{label}</span>
          {count != null && <small>{count}</small>}
        </label>
      ))}
    </fieldset>
  )
}
function Filters({ courses, params, update, reset }) {
  const { user } = useAuth()
  const categories = [...new Set(courses.map((course) => course.category))]
  return (
    <aside className="filters">
      <div className="filter-head">
        <h2>
          <LuSlidersHorizontal /> Filters
        </h2>
        <button className="text-btn" onClick={reset}>
          <LuRotateCcw /> Reset
        </button>
      </div>
      {/* CONCEPT: Parent-to-Child Communication
          Supply FilterGroup with the category choices, selection and update callback. */}
      <FilterGroup
        name="Category"
        value={params.get('category') || ''}
        options={[
          ['', 'All categories', courses.length],
          ...categories.map((name) => [
            name,
            name,
            courses.filter((c) => c.category === name).length,
          ]),
        ]}
        onChange={(v) => update('category', v)}
      />
      <FilterGroup
        name="Difficulty"
        value={params.get('difficulty') || ''}
        options={['', 'Beginner', 'Intermediate', 'Advanced'].map((x) => [
          x,
          x || 'All levels',
        ])}
        onChange={(v) => update('difficulty', v)}
      />
      <FilterGroup
        name="Price"
        value={params.get('price') || ''}
        options={[
          ['', 'Any price'],
          ['low', 'Under ₹500'],
          ['mid', '₹500 – ₹999'],
          ['high', '₹1,000 and above'],
        ]}
        onChange={(v) => update('price', v)}
      />
      {user && (
        <FilterGroup
          name="Purchase status"
          value={params.get('owned') || ''}
          options={[
            ['', 'All courses'],
            ['yes', 'Purchased'],
            ['no', 'Available'],
          ]}
          onChange={(v) => update('owned', v)}
        />
      )}
    </aside>
  )
}
// CONCEPT: Props
// CourseCard receives course data, its display number, ownership and progress from Catalogue.
// CONCEPT: Parent-to-Child Communication
// Read the ownership and progress values computed by the parent catalogue.
function CourseCard({ course, number, owned, percent }) {
  const url = '/courses/' + course.id + (owned ? '/learn' : '')
  return (
    <article className={'course-card theme-' + ((number - 1) % 6)}>
      <Link to={url} className="poster" aria-label={'Open ' + course.title}>
        <span aria-hidden="true" className="poster-cross">
          +
        </span>
        <span className="poster-shape" />
        <div className="tech-mark">
          {/* CONCEPT: Parent-to-Child Communication
              Pass this card's course object down to the shared technology icon. */}
          <Technology course={course} />
        </div>
        <span aria-hidden="true" className="poster-bottom">
          + +
        </span>
      </Link>
      <div className="card-info">
        <span className="category">{course.category}</span>
        <h3>
          <Link to={url}>{course.title}</Link>
        </h3>
        <p>{course.description}</p>
        <div className="meta">
          <span>
            <i className={'level level-' + course.difficulty}>▂▄▆</i>{' '}
            {course.difficulty}
          </span>
          <span>
            <LuBookOpen /> 3 lessons
          </span>
        </div>
        <div className="card-foot">
          <strong>{owned ? 'Purchased' : money(course.price)}</strong>
          <Link to={url}>
            {owned ? learningAction(percent) : 'View course'} <LuArrowRight />
          </Link>
        </div>
      </div>
    </article>
  )
}
function Pagination({ page, pages, onPageChange }) {
  return (
    <div className="pagination">
      {/* CONCEPT: Child-to-Parent Communication
          Ask Catalogue to select the previous page without changing the page prop here. */}
      <button
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        aria-label="Previous page"
      >
        <LuChevronLeft />
      </button>
      {Array.from({ length: pages }, (_, i) => (
        <button
          key={i}
          aria-current={page === i + 1 ? 'page' : undefined}
          onClick={() => onPageChange(i + 1)}
        >
          {i + 1}
        </button>
      ))}
      <button
        disabled={page === pages}
        onClick={() => onPageChange(page + 1)}
        aria-label="Next page"
      >
        <LuChevronRight />
      </button>
    </div>
  )
}
// CONCEPT: Default Export
// Make Catalogue the page imported by App for both public catalogue routes.
export default function Catalogue() {
  const { courses } = useCatalogue()
  const { user } = useAuth()
  const { purchased, progress } = useLearning()
  // CONCEPT: useSearchParams
  // Read and update bookmarkable catalogue controls through React Router.
  const [params, setParams] = useSearchParams()
  // CONCEPT: useState
  // Track the mobile filter panel's visibility independently of URL-based filter choices.
  const [showFilters, setShowFilters] = useState(false)
  // CONCEPT: Child-to-Parent Communication
  // Handle search, filter and pagination callbacks in their common parent.
  // CONCEPT: Lifting State Up
  // Keep URL updates in Catalogue so controls share one selection.
  function update(key, value) {
    // CONCEPT: Query Parameters
    // Copy current URL parameters so changing one control preserves the others.
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    // CONCEPT: Sibling Communication
    // Reset pagination when a sibling search, filter, sort or size control changes.
    if (key !== 'page') next.delete('page')
    setParams(next, { replace: key === 'q' })
  }
  // CONCEPT: Search
  // Normalize the query before matching it against the whole catalogue.
  const query = (params.get('q') || '').trim().toLowerCase()
  const category = params.get('category'),
    difficulty = params.get('difficulty'),
    price = params.get('price'),
    owned = params.get('owned')
  const found = courses
    // CONCEPT: Array.filter()
    // Keep matching courses before applying the category, price and ownership predicates.
    .filter((c) =>
      [c.title, c.description, c.category, ...c.keywords]
        .join(' ')
        .toLowerCase()
        // CONCEPT: String.includes()
        // Test whether the normalized course text contains the search phrase.
        .includes(query),
    )
    // CONCEPT: Filtering
    // Narrow the searched list to the chosen category and difficulty.
    .filter(
      (c) =>
        (!category || c.category === category) &&
        (!difficulty || c.difficulty === difficulty),
    )
    .filter((c) =>
      price === 'low'
        ? c.price < 500
        : price === 'mid'
          ? c.price >= 500 && c.price < 1000
          : price === 'high'
            ? c.price >= 1000
            : true,
    )
    .filter((c) => !user || !owned || purchased.has(c.id) === (owned === 'yes'))
  const sort = params.get('sort') || ''
  if (sort.startsWith('title'))
    // CONCEPT: Higher-Order Function
    // Pass sort a comparison function that determines the title order.
    // CONCEPT: Array.sort()
    // Order the filtered copy by title while retaining the original catalogue order.
    found.sort(
      (a, b) =>
        a.title.localeCompare(b.title) * (sort === 'title-desc' ? -1 : 1),
    )
  if (sort.startsWith('price'))
    // CONCEPT: Sorting
    // Use the signed price difference to choose ascending or descending order.
    found.sort((a, b) => (a.price - b.price) * (sort === 'price-desc' ? -1 : 1))
  const size = [5, 10, 20].includes(Number(params.get('size')))
    ? Number(params.get('size'))
    : 5
  // CONCEPT: Pagination
  // Calculate how many pages the filtered results require for the selected size.
  const pages = Math.max(1, Math.ceil(found.length / size))
  const page = Math.min(
    pages,
    Math.max(1, parseInt(params.get('page'), 10) || 1),
  )
  // CONCEPT: Array.slice()
  // Take the current page's range from the fully filtered and sorted course list.
  const visible = found.slice((page - 1) * size, page * size)
  return (
    <DataGate>
      {/* CONCEPT: Props
          Give Hero the fetched courses so its summary reflects the same data as the list. */}
      <Hero courses={courses} />
      <div className="catalogue-layout">
        <button
          className="filter-toggle"
          onClick={() => setShowFilters(!showFilters)}
        >
          <LuSlidersHorizontal /> {showFilters ? 'Hide' : 'Show'} filters
        </button>
        <div className={'filter-wrap ' + (showFilters ? 'expanded' : '')}>
          <Filters
            courses={courses}
            params={params}
            update={update}
            reset={() => setParams({})}
          />
        </div>
        <section className="results">
          {/* CONCEPT: Callback Props
              Pass a function that writes the child's search text into the parent's q parameter. */}
          {/* CONCEPT: Parent-to-Child Communication
              Send the current URL search text back down as SearchBar's controlled value. */}
          <SearchBar
            value={params.get('q') || ''}
            onSearchChange={(v) => update('q', v)}
          />
          <div className="result-head">
            <h2>
              {category || 'All courses'} <small>{found.length}</small>
            </h2>
            <label>
              Sort by{' '}
              <select
                aria-label="Sort courses"
                value={sort}
                onChange={(e) => update('sort', e.target.value)}
              >
                <option value="">Featured</option>
                <option value="title">Title A–Z</option>
                <option value="title-desc">Title Z–A</option>
                <option value="price">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
            </label>
          </div>
          <div className="cards">
            {/* CONCEPT: List Rendering
                Render a card for each course on the current page. */}
            {visible.map((course) => (
              // CONCEPT: React Keys
              // Use the course ID so React can recognize the same card when sorting or filtering.
              // CONCEPT: Parent-to-Child Communication
              // Supply this card with the course, ownership flag and completion percentage.
              <CourseCard
                key={course.id}
                course={course}
                number={courses.indexOf(course) + 1}
                owned={purchased.has(course.id)}
                percent={progressFor(course, progress)}
              />
            ))}
          </div>
          {/* CONCEPT: Empty State
              Show reset guidance when no course matches the current filters. */}
          {!visible.length && (
            <div className="panel empty">
              <h2>No matching courses</h2>
              <p>Try another topic or clear your filters.</p>
              <button onClick={() => setParams({})}>Reset filters</button>
            </div>
          )}
          <div className="paging">
            <label>
              Per page{' '}
              <select
                value={size}
                onChange={(e) => update('size', e.target.value)}
              >
                {[5, 10, 20].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
            {/* CONCEPT: Sibling Communication
                Give Pagination the page and page count derived from the sibling filters. */}
            <Pagination
              page={page}
              pages={pages}
              onPageChange={(n) => update('page', String(n))}
            />
          </div>
        </section>
      </div>
    </DataGate>
  )
}
