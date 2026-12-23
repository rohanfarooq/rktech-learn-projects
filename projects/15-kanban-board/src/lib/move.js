import { cardsIn, positionBetween } from './position.js'

// Work out where a dropped card goes.
// overId = what it was dropped on: a card ("card-12") or a column ("column-3").
// below = true when the card was let go in the lower half of the card it's over.
// Returns { columnId, position } for the moved card, or null if nothing changes.
export function planMove(cards, cardId, overId, below = false) {
  const card = cards.find((c) => c.id === cardId)
  if (!card || !overId) return null

  const [type, rawId] = overId.split('-')
  const id = Number(rawId)
  let columnId
  let list
  let index

  if (type === 'column') {
    columnId = id
    list = cardsIn(cards, columnId).filter((c) => c.id !== cardId)
    index = list.length // dropped on the column itself: goes to the end
  } else {
    const overCard = cards.find((c) => c.id === id)
    if (!overCard || overCard.id === cardId) return null
    columnId = overCard.column_id
    const full = cardsIn(cards, columnId)
    const from = full.findIndex((c) => c.id === cardId)
    const to = full.findIndex((c) => c.id === overCard.id)
    list = full.filter((c) => c.id !== cardId)
    if (from !== -1) {
      // same column: take the spot of the card you're over
      // (moving down that means just after it, moving up just before it)
      index = to
    } else {
      // from another column: above or below the card you're over
      index = below ? to + 1 : to
    }
  }

  // same column, same spot: nothing to save
  if (
    columnId === card.column_id &&
    cardsIn(cards, columnId).findIndex((c) => c.id === cardId) === index
  )
    return null

  const before = list[index - 1]?.position
  const after = list[index]?.position
  return { columnId, position: positionBetween(before, after) }
}

// The same change, applied to the list on screen (for the optimistic update)
export function applyMove(cards, cardId, { columnId, position }) {
  return cards.map((c) =>
    c.id === cardId ? { ...c, column_id: columnId, position } : c,
  )
}
