import { useNavigate } from 'react-router'
import { createJob } from '../lib/jobs.js'
import JobForm from '../components/JobForm.jsx'

export default function PostJob() {
  const navigate = useNavigate()

  async function handleSubmit(job) {
    const created = await createJob(job)
    navigate(`/jobs/${created.id}`)
  }

  return (
    <>
      <h1>Post a job</h1>
      <JobForm submitLabel="Publish job" onSubmit={handleSubmit} />
    </>
  )
}
