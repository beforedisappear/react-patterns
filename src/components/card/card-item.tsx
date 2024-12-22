import { Card, Column } from "../../App";

export function CardItem({
  card,
  column,
  cardContent,
  cardActions,
  className,
  handleCardDragStart,
  handleCardDragOver,
  handleCardDrop,
  handleDragEnd,
}: {
  card: Card;
  column?: Column;
  cardContent: React.ReactNode;
  cardActions: React.ReactNode;
  className?: string;
  handleCardDragStart: (e: React.DragEvent, card: Card) => void;
  handleCardDragOver?: (e: React.DragEvent, cardId: string) => void;
  handleCardDrop?: (
    e: React.DragEvent,
    columnId: string,
    cardId: string,
  ) => void;
  handleDragEnd?: () => void;
}) {
  return (
    <div
      className={className}
      draggable
      onDragStart={(e) => handleCardDragStart(e, card)}
      onDragOver={(e) => handleCardDragOver && handleCardDragOver(e, card.id)}
      onDrop={(e) =>
        column && handleCardDrop && handleCardDrop(e, column.id, card.id)
      }
      onDragEnd={handleDragEnd}
    >
      <div className="flex justify-between items-start">
        {cardContent}
        {cardActions}
      </div>
    </div>
  );
}
