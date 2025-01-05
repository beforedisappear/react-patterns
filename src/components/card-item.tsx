import { Card, Column } from "../App"

interface TypeForCardItem {
    card: Card;
    column?: Column;
    dragOverCardId?: string | null;
    draggedCard?: Card | null;
    handleCardDragStart: (e: React.DragEvent, card: Card) => void;
    handleCardDragOver?: (e: React.DragEvent, cardId?: string) => void;
    handleCardDrop?: (e: React.DragEvent, targetColumnId: string, targetCardId?: string,) => void;
    handleDragEnd?: () => void;
    dragHandle: React.ReactNode;
    actions: React.ReactNode;
}
export default function CardTtem({
    card,
    column,
    dragOverCardId,
    draggedCard,
    handleCardDragStart,
    handleCardDragOver,
    handleCardDrop,
    handleDragEnd,
    dragHandle,
    actions
}: TypeForCardItem) {
    return (
        <div
            key={card.id}
            draggable
            onDragStart={(e) => handleCardDragStart(e, card)}
            onDragOver={(e) =>{
                if(handleCardDragOver) handleCardDragOver(e, card.id)
            } }
            onDrop={(e) => {
                if(handleCardDrop && column)handleCardDrop(e, column.id, card.id)
            }}
            onDragEnd={handleDragEnd}
            className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${draggedCard?.id === card.id ? "opacity-50" : ""
                } ${dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`}
        >
            <div className="flex justify-between items-start">
                <div className="flex gap-2">
                    <div className="cursor-grab active:cursor-grabbing mt-1">
                        {dragHandle}
                    </div>
                    <div>
                        <h3 className="font-medium">{card.title}</h3>
                        <p className="text-sm text-gray-600">
                            {card.description}
                        </p>
                    </div>
                </div>
                {actions}
            </div>
        </div>
    )
}
