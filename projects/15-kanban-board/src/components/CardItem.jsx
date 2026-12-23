import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

// One card. useSortable makes it draggable AND a drop target.
export default function CardItem({ card, onOpen }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: `card-${card.id}`,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  return (
    <li
      ref={setNodeRef}
      style={style}
      className="kcard"
      data-card-id={card.id}
      {...attributes}
      {...listeners}
    >
      <button type="button" className="kcard-open" onClick={() => onOpen(card)}>
        <span className="kcard-title">{card.title}</span>
        {card.description && (
          <span className="kcard-note" aria-label="Has notes">
            ≡
          </span>
        )}
      </button>
    </li>
  )
}

// The copy that follows your mouse while dragging
export function CardPreview({ card }) {
  return (
    <div className="kcard kcard-overlay">
      <span className="kcard-title">{card.title}</span>
    </div>
  )
}
