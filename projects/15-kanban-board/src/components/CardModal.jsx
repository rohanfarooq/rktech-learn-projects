import { useState } from 'react'

// Edit a card's title and notes, or delete it
export default function CardModal({
  card,
  columnTitle,
  onSave,
  onDelete,
  onClose,
}) {
  const [title, setTitle] = useState(card.title)
  const [description, setDescription] = useState(card.description)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    const clean = title.trim()
    if (!clean) return setError('A card needs a title.')
    const ok = await onSave(card.id, {
      title: clean,
      description: description.trim(),
    })
    if (ok) onClose()
  }

  return (
    <div className="backdrop" onClick={onClose}>
      <form
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Edit card"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
        onSubmit={handleSubmit}
      >
        <p className="muted">In list: {columnTitle}</p>
        <label className="field">
          <span>Title</span>
          <input
            autoFocus
            maxLength={120}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <label className="field">
          <span>Notes</span>
          <textarea
            rows={5}
            maxLength={2000}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        {error && <p className="error">{error}</p>}
        <div className="row spread">
          <button
            type="button"
            className="btn btn-danger"
            onClick={async () => {
              if (confirm('Delete this card?') && (await onDelete(card.id)))
                onClose()
            }}
          >
            Delete
          </button>
          <div className="row">
            <button type="button" className="link-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn">
              Save
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
