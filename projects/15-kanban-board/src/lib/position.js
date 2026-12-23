// Cards are ordered by a "position" number. To put a card between two others,
// give it a number halfway between theirs: no other card has to change.
export const GAP = 1000

export function positionBetween(before, after) {
  if (before == null && after == null) return GAP // empty column
  if (before == null) return after - GAP // new first card
  if (after == null) return before + GAP // new last card
  return (before + after) / 2 // in the middle
}

export function byPosition(a, b) {
  return a.position - b.position || a.id - b.id
}

// The cards of one column, in order
export function cardsIn(cards, columnId) {
  return cards.filter((c) => c.column_id === columnId).sort(byPosition)
}
