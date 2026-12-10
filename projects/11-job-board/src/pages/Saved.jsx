import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { listSavedJobs, unsaveJob } from '../lib/jobs.js'
import JobCard from '../components/JobCard.jsx'

export default function Saved() {
  const [jobs, setJobs] = useState(null)

  useEffect(() => {
    let ignore = false
    listSavedJobs().then((data) => {
      if (!ignore) setJobs(data)
    })
    return () => {
      ignore = true
    }
  }, [])

  async function handleUnsave(jobId) {
    setJobs((list) => list.filter((job) => job.id !== jobId))
    await unsaveJob(jobId)
  }

  if (!jobs) return <p className="muted">Loading…</p>
  return (
    <>
      <h1>Saved jobs</h1>
      {jobs.length === 0 ? (
        <div className="empty">
          <p>No saved jobs yet. Tap the ☆ on any job to keep it here.</p>
          <Link to="/" className="btn">Browse jobs</Link>
        </div>
      ) : (
        <div className="job-list">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} saved onToggleSave={handleUnsave} />
          ))}
        </div>
      )}
    </>
  )
}
