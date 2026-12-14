// CONCEPT: ES Modules
// Import React's development checks and class base into the browser entry module.
import { StrictMode, Component } from 'react'
// CONCEPT: Named Import
// The braces select createRoot from the React DOM client package.
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
// CONCEPT: Default Import
// Providers is the default export of the provider composition module.
import Providers from './context/Providers'
import App from './App'
import './index.css'

// CONCEPT: Error Boundary
// This class renders recovery UI if rendering a descendant throws.
class ErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (
      <main className="panel">
        <h1>Unable to display this page</h1>
        <a href={import.meta.env.BASE_URL}>Return to catalogue</a>
      </main>
    ) : (
      this.props.children
    )
  }
}
// CONCEPT: createRoot
// Connect React to the root element supplied by index.html.
// CONCEPT: root.render
// Schedule the router, providers and page tree on the newly created root.
createRoot(document.getElementById('root')).render(
  // CONCEPT: StrictMode
  // Repeat development renders and effect setup/cleanup to reveal impure work.
  <StrictMode>
    <ErrorBoundary>
      {/* CONCEPT: Router Initialization
          Read browser history inside the configured base path before matching pages. */}
      {/* CONCEPT: BrowserRouter
          Make the current location and navigation methods available to descendants. */}
      <BrowserRouter basename={import.meta.env.BASE_URL} useTransitions={false}>
        {/* CONCEPT: Application Providers
            Install account, catalogue, learning, cart and notice state around App. */}
        <Providers>
          {/* CONCEPT: Component Rendering
              React calls App to obtain the route tree for this location. */}
          <App />
        </Providers>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
)
