import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { LuEye, LuEyeOff, LuGraduationCap } from 'react-icons/lu'
import { useAuth, useLearning, useNotice } from '../context/hooks'
import { findAccount } from '../services/authService'
import { save, read } from '../services/storage'

// CONCEPT: Props Destructuring
// Receive the label, controlled value and parent's change handler for this password field.
function PasswordField({
  label,
  value,
  onChange,
  minimum = 1,
  autoComplete = 'new-password',
}) {
  // CONCEPT: useState
  // Track whether this particular password input shows or masks its text.
  // CONCEPT: Local State
  // Toggling one password field leaves the other field's visibility independent.
  const [visible, setVisible] = useState(false)
  return (
    <label>
      {label}
      <span className="password">
        {/* CONCEPT: Controlled Input
            Display the parent's password value and send edits through its onChange prop. */}
        <input
          required
          minLength={minimum}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
        />
        {/* CONCEPT: Event Handling
            Toggle visibility without submitting the containing form. */}
        <button
          type="button"
          aria-label={(visible ? 'Hide ' : 'Show ') + label.toLowerCase()}
          onClick={() => setVisible(!visible)}
        >
          {visible ? <LuEyeOff /> : <LuEye />}
        </button>
      </span>
    </label>
  )
}
export default function AccountForm({ mode }) {
  // CONCEPT: Context API
  // Read account actions from the same provider that the route guards consume.
  const { user, users, login, register, resetPassword, updateProfile } =
    useAuth()
  const { purchased } = useLearning()
  const notice = useNotice()
  const navigate = useNavigate()
  // CONCEPT: useLocation
  // Read navigation state supplied by the protected route or previous account form.
  const { state } = useLocation()
  // CONCEPT: Restoring Requested Route
  // Accept a local return path from navigation state and otherwise choose the catalogue.
  const from =
    state?.from?.startsWith('/') && !state.from.startsWith('//')
      ? state.from
      : '/courses'
  // CONCEPT: useState
  // Keep the account form's controlled text and checkbox values together.
  const [fields, setFields] = useState({
    identity: '',
    username: user?.username || '',
    email: user?.email || '',
    password: '',
    confirm: '',
    remember: false,
    terms: false,
  })
  // CONCEPT: useState
  // Remember the current validation or sign-in failure message.
  const [error, setError] = useState('')
  // CONCEPT: useState
  // Track whether a pending submit should disable the account form's button.
  const [busy, setBusy] = useState(false)
  // CONCEPT: sessionStorage
  // Read this tab's reset handoff to identify the account being reset.
  const resetId = read('reset', '', sessionStorage)
  if (mode === 'reset' && !resetId)
    // CONCEPT: Declarative Navigation
    // Render a redirect when the password reset page lacks an account handoff.
    return <Navigate to="/forgot-password" replace state={{ from }} />
  const titles = {
    login: 'Welcome back',
    register: 'Create an account',
    forgot: 'Find your demo account',
    reset: 'Reset your demo password',
    profile: 'My profile',
  }
  // CONCEPT: Closure
  // The returned handler remembers the field name and updates that property when the input changes.
  function field(name) {
    return {
      value: fields[name],
      // CONCEPT: Synthetic Events
      // Read the edited input's value from React's change event.
      // CONCEPT: Immutable Object Update
      // Copy existing fields before replacing the one identified by name.
      onChange: (event) => setFields({ ...fields, [name]: event.target.value }),
    }
  }
  async function submit(event) {
    // CONCEPT: preventDefault()
    // Keep control of validation and navigation instead of letting the browser submit a document.
    // CONCEPT: Form Submission
    // Handle registration, sign-in and profile edits inside the mounted page.
    event.preventDefault()
    if (busy) return
    setError('')
    setBusy(true)
    // CONCEPT: try/catch
    // Show a service or validation error on the form so the learner can correct it.
    try {
      // CONCEPT: Form Validation
      // Require the repeated password to match for registration and reset.
      if (
        ['register', 'reset'].includes(mode) &&
        fields.password !== fields.confirm
      )
        throw new Error('Passwords must match.')
      if (mode === 'login')
        // CONCEPT: async/await
        // Wait for credential checking before returning to the intended page.
        await login(fields.identity, fields.password, fields.remember)
      if (mode === 'register')
        register(fields.username, fields.email, fields.password)
      if (mode === 'profile') {
        updateProfile(fields.username, fields.email)
        notice('Profile updated')
        return
      }
      if (mode === 'forgot') {
        const account = findAccount(users, fields.identity)
        if (!account)
          throw new Error('No demo account matches that username or email.')
        // CONCEPT: sessionStorage
        // Keep the fictional reset target in this tab between the two reset screens.
        save('reset', account.id, sessionStorage)
        navigate('/reset-password', { state: { from } })
        return
      }
      if (mode === 'reset') {
        resetPassword(resetId, fields.password)
        notice('Demo password updated')
        navigate('/login', { replace: true, state: { from } })
        return
      }
      // CONCEPT: Restoring Requested Route
      // Navigate back to the guarded destination after successful login or registration.
      navigate(from, { replace: true })
    } catch (problem) {
      setError(problem.message)
    // CONCEPT: finally
    // Release the busy flag on success, failure or an early return from this submission.
    } finally {
      setBusy(false)
    }
  }
  return (
    <section className="account panel">
      <span className="account-icon">
        <LuGraduationCap />
      </span>
      <h1>{titles[mode]}</h1>
      <p>
        {mode === 'profile'
          ? user.role + ' account · ' + purchased.size + ' purchased courses'
          : ['forgot', 'reset'].includes(mode)
            ? 'Local demo reset without identity verification. No email or OTP is sent.'
            : 'Use fictional credentials for this local learning demo.'}
      </p>
      {/* CONCEPT: Form Submission
          Handle the form's submit event for both the button and keyboard submission. */}
      <form onSubmit={submit}>
        {['login', 'forgot'].includes(mode) && (
          <label>
            Username or email
            <input required autoComplete="username" {...field('identity')} />
          </label>
        )}
        {['register', 'profile'].includes(mode) && (
          <>
            <label>
              Username
              {/* CONCEPT: Client-Side Validation
                  The browser checks required and minimum length before allowing this form to submit. */}
              <input
                required
                minLength="3"
                autoComplete="username"
                {...field('username')}
              />
            </label>
            <label>
              Email
              <input
                required
                type="email"
                autoComplete="email"
                {...field('email')}
              />
            </label>
          </>
        )}
        {/* CONCEPT: Parent-to-Child Communication
            Supply PasswordField with the current password and its named update handler. */}
        {['login', 'register', 'reset'].includes(mode) && (
          <PasswordField
            label="Password"
            minimum={mode === 'login' ? 1 : 8}
            autoComplete={
              mode === 'login' ? 'current-password' : 'new-password'
            }
            {...field('password')}
          />
        )}
        {['register', 'reset'].includes(mode) && (
          <PasswordField
            label="Confirm password"
            minimum={8}
            {...field('confirm')}
          />
        )}
        {mode === 'login' && (
          <div className="form-row">
            <label className="check">
              {/* CONCEPT: Remember Me
                  Feed this checkbox's checked value into the session storage choice at login. */}
              <input
                type="checkbox"
                checked={fields.remember}
                onChange={(e) =>
                  setFields({ ...fields, remember: e.target.checked })
                }
              />{' '}
              Remember me
            </label>
            <Link to="/forgot-password" state={{ from }}>
              Forgot password?
            </Link>
          </div>
        )}
        {mode === 'register' && (
          <label className="check">
            <input
              required
              type="checkbox"
              checked={fields.terms}
              onChange={(e) =>
                setFields({ ...fields, terms: e.target.checked })
              }
            />{' '}
            I agree to use this educational demo with fictional information.
          </label>
        )}
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <button className="primary" disabled={busy}>
          {busy
            ? 'Please wait…'
            : {
                login: 'Log in',
                register: 'Register',
                forgot: 'Find account',
                reset: 'Update password',
                profile: 'Save changes',
              }[mode]}
        </button>
      </form>
      {mode === 'login' && (
        <>
          <p>
            New here?{' '}
            <Link to="/register" state={{ from }}>
              Register
            </Link>
          </p>
          <details>
            <summary>Demo accounts</summary>
            <ul>
              <li>student1 / Student@123 · owns HTML and CSS</li>
              <li>student2 / Student@123 · new student</li>
              <li>admin / Admin@123 · administrator</li>
            </ul>
          </details>
        </>
      )}
      {['register', 'forgot', 'reset'].includes(mode) && (
        <Link to="/login" state={{ from }}>
          Back to login
        </Link>
      )}
    </section>
  )
}
