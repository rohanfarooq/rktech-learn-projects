import { Link } from 'react-router'

export default function NotFound() {
  return (
    <div className="empty">
      <h1>404: page not found</h1>
      <Link to="/" className="btn">Back to jobs</Link>
    </div>
  )
}
