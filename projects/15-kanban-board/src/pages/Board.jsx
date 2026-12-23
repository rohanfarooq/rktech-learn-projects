import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  closestCorners,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { getBoard } from '../lib/boards.js'
import {
  createCard,
  createColumn,
  deleteCard,
  moveCard,
  updateCard,
} from '../lib/cards.js'
import { applyMove, planMove } from '../lib/move.js'
import { cardsIn, positionBetween } from '../lib/position.js'
import { applyChange, useBoardRealtime } from '../lib/useBoardRealtime.js'
import Column from '../components/Column.jsx'
import CardModal from '../components/CardModal.jsx'
import { CardPreview } from '../components/CardItem.jsx'
import NotFound from './NotFound.jsx'

export default function Board() {
  const { id } = useParams()
  const boardId = Number(id)
  // undefined = still loading, null = not found
  const [board, setBoard] = useState(undefined)
  const [columns, setColumns] = useState([])
  const [cards, setCards] = useState([])
  const [activeCard, setActiveCard] = useState(null)
  const [openCard, setOpenCard] = useState(null)
  const [error, setError] = useState(null)
  const [newColumn, setNewColumn] = useState('')

  useEffect(() => {
    let ignore = false
    getBoard(boardId)
      .then((data) => {
        if (ignore) return
        setBoard(data?.board ?? null)
        setColumns(data?.columns ?? [])
        setCards(data?.cards ?? [])
      })
      .catch((e) => !ignore && setError(e.message))
    return () => {
      ignore = true
    }
  }, [boardId])

  // Changes from other tabs and devices
  const onRealtime = useCallback(
    (payload) => setCards((cs) => applyChange(cs, payload)),
    [],
  )
  useBoardRealtime(boardId, onRealtime)

  // Mouse: drag after moving 5px (so a click still opens the card).
  // Phone: press and hold. Keyboard: Space, arrow keys, Space.
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  function cardIdOf(dndId) {
    return Number(String(dndId).replace('card-', ''))
  }

  function handleDragStart({ active }) {
    setActiveCard(cards.find((c) => c.id === cardIdOf(active.id)) ?? null)
  }

  async function handleDragEnd({ active, over }) {
    setActiveCard(null)
    const cardId = cardIdOf(active.id)
    // was it let go in the lower half of the card underneath?
    const dragged = active.rect.current.translated
    const below = Boolean(
      dragged &&
      over &&
      dragged.top + dragged.height / 2 > over.rect.top + over.rect.height / 2,
    )
    const plan = planMove(cards, cardId, over?.id, below)
    if (!plan) return
    const before = cards
    // 1. move it on screen right away (optimistic)
    setCards(applyMove(cards, cardId, plan))
    try {
      await moveCard(cardId, plan) // 2. save column + position
      setError(null)
    } catch (e) {
      setCards(before) // 3. saving failed: put it back
      setError(`Couldn't save that move: ${e.message}`)
    }
  }

  async function handleAddCard(columnId, title) {
    const last = cardsIn(cards, columnId).at(-1)
    try {
      // after the last card
      const position = positionBetween(last?.position, null)
      const card = await createCard({ boardId, columnId, title, position })
      setCards((cs) => applyChange(cs, { eventType: 'INSERT', new: card }))
      setError(null)
      return true
    } catch (e) {
      setError(e.message)
      return false
    }
  }

  async function handleSave(cardId, changes) {
    try {
      const card = await updateCard(cardId, changes)
      setCards((cs) => applyChange(cs, { eventType: 'UPDATE', new: card }))
      return true
    } catch (e) {
      setError(e.message)
      return false
    }
  }

  async function handleDelete(cardId) {
    try {
      await deleteCard(cardId)
      setCards((cs) => cs.filter((c) => c.id !== cardId))
      return true
    } catch (e) {
      setError(e.message)
      return false
    }
  }

  async function handleAddColumn(e) {
    e.preventDefault()
    const title = newColumn.trim()
    if (!title) return
    try {
      const position = positionBetween(columns.at(-1)?.position, null)
      const col = await createColumn({ boardId, title, position })
      setColumns([...columns, col])
      setNewColumn('')
    } catch (err) {
      setError(err.message)
    }
  }

  if (board === undefined && !error)
    return <p className="muted">Loading board…</p>
  if (board === null) return <NotFound />

  return (
    <section className="board-page">
      <div className="board-bar">
        <Link to="/" className="muted">
          ← My boards
        </Link>
        <h1>{board?.title}</h1>
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActiveCard(null)}
      >
        <div className="columns">
          {columns.map((col) => (
            <Column
              key={col.id}
              column={col}
              cards={cardsIn(cards, col.id)}
              onAddCard={handleAddCard}
              onOpenCard={setOpenCard}
            />
          ))}
          <form className="column add-column" onSubmit={handleAddColumn}>
            <input
              aria-label="New list name"
              placeholder="+ Add another list"
              maxLength={40}
              value={newColumn}
              onChange={(e) => setNewColumn(e.target.value)}
            />
          </form>
        </div>
        <DragOverlay>
          {activeCard ? <CardPreview card={activeCard} /> : null}
        </DragOverlay>
      </DndContext>
      {openCard && (
        <CardModal
          card={openCard}
          columnTitle={columns.find((c) => c.id === openCard.column_id)?.title}
          onSave={handleSave}
          onDelete={handleDelete}
          onClose={() => setOpenCard(null)}
        />
      )}
    </section>
  )
}
