import { Link } from 'react-router-dom'
import { LuBookOpen, LuArrowRight } from 'react-icons/lu'
import { useCatalogue } from '../context/hooks'

// CONCEPT: Component Reusability
// Reuse this empty-state panel across an empty cart, missing courses and empty orders.
export function Empty({
  title,
  children,
  // CONCEPT: Default Parameter Values
  // Send the learner back to the catalogue unless the caller supplies another destination.
  to = '/courses',
  action = 'Browse courses',
}) {
  return (
    <section className="panel empty">
      <LuBookOpen />
      <h2>{title}</h2>
      {/* CONCEPT: Children Prop
          Insert the optional guidance supplied between the caller's Empty tags. */}
      {children}
      <Link className="btn primary" to={to}>
        {action} <LuArrowRight />
      </Link>
    </section>
  )
}
// CONCEPT: Functional Component
// DataGate chooses which UI to return from the shared catalogue request state.
export function DataGate({ children }) {
  // CONCEPT: Avoiding Prop Drilling
  // Read loading, error and retry from the provider instead of forwarding them through each route.
  const { loading, error, retry } = useCatalogue()
  // CONCEPT: Loading State
  // Render pending feedback before descendants attempt to read course records.
  if (loading)
    return (
      // CONCEPT: Tailwind CSS Utility Classes
      // Align the indicator and message with flex layout, centered items and a gap.
      <p role="status" className="panel flex items-center gap-3">
        <span
          aria-hidden="true"
          className="size-4 rounded-full border-2 border-violet-200 border-t-violet-700 motion-safe:animate-spin"
        />
        Loading courses…
      </p>
    )
  // CONCEPT: Error State
  // Replace the content with the request failure and a retry button.
  if (error)
    return (
      <div className="panel" role="alert">
        <h2>Couldn’t load the catalogue</h2>
        <p>{error}</p>
        <button onClick={retry}>Try again</button>
      </div>
    )
  // CONCEPT: Component Composition
  // Once the data is ready, render the subtree the caller placed inside DataGate.
  return children
}
export function Confirm({ title, children, onConfirm, onClose }) {
  return (
    <dialog
      ref={(node) => {
        // CONCEPT: DOM Interaction
        // Open the mounted HTML dialog using the browser's showModal method.
        if (node && !node.open) node.showModal()
      }}
      onCancel={onClose}
      aria-label={title}
    >
      <h2>{title}</h2>
      <p>{children}</p>
      <div className="actions">
        <button autoFocus onClick={onClose}>
          Cancel
        </button>
        {/* CONCEPT: Callback Props
            Invoke the parent's confirmation action when the user accepts the dialog. */}
        {/* CONCEPT: Child-to-Parent Communication
            The reusable dialog reports acceptance through onConfirm; its parent chooses what to change. */}
        <button className="danger" onClick={onConfirm}>
          Confirm
        </button>
      </div>
    </dialog>
  )
}
// CONCEPT: Named Export
// Allow pages to import PageTitle alongside the other reusable components.
export function PageTitle({ title, children }) {
  return (
    <div className="page-title">
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  )
}
