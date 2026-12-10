import { useEffect, useState } from 'react'
import { listSavedIds, saveJob, unsaveJob } from './jobs.js'
import { useSession } from '../session/SessionContext.js'

// The ids of the jobs the logged-in user saved, plus a toggle function
export function useSavedJobs() {
  const { session } = useSession()
  const [savedIds, setSavedIds] = useState([])
  const userId = session?.user.id

  useEffect(() => {
    if (!userId) return
    let ignore = false
    listSavedIds().then((ids) => {
      if (!ignore) setSavedIds(ids)
    })
    return () => {
      ignore = true
    }
  }, [userId])

  async function toggleSave(jobId) {
    if (savedIds.includes(jobId)) {
      setSavedIds((ids) => ids.filter((id) => id !== jobId))
      await unsaveJob(jobId)
    } else {
      setSavedIds((ids) => [...ids, jobId])
      await saveJob(jobId)
    }
  }

  return { savedIds: userId ? savedIds : [], toggleSave: userId ? toggleSave : null }
}
