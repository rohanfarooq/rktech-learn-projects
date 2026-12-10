import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { listJobs } from '../lib/jobs.js'
import { useSavedJobs } from '../lib/useSavedJobs.js'
import Filters from '../components/Filters.jsx'
import JobCard from '../components/JobCard.jsx'
import Pagination from '../components/Pagination.jsx'

export default function Jobs() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const type = params.get('type') ?? ''
  const remote = params.get('remote') === '1'
  const page = Math.max(1, Number(params.get('page')) || 1)

  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const { savedIds, toggleSave } = useSavedJobs()

  useEffect(() => {
    let ignore = false
    listJobs({ q, type, remote, page })
      .then((r) => {
        if (!ignore) {
          setResult(r)
          setError(null)
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message)
      })
    return () => {
      ignore = true
    }
  }, [q, type, remote, page])

  // Change one filter, keep the others, and go back to page 1
  function update(changes) {
    const next = { q, type, remote, page: 1, ...changes }
    const p = {}
    if (next.q) p.q = next.q
    if (next.type) p.type = next.type
    if (next.remote) p.remote = '1'
    if (next.page > 1) p.page = String(next.page)
    setParams(p)
  }

  return (
    <>
      <section className="hero">
        <h1>Find your next job</h1>
        <p className="muted">Real jobs posted by real people. Log in to post your own.</p>
      </section>
      <Filters key={q} q={q} type={type} remote={remote} onChange={update} />
      {error && <p className="error">Couldn't load jobs: {error}</p>}
      {!error && !result && <p className="muted">Loading jobs…</p>}
      {result && (
        <>
          <p className="muted count">
            {result.count} {result.count === 1 ? 'job' : 'jobs'} found
          </p>
          {result.jobs.length === 0 ? (
            <div className="empty">
              <p>No jobs match your search.</p>
              <button className="btn btn-ghost" onClick={() => setParams({})}>Clear filters</button>
            </div>
          ) : (
            <div className="job-list">
              {result.jobs.map((job) => (
                <JobCard key={job.id} job={job} saved={savedIds.includes(job.id)} onToggleSave={toggleSave} />
              ))}
            </div>
          )}
          <Pagination page={page} pages={result.pages} onPage={(n) => update({ page: n })} />
        </>
      )}
    </>
  )
}
