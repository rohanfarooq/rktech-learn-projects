import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { listMyJobs } from '../lib/jobs.js'
import { useSession } from '../session/SessionContext.js'
import JobCard from '../components/JobCard.jsx'

export default function MyJobs() {
  const { session } = useSession()
  const [jobs, setJobs] = useState(null)
  const userId = session.user.id

  useEffect(() => {
    let ignore = false
    listMyJobs(userId).then((data) => {
      if (!ignore) setJobs(data)
    })
    return () => {
      ignore = true
    }
  }, [userId])

  if (!jobs) return <p className="muted">Loading…</p>
  return (
    <>
      <h1>My job posts</h1>
      {jobs.length === 0 ? (
        <div className="empty">
          <p>You haven't posted any jobs yet.</p>
          <Link to="/post" className="btn">Post your first job</Link>
        </div>
      ) : (
        <div className="job-list">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </>
  )
}
