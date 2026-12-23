import { supabase } from './supabase.js'

export async function createCard({ boardId, columnId, title, position }) {
  const { data, error } = await supabase
    .from('cards')
    .insert({ board_id: boardId, column_id: columnId, title, position })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateCard(id, changes) {
  const { data, error } = await supabase
    .from('cards')
    .update(changes)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data
}

// Save BOTH the new column and the new position, or the order is lost on refresh
export async function moveCard(id, { columnId, position }) {
  return updateCard(id, { column_id: columnId, position })
}

export async function deleteCard(id) {
  const { data, error } = await supabase
    .from('cards')
    .delete()
    .eq('id', id)
    .select('id')
  if (error) throw error
  if (data.length === 0) throw new Error('Card not found (or not yours)')
}

export async function createColumn({ boardId, title, position }) {
  const { data, error } = await supabase
    .from('columns')
    .insert({ board_id: boardId, title, position })
    .select()
    .single()
  if (error) throw error
  return data
}
