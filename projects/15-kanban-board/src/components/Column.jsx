import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import CardItem from './CardItem.jsx'
import AddCardForm from './AddCardForm.jsx'

// One column. useDroppable lets you drop a card into it, even when it's empty.
export default function Column({ column, cards, onAddCard, onOpenCard }) {
  const { setNodeRef, isOver } = useDroppable({ id: `column-${column.id}` })

  return (
    <section
      className={`column${isOver ? ' column-over' : ''}`}
      data-column-id={column.id}
    >
      <header className="column-head">
        <h2>{column.title}</h2>
        <span className="count">{cards.length}</span>
      </header>
      <SortableContext
        items={cards.map((c) => `card-${c.id}`)}
        strategy={verticalListSortingStrategy}
      >
        <ul ref={setNodeRef} className="card-list">
          {cards.map((card) => (
            <CardItem key={card.id} card={card} onOpen={onOpenCard} />
          ))}
          {cards.length === 0 && <li className="empty">Drop cards here</li>}
        </ul>
      </SortableContext>
      <AddCardForm onAdd={(title) => onAddCard(column.id, title)} />
    </section>
  )
}
