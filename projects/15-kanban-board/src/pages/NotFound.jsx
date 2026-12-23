import { Link } from 'react-router'

export default function NotFound() {
  return (
    <div className="card center">
      <h1>Page not found</h1>
      <p className="muted">That page doesn't exist.</p>
      <Link to="/" className="btn">
        Back to my boards
      </Link>
    </div>
  )
}
