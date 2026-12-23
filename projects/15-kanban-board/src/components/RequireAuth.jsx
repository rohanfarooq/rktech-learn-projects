import { Navigate, Outlet, useLocation } from 'react-router'
import { useSession } from '../session/SessionContext.js'

// Pages inside this route need a logged-in user
export default function RequireAuth() {
  const { session, loading } = useSession()
  const location = useLocation()

  if (loading) return <p className="muted">Loading…</p>
  if (!session)
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}
