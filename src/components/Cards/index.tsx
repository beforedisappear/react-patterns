import { Card } from "../../types"

type Props = {
    columnId: string
    addCardButton: React.ReactNode
    renderCard: (card: Card) => React.ReactNode
    handleCardDragOver: (e: React.DragEvent, cardId?: string) => void
    handleCardDrop: (e: React.DragEvent, targetColumnId: string) => Promise<void>
    draggedCard: Card | null
    getColumnCards: (columnId: string) => Card[]
}

export const Cards = ({ renderCard, addCardButton, draggedCard, getColumnCards, columnId, handleCardDragOver, handleCardDrop, }: Props) => {
    return (
        <div
            className={`space-y-2 min-h-[50px] ${draggedCard && getColumnCards(columnId).length === 0
                ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
                : ""
                }`}
            onDragOver={(e) => handleCardDragOver(e, columnId)}
            onDrop={(e) => handleCardDrop(e, columnId)}
        >            {getColumnCards(columnId).map((card) => (
            renderCard(card)
        ))}
            {addCardButton}

        </div>
    )
}