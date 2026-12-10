import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { getJob, updateJob } from '../lib/jobs.js'
import { useSession } from '../session/SessionContext.js'
import JobForm from '../components/JobForm.jsx'

export default function EditJob() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { session } = useSession()
  const [job, setJob] = useState(undefined)

  useEffect(() => {
    let ignore = false
    getJob(id).then((data) => {
      if (!ignore) setJob(data)
    })
    return () => {
      ignore = true
    }
  }, [id])

  async function handleSubmit(changes) {
    await updateJob(id, changes)
    navigate(`/jobs/${id}`)
  }

  if (job === undefined) return <p className="muted">Loading…</p>
  if (job === null) return <p className="error">Job not found.</p>
  if (job.user_id !== session.user.id) return <p className="error">You can only edit your own job posts.</p>

  return (
    <>
      <h1>Edit job</h1>
      <JobForm initial={job} submitLabel="Save changes" onSubmit={handleSubmit} />
    </>
  )
}
