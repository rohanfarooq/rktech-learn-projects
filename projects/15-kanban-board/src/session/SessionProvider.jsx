import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { SessionContext } from './SessionContext.js'

export default function SessionProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 1. Is someone already logged in?
    //    (Supabase keeps the session in localStorage)
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    // 2. Keep listening for log in / log out
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  return (
    <SessionContext value={{ session, loading }}>{children}</SessionContext>
  )
}
