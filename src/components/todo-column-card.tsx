import { Card, Column } from "../App";

export function TodoColumnCard({
  card,
  handleCardDragStart,
  handleCardDragOver,
  handleCardDrop,
  handleDragEnd,
  draggedCard,
  dragOverCardId,
  column,
  actions,
  icon,
}: {
  card: Card;
  handleCardDragStart: (card: Card) => void;
  handleCardDragOver: (e: React.DragEvent, cardId: string) => void;
  handleCardDrop: (columnId: string, cardId?: string) => void;
  handleDragEnd: () => void;
  draggedCard: Card | null;
  dragOverCardId: string | null;
  column: Column;
  actions: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div
      key={card.id}
      draggable
      onDragStart={(e) => {
        e.preventDefault();
        e.stopPropagation();
        
        handleCardDragStart(card);
      }}
      onDragOver={(e) => handleCardDragOver(e, card.id)}
      onDrop={(e) => {
        e.preventDefault();
        e.stopPropagation();
        
        handleCardDrop(column.id, card.id);
      }}
      onDragEnd={handleDragEnd}
      className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
        draggedCard?.id === card.id ? "opacity-50" : ""
      } ${dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`}
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <div className="cursor-grab active:cursor-grabbing mt-1">{icon}</div>
          <div>
            <h3 className="font-medium">{card.title}</h3>
            <p className="text-sm text-gray-600">{card.description}</p>
          </div>
        </div>
        <div className="flex gap-2">{actions}</div>
      </div>
    </div>
  );
}
