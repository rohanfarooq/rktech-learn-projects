import { supabase } from './supabase.js'

const DEFAULT_COLUMNS = ['To Do', 'In Progress', 'Done']

export async function listBoards() {
  const { data, error } = await supabase
    .from('boards')
    .select('id, title, created_at, cards(count)')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function createBoard(title) {
  const { data: board, error } = await supabase
    .from('boards')
    .insert({ title })
    .select()
    .single()
  if (error) throw error
  // every new board starts with three columns
  const rows = DEFAULT_COLUMNS.map((t, i) => ({
    board_id: board.id,
    title: t,
    position: (i + 1) * 1000,
  }))
  const { error: colError } = await supabase.from('columns').insert(rows)
  if (colError) throw colError
  return board
}

export async function deleteBoard(id) {
  const { data, error } = await supabase
    .from('boards')
    .delete()
    .eq('id', id)
    .select('id')
  if (error) throw error
  if (data.length === 0) throw new Error('Board not found (or not yours)')
}

// One board with its columns and cards, or null if it doesn't exist / isn't yours
export async function getBoard(id) {
  const { data: board, error } = await supabase
    .from('boards')
    .select('id, title')
    .eq('id', id)
    .maybeSingle()
  if (error) throw error
  if (!board) return null
  const [cols, cards] = await Promise.all([
    supabase.from('columns').select('*').eq('board_id', id).order('position'),
    supabase.from('cards').select('*').eq('board_id', id).order('position'),
  ])
  if (cols.error) throw cols.error
  if (cards.error) throw cards.error
  return { board, columns: cols.data, cards: cards.data }
}
