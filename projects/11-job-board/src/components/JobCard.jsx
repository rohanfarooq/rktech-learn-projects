import { Link } from 'react-router'
import { timeAgo } from '../lib/format.js'

export default function JobCard({ job, saved, onToggleSave }) {
  return (
    <article className="card job-card">
      <div className="company-badge" aria-hidden="true">{job.company[0].toUpperCase()}</div>
      <div className="job-main">
        <h2 className="job-title">
          <Link to={`/jobs/${job.id}`}>{job.title}</Link>
        </h2>
        <p className="muted">
          {job.company} · {job.location}
        </p>
        <div className="tags">
          <span className="tag">{job.type}</span>
          {job.remote && <span className="tag tag-green">Remote</span>}
          {job.salary && <span className="tag tag-gold">{job.salary}</span>}
          <span className="time">{timeAgo(job.created_at)}</span>
        </div>
      </div>
      {onToggleSave && (
        <button
          className={saved ? 'save-btn saved' : 'save-btn'}
          onClick={() => onToggleSave(job.id)}
          aria-pressed={saved}
          aria-label={saved ? `Unsave ${job.title}` : `Save ${job.title}`}
        >
          {saved ? '★' : '☆'}
        </button>
      )}
    </article>
  )
}
