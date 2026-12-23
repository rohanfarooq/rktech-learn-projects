import { Link, Outlet, useNavigate } from 'react-router'
import { supabase } from '../lib/supabase.js'
import { useSession } from '../session/SessionContext.js'

export default function Layout() {
  const { session } = useSession()
  const navigate = useNavigate()

  async function logOut() {
    await supabase.auth.signOut()
    navigate('/login', { replace: true })
  }

  return (
    <>
      <header className="header">
        <Link to="/" className="logo">
          <span className="logo-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>{' '}
          FlowBoard
        </Link>
        {session && (
          <nav className="nav">
            <span className="muted email">{session.user.email}</span>
            <button className="link-btn" onClick={logOut}>
              Log out
            </button>
          </nav>
        )}
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  )
}
