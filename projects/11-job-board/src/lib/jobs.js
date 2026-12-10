import { supabase } from './supabase.js'

export const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship']
export const PAGE_SIZE = 10

// Build the list query from the filters in the URL
export async function listJobs({ q = '', type = '', remote = false, page = 1 }) {
  const from = (page - 1) * PAGE_SIZE
  const to = from + PAGE_SIZE - 1

  let query = supabase
    .from('jobs')
    .select('id, title, company, location, type, remote, salary, created_at', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, to)

  const words = q.trim().toLowerCase()
  if (words) query = query.ilike('search', `%${words}%`)
  if (type) query = query.eq('type', type)
  if (remote) query = query.eq('remote', true)

  const { data, count, error } = await query
  if (error) throw error
  return { jobs: data, count, pages: Math.max(1, Math.ceil(count / PAGE_SIZE)) }
}

export async function getJob(id) {
  const { data, error } = await supabase.from('jobs').select('*').eq('id', id).maybeSingle()
  if (error) throw error
  return data // null when the id doesn't exist
}

export async function createJob(job) {
  const { data, error } = await supabase.from('jobs').insert(job).select().single()
  if (error) throw error
  return data
}

export async function updateJob(id, job) {
  const { data, error } = await supabase.from('jobs').update(job).eq('id', id).select()
  if (error) throw error
  // Row Level Security doesn't send an error, it just changes 0 rows
  if (data.length === 0) throw new Error('You can only edit your own job posts.')
  return data[0]
}

export async function deleteJob(id) {
  const { data, error } = await supabase.from('jobs').delete().eq('id', id).select('id')
  if (error) throw error
  if (data.length === 0) throw new Error('You can only delete your own job posts.')
}

export async function listMyJobs(userId) {
  const { data, error } = await supabase
    .from('jobs')
    .select('id, title, company, location, type, remote, salary, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function listSavedIds() {
  const { data, error } = await supabase.from('saved_jobs').select('job_id')
  if (error) throw error
  return data.map((row) => row.job_id)
}

export async function listSavedJobs() {
  const { data, error } = await supabase
    .from('saved_jobs')
    .select('created_at, jobs (id, title, company, location, type, remote, salary, created_at)')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data.map((row) => row.jobs)
}

export async function saveJob(jobId) {
  const { error } = await supabase.from('saved_jobs').insert({ job_id: jobId })
  if (error) throw error
}

export async function unsaveJob(jobId) {
  const { error } = await supabase.from('saved_jobs').delete().eq('job_id', jobId)
  if (error) throw error
}
