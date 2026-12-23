import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { createBoard, deleteBoard, listBoards } from '../lib/boards.js'

export default function Boards() {
  const [boards, setBoards] = useState(null)
  const [title, setTitle] = useState('')
  const [error, setError] = useState(null)

  useEffect(() => {
    listBoards()
      .then(setBoards)
      .catch((e) => setError(e.message))
  }, [])

  async function handleCreate(e) {
    e.preventDefault()
    const clean = title.trim()
    if (!clean) return
    try {
      const board = await createBoard(clean)
      setBoards([{ ...board, cards: [{ count: 0 }] }, ...boards])
      setTitle('')
      setError(null)
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(board) {
    if (!confirm(`Delete "${board.title}" and all its cards?`)) return
    try {
      await deleteBoard(board.id)
      setBoards(boards.filter((b) => b.id !== board.id))
    } catch (err) {
      setError(err.message)
    }
  }

  if (!boards && !error) return <p className="muted">Loading boards…</p>

  return (
    <section>
      <h1>My boards</h1>
      <form className="row" onSubmit={handleCreate}>
        <input
          aria-label="Board name"
          placeholder="New board name, e.g. Website launch"
          maxLength={60}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="btn" type="submit">
          Create board
        </button>
      </form>
      {error && <p className="error">{error}</p>}
      {boards?.length === 0 && (
        <p className="muted">No boards yet. Create your first one above.</p>
      )}
      <ul className="board-grid">
        {boards?.map((b) => (
          <li key={b.id} className="board-tile">
            <Link to={`/board/${b.id}`}>
              <strong>{b.title}</strong>
              <span className="muted">{b.cards[0]?.count ?? 0} cards</span>
            </Link>
            <button
              className="icon-btn"
              aria-label={`Delete ${b.title}`}
              onClick={() => handleDelete(b)}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
