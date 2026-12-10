import { Link, NavLink, Outlet, useNavigate } from 'react-router'
import { supabase } from '../lib/supabase.js'
import { useSession } from '../session/SessionContext.js'

export default function Layout() {
  const { session } = useSession()
  const navigate = useNavigate()

  async function logOut() {
    // Leave protected pages first, or RequireAuth sends you to /login
    navigate('/')
    await supabase.auth.signOut()
  }

  return (
    <>
      <header className="header">
        <Link to="/" className="logo">
          <span className="logo-mark">H</span> HireBoard
        </Link>
        <nav className="nav">
          <NavLink to="/" end>Jobs</NavLink>
          {session ? (
            <>
              <NavLink to="/saved">Saved</NavLink>
              <NavLink to="/my-jobs">My posts</NavLink>
              <NavLink to="/post" className="btn btn-small">Post a job</NavLink>
              <button className="link-btn" onClick={logOut}>Log out</button>
            </>
          ) : (
            <NavLink to="/login" className="btn btn-small">Log in</NavLink>
          )}
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  )
}
