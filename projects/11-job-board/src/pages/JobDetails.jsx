import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { deleteJob, getJob } from '../lib/jobs.js'
import { timeAgo } from '../lib/format.js'
import { useSession } from '../session/SessionContext.js'
import { useSavedJobs } from '../lib/useSavedJobs.js'

export default function JobDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { session } = useSession()
  const { savedIds, toggleSave } = useSavedJobs()
  const [job, setJob] = useState(undefined) // undefined = loading, null = not found
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false
    getJob(id)
      .then((data) => {
        if (!ignore) setJob(data)
      })
      .catch((err) => {
        if (!ignore) setError(err.message)
      })
    return () => {
      ignore = true
    }
  }, [id])

  async function handleDelete() {
    if (!confirm('Delete this job post?')) return
    try {
      await deleteJob(job.id)
      navigate('/my-jobs')
    } catch (err) {
      setError(err.message)
    }
  }

  if (error) return <p className="error">{error}</p>
  if (job === undefined) return <p className="muted">Loading…</p>
  if (job === null) {
    return (
      <div className="empty">
        <h1>Job not found</h1>
        <p className="muted">It may have been filled and deleted.</p>
        <Link to="/" className="btn">See all jobs</Link>
      </div>
    )
  }

  const isOwner = session?.user.id === job.user_id
  const saved = savedIds.includes(job.id)

  return (
    <article className="card details">
      <Link to="/" className="back">← All jobs</Link>
      <h1>{job.title}</h1>
      <p className="muted">
        {job.company} · {job.location} · posted {timeAgo(job.created_at)}
      </p>
      <div className="tags">
        <span className="tag">{job.type}</span>
        {job.remote && <span className="tag tag-green">Remote</span>}
        {job.salary && <span className="tag tag-gold">{job.salary}</span>}
      </div>
      <p className="description">{job.description}</p>
      <div className="actions">
        <a className="btn" href={job.apply_url} target="_blank" rel="noreferrer">
          Apply now
        </a>
        {toggleSave && (
          <button className="btn btn-ghost" onClick={() => toggleSave(job.id)} aria-pressed={saved}>
            {saved ? '★ Saved' : '☆ Save'}
          </button>
        )}
        {isOwner && (
          <>
            <Link className="btn btn-ghost" to={`/jobs/${job.id}/edit`}>Edit</Link>
            <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
          </>
        )}
      </div>
    </article>
  )
}
