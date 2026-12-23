import { useState } from 'react'

export default function AddCardForm({ onAdd }) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const clean = title.trim()
    if (!clean) return
    setBusy(true)
    const ok = await onAdd(clean)
    setBusy(false)
    if (ok) setTitle('') // keep the form open to add the next card
  }

  if (!open) {
    return (
      <button type="button" className="add-card" onClick={() => setOpen(true)}>
        + Add a card
      </button>
    )
  }

  return (
    <form className="add-card-form" onSubmit={handleSubmit}>
      <textarea
        autoFocus
        aria-label="Card title"
        placeholder="What needs doing?"
        maxLength={120}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) handleSubmit(e)
          if (e.key === 'Escape') setOpen(false)
        }}
      />
      <div className="row">
        <button className="btn btn-small" type="submit" disabled={busy}>
          Add card
        </button>
        <button
          className="link-btn"
          type="button"
          onClick={() => setOpen(false)}
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
