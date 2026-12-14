import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth, useLearning, useCatalogue } from '../context/hooks'
import { Confirm, PageTitle } from '../components/Common'
import { hasPreference, preference } from '../services/storage'

export default function Admin() {
  const { users, resetDemo } = useAuth()
  const { allOrders } = useLearning()
  const { courses } = useCatalogue()
  // CONCEPT: useState
  // Initialize the displayed preference by reading the browser cookie.
  const [cookie, setCookie] = useState(hasPreference)
  // CONCEPT: useState
  // Track whether the administrator is reviewing the destructive reset confirmation.
  const [confirm, setConfirm] = useState(false)
  const navigate = useNavigate()
  function changeCookie(value) {
    // CONCEPT: Cookies
    // Write the non-sensitive preference, then reread the browser's stored value.
    preference(value)
    setCookie(hasPreference())
  }
  const count = (orders) =>
    // CONCEPT: Array.reduce()
    // Sum line-item counts to show how many course entries were purchased.
    orders.reduce((sum, order) => sum + order.items.length, 0)
  return (
    <>
      <PageTitle title="Admin Dashboard">Local marketplace activity</PageTitle>
      <div className="stats">
        {[
          ['Courses', courses.length],
          ['Users', users.length],
          ['Orders', allOrders.length],
          ['Purchased entries', count(allOrders)],
        ].map(([label, n]) => (
          <div key={label}>
            <strong>{n}</strong>
            {label}
          </div>
        ))}
      </div>
      <section className="panel table-scroll">
        <h2>Demo users</h2>
        <table>
          <thead>
            <tr>
              {['Username', 'Email', 'Role', 'Purchases'].map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* CONCEPT: React Keys
                Keep each table row associated with its stable account ID. */}
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{count(allOrders.filter((o) => o.userId === user.id))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="panel">
        <h2>Browser storage lab</h2>
        <p>
          Users, orders, progress and carts use local storage. Remember me
          selects local storage for the session. Otherwise the session stays in
          this tab.
        </p>
        <p>
          Preference cookie: <b>{cookie ? 'compact' : 'unset'}</b> · expires
          after one day
        </p>
        <div className="actions">
          <button onClick={() => changeCookie(true)}>Set cookie</button>
          <button onClick={() => setCookie(hasPreference())}>
            Read cookie
          </button>
          <button onClick={() => changeCookie(false)}>Delete cookie</button>
        </div>
      </section>
      <section className="panel">
        <h2>Restore demo accounts</h2>
        <button className="danger" onClick={() => setConfirm(true)}>
          Reset demo data
        </button>
      </section>
      {/* CONCEPT: Conditional Rendering
          Mount the confirmation dialog only while reset confirmation is requested. */}
      {confirm && (
        <Confirm
          title="Reset demo data?"
          onClose={() => setConfirm(false)}
          onConfirm={() => {
            // CONCEPT: Callback Function
            // Call the role-checked reset action only after the administrator confirms.
            // CONCEPT: Child-to-Parent Communication
            // Handle Confirm's acceptance in Admin by resetting the demo and returning to the catalogue.
            resetDemo()
            navigate('/', { replace: true })
          }}
        >
          This removes registered accounts, carts, orders and progress, restores
          the original demo purchases and signs you out.
        </Confirm>
      )}
    </>
  )
}
