import { Card, Column } from "../App";

export function AgileCardDraggable({
  children,
  card,
  column,
  draggedCard,
  dragOverCardId,
  handleCardDragStart,
  handleCardDragOver,
  handleCardDrop,
  handleDragEnd,
}: {
  children: React.ReactNode;
  card: Card;
  column: Column;
  draggedCard: Card | null;
  dragOverCardId: string | null;
  handleCardDragStart: (e: React.DragEvent<HTMLDivElement>, card: Card) => void;
  handleCardDragOver: (
    e: React.DragEvent<HTMLDivElement>,
    cardId: string,
  ) => void;
  handleCardDrop: (
    e: React.DragEvent<HTMLDivElement>,
    columnId: string,
    cardId?: string,
  ) => Promise<void>;
  handleDragEnd: () => void;
}) {
  return (
    <div
      key={card.id}
      draggable
      onDragStart={(e) => handleCardDragStart(e, card)}
      onDragOver={(e) => handleCardDragOver(e, card.id)}
      onDrop={(e) => handleCardDrop(e, column.id, card.id)}
      onDragEnd={handleDragEnd}
      className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
        draggedCard?.id === card.id ? "opacity-50" : ""
      } ${dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`}
    >
      {children}
    </div>
  );
}
