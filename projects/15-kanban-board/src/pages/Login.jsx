import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router'
import { supabase } from '../lib/supabase.js'
import { useSession } from '../session/SessionContext.js'

export default function Login() {
  const { session } = useSession()
  const navigate = useNavigate()
  const location = useLocation()
  const goTo = location.state?.from ?? '/'
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState(null)
  const [busy, setBusy] = useState(false)

  if (session) return <Navigate to={goTo} replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setBusy(true)
    setMessage(null)
    const { data, error } =
      mode === 'login'
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password })
    setBusy(false)
    if (error) return setMessage(error.message)
    // With "Confirm email" on, sign up gives a user but no session yet
    if (!data.session)
      return setMessage('Check your inbox to confirm your email, then log in.')
    navigate(goTo, { replace: true })
  }

  return (
    <form className="card form auth" onSubmit={handleSubmit}>
      <h1>{mode === 'login' ? 'Log in' : 'Create an account'}</h1>
      <label className="field">
        <span>Email</span>
        <input
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <label className="field">
        <span>Password</span>
        <input
          type="password"
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      {message && <p className="error">{message}</p>}
      <button className="btn" type="submit" disabled={busy}>
        {busy ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Sign up'}
      </button>
      <button
        type="button"
        className="link-btn"
        onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
      >
        {mode === 'login'
          ? 'New here? Create an account'
          : 'Have an account? Log in'}
      </button>
    </form>
  )
}
