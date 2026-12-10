import { useState } from 'react'
import { JOB_TYPES } from '../lib/jobs.js'
import { cleanJob, validateJob } from '../lib/validate.js'

const EMPTY = { title: '', company: '', location: '', type: 'Full-time', remote: false, salary: '', description: '', apply_url: '' }

export default function JobForm({ initial = EMPTY, submitLabel, onSubmit }) {
  const [job, setJob] = useState({ ...EMPTY, ...initial, salary: initial.salary ?? '' })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState(null)
  const [saving, setSaving] = useState(false)

  // One change handler for every field: the input's name says which field it is
  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setJob((j) => ({ ...j, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const found = validateJob(job)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setSaving(true)
    setServerError(null)
    try {
      await onSubmit(cleanJob(job))
    } catch (err) {
      setServerError(err.message)
      setSaving(false)
    }
  }

  const field = (name, label, props = {}) => (
    <label className="field">
      <span>{label}</span>
      <input name={name} value={job[name]} onChange={handleChange} aria-invalid={!!errors[name]} {...props} />
      {errors[name] && <small className="error">{errors[name]}</small>}
    </label>
  )

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      {field('title', 'Job title', { placeholder: 'Junior React Developer' })}
      {field('company', 'Company', { placeholder: 'Acme Inc.' })}
      <div className="row">
        {field('location', 'Location', { placeholder: 'Lahore, Pakistan' })}
        <label className="field">
          <span>Type</span>
          <select name="type" value={job.type} onChange={handleChange}>
            {JOB_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="check">
        <input type="checkbox" name="remote" checked={job.remote} onChange={handleChange} />
        Remote is OK
      </label>
      {field('salary', 'Salary (optional)', { placeholder: '$40k - $55k' })}
      <label className="field">
        <span>Description</span>
        <textarea name="description" rows="7" value={job.description} onChange={handleChange} aria-invalid={!!errors.description} />
        {errors.description && <small className="error">{errors.description}</small>}
      </label>
      {field('apply_url', 'How to apply (link or mailto:)', { placeholder: 'https://acme.com/careers' })}
      {serverError && <p className="error">{serverError}</p>}
      <button className="btn" type="submit" disabled={saving}>
        {saving ? 'Saving…' : submitLabel}
      </button>
    </form>
  )
}
