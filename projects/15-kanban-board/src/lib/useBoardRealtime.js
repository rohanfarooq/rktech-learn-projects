import { useEffect } from 'react'
import { supabase } from './supabase.js'

// Listen for card changes on this board from other tabs, phones and people.
// onChange gets the Supabase payload: { eventType, new, old }
export function useBoardRealtime(boardId, onChange) {
  useEffect(() => {
    const channel = supabase
      .channel(`board-${boardId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'cards',
          filter: `board_id=eq.${boardId}`,
        },
        onChange,
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'cards',
          filter: `board_id=eq.${boardId}`,
        },
        onChange,
      )
      // delete events can't be filtered: we only get the id,
      // and ignore ids we don't have
      .on(
        'postgres_changes',
        { event: 'DELETE', schema: 'public', table: 'cards' },
        onChange,
      )
      .subscribe()
    return () => {
      supabase.removeChannel(channel)
    }
  }, [boardId, onChange])
}

// Apply one realtime event to the cards on screen (safe to run twice)
export function applyChange(cards, payload) {
  if (payload.eventType === 'DELETE')
    return cards.filter((c) => c.id !== payload.old.id)
  const row = payload.new
  const exists = cards.some((c) => c.id === row.id)
  return exists
    ? cards.map((c) => (c.id === row.id ? row : c))
    : [...cards, row]
}
