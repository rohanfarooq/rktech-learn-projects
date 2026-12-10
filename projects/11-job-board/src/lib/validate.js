import { JOB_TYPES } from './jobs.js'

// Same rules as the checks in supabase/schema.sql, so people see errors before saving
export function validateJob(job) {
  const errors = {}
  const len = (s) => s.trim().length
  if (len(job.title) < 3 || len(job.title) > 100) errors.title = 'Title needs 3 to 100 characters.'
  if (len(job.company) < 2 || len(job.company) > 80) errors.company = 'Company needs 2 to 80 characters.'
  if (len(job.location) < 2 || len(job.location) > 80) errors.location = 'Location needs 2 to 80 characters.'
  if (!JOB_TYPES.includes(job.type)) errors.type = 'Pick a job type.'
  if (len(job.salary) > 50) errors.salary = 'Keep the salary under 50 characters.'
  if (len(job.description) < 20) errors.description = 'Describe the job in at least 20 characters.'
  if (len(job.description) > 5000) errors.description = 'Keep the description under 5000 characters.'
  if (!/^(https:\/\/|mailto:)/.test(job.apply_url.trim())) errors.apply_url = 'Use a link that starts with https:// or mailto:'
  return errors
}

// Trim every text field and turn an empty salary into null
export function cleanJob(job) {
  return {
    title: job.title.trim(),
    company: job.company.trim(),
    location: job.location.trim(),
    type: job.type,
    remote: job.remote,
    salary: job.salary.trim() || null,
    description: job.description.trim(),
    apply_url: job.apply_url.trim(),
  }
}
