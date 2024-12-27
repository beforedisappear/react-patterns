import { Card } from "../../App";

export function AssignedCard({
  isDraggedCard,
  isDragOverCard,
  card,
  columnId,
  cardContent,
  cardActions,
  dragHandlers,
}: {
  isDraggedCard: boolean;
  isDragOverCard: boolean;
  card: Card;
  columnId: string;
  cardContent: React.ReactNode;
  cardActions: React.ReactNode;
  dragHandlers: {
    handleCardDragStart: (e: React.DragEvent, card: Card) => void;
    handleCardDragOver: (e: React.DragEvent, cardId: string) => void;
    handleCardDrop: (
      e: React.DragEvent,
      columnId: string,
      cardId: string,
    ) => void;
    handleDragEnd: () => void;
  };
}) {
  return (
    <div
      className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
        isDraggedCard ? "opacity-50" : ""
      } ${isDragOverCard ? "border-t-4 border-t-blue-500" : ""}`}
      draggable
      onDragStart={(e) => dragHandlers.handleCardDragStart(e, card)}
      onDragOver={(e) => dragHandlers.handleCardDragOver(e, card.id)}
      onDrop={(e) => dragHandlers.handleCardDrop(e, columnId, card.id)}
      onDragEnd={dragHandlers.handleDragEnd}
    >
      <div className="flex justify-between items-start">
        {cardContent}
        {cardActions}
      </div>
    </div>
  );
}
