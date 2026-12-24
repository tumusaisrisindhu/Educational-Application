import { useEffect, useState } from 'react'
import { AuthContext } from './hooks'
import { getSession, postAuth } from '../services/sessionApi'

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)
  const [sessionError, setSessionError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function restoreSession() {
      try {
        const data = await getSession(controller.signal)
        if (!controller.signal.aborted) setUser(data.user)
      } catch (error) {
        if (!controller.signal.aborted) setSessionError(error.message)
      } finally {
        if (!controller.signal.aborted) setReady(true)
      }
    }

    restoreSession()
    return () => controller.abort()
  }, [])

  async function login(identity, password, remember) {
    const data = await postAuth('login', { identity, password, remember })
    setUser(data.user)
  }

  async function register(username, email, password, confirm) {
    const data = await postAuth('register', {
      username,
      email,
      password1: password,
      password2: confirm,
    })
    setUser(data.user)
  }

  async function logout() {
    await postAuth('logout')
    setUser(null)
  }

  if (!ready) return <p role="status">Checking your session…</p>

  if (sessionError) {
    return (
      <div role="alert">
        <p>{sessionError}</p>
        <button onClick={() => window.location.reload()}>Try again</button>
      </div>
    )
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}