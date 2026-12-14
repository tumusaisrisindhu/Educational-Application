import { useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { LuCheck, LuTrash2 } from 'react-icons/lu'
import { useCart, useLearning, useNotice } from '../context/hooks'
import { Empty, Confirm, PageTitle } from '../components/Common'
import { money, sumPrices } from '../utils/format'

// CONCEPT: Props Destructuring
// Receive a receipt or cart item and its optional removal callback.
function ItemRow({ item, onRemove }) {
  return (
    <div className="item-row">
      <b>{item.title}</b>
      <span>{money(item.price)}</span>
      {/* CONCEPT: Short-Circuit Evaluation
          Only show the remove control when a parent supplied a removal action. */}
      {onRemove && (
        // CONCEPT: Child-to-Parent Communication
        // The row sends its own item ID to Basket when the remove button is clicked.
        <button
          aria-label={'Remove ' + item.title}
          onClick={() => onRemove(item.id)}
        >
          <LuTrash2 />
        </button>
      )}
    </div>
  )
}
// CONCEPT: Default Parameter Values
// Basket presents a shopping cart unless the checkout route opts into payment mode.
export function Basket({ checkout = false }) {
  // CONCEPT: Shared State
  // Read the same items and derived total used by the header and checkout.
  const { items, total, remove, clear } = useCart()
  const { purchase } = useLearning()
  const notify = useNotice()
  const navigate = useNavigate()
  // CONCEPT: useState
  // Track whether the learner has opened the clear-cart confirmation.
  const [confirm, setConfirm] = useState(false)
  // CONCEPT: useState
  // Disable the payment button while confirmation is being handled.
  const [busy, setBusy] = useState(false)
  // CONCEPT: useRef
  // Keep an immediate submission lock across renders without using it to draw the button.
  const lock = useRef(false)
  function pay() {
    // CONCEPT: Duplicate Prevention
    // Ignore another confirmation while the first one is being handled.
    if (lock.current) return
    lock.current = true
    setBusy(true)
    try {
      // CONCEPT: Simulated Payment
      // Create a local order from eligible cart items when the learner confirms.
      const id = purchase(items)
      clear()
      // CONCEPT: Programmatic Navigation
      // Replace checkout with a receipt URL containing the new order ID.
      navigate('/purchase-success?order=' + id, { replace: true })
    } catch (error) {
      notify(error.message)
      setBusy(false)
      lock.current = false
    }
  }
  return (
    <div className="reading">
      <PageTitle title={checkout ? 'Checkout' : 'Shopping cart'}>
        {checkout
          ? 'Simulated payment. No payment details are required.'
          : 'Review the courses in your cart.'}
      </PageTitle>
      {/* CONCEPT: Empty State
          Show catalogue navigation when there are no courses to buy. */}
      {!items.length ? (
        <Empty title="Your cart is empty" />
      ) : (
        <section className="panel">
          <h2>
            {items.length} {items.length === 1 ? 'course' : 'courses'}
          </h2>
          {/* CONCEPT: Parent-to-Child Communication
              Give each ItemRow a cart item and a removal callback only in cart mode. */}
          {items.map((item) => (
            <ItemRow
              key={item.id}
              item={item}
              onRemove={
                checkout
                  ? undefined
                  : (id) => {
                      // CONCEPT: Child-to-Parent Communication
                      // Receive the child's ID, dispatch the removal and show the result.
                      remove(id)
                      notify('Course removed')
                    }
              }
            />
          ))}
          {checkout && (
            <div className="item-row">
              <span>Subtotal</span>
              <span>{money(total)}</span>
            </div>
          )}
          <div className="item-row">
            <h2>Total</h2>
            <strong>{money(total)}</strong>
          </div>
          <div className="actions">
            {checkout ? (
              <>
                <Link className="btn" to="/cart">
                  Back to cart
                </Link>
                <button className="primary" disabled={busy} onClick={pay}>
                  Confirm payment
                </button>
              </>
            ) : (
              <>
                <Link className="btn primary" to="/checkout">
                  Proceed to checkout
                </Link>
                <Link to="/courses">Continue shopping</Link>
                <button onClick={() => setConfirm(true)}>Clear cart</button>
              </>
            )}
          </div>
        </section>
      )}
      {confirm && (
        <Confirm
          title="Clear your cart?"
          onClose={() => setConfirm(false)}
          onConfirm={() => {
            clear()
            setConfirm(false)
            notify('Cart cleared')
          }}
        >
          Remove all courses from your cart.
        </Confirm>
      )}
    </div>
  )
}
function Receipt({ order }) {
  return (
    <article className="panel receipt">
      <span className="success">
        <LuCheck /> {order.status}
      </span>
      <h2>Order details</h2>
      <p>
        Order ID · {order.id}
        <br />
        {/* CONCEPT: Date
            Format the stored purchase instant as a readable date in the receipt. */}
        {new Date(order.date).toLocaleDateString('en-IN', {
          dateStyle: 'long',
        })}
      </p>
      {order.items.map((item) => (
        <ItemRow key={item.id} item={item} />
      ))}
      <div className="item-row">
        <b>Total paid</b>
        <strong>{money(sumPrices(order.items))}</strong>
      </div>
    </article>
  )
}
export function Success() {
  // CONCEPT: useSearchParams
  // Read the order identifier from the receipt URL, including after a refresh.
  const [params] = useSearchParams()
  const { orders } = useLearning()
  // CONCEPT: Resource Ownership
  // Find the receipt only among this signed-in user's orders.
  const order = orders.find((item) => item.id === params.get('order'))
  if (!order)
    return (
      <Empty title="No matching order" to="/my-orders" action="My orders" />
    )
  return (
    <div className="reading">
      <PageTitle title="Purchase successful">
        Your new courses are ready.
      </PageTitle>
      {/* CONCEPT: Props
          Pass the matched purchase snapshot to Receipt for read-only display. */}
      <Receipt order={order} />
      <div className="actions">
        <Link className="btn primary" to="/my-learning">
          Go to My Learning
        </Link>
        <Link to="/courses">Continue shopping</Link>
      </div>
    </div>
  )
}
export function Orders() {
  const { orders } = useLearning()
  return (
    <div className="reading">
      <PageTitle title="My Orders" />
      {orders.length ? (
        // CONCEPT: Spread Operator
        // Copy the order history before reversing it for newest-first display.
        [...orders]
          .reverse()
          .map((order) => <Receipt key={order.id} order={order} />)
      ) : (
        <Empty title="No orders yet" />
      )}
    </div>
  )
}
