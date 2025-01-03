import { Card } from "../../hooks/use-cards";

export function AssignedCard({
  isDraggedCard,
  isDragOverCard,
  cards,
  card,
  columnId,
  cardContent,
  cardActions,
  dragHandlers,
}: {
  isDraggedCard: boolean;
  isDragOverCard: boolean;
  cards: Card[];
  card: Card;
  columnId: string;
  cardContent: React.ReactNode;
  cardActions: React.ReactNode;
  dragHandlers: {
    onDragStart: (card: Card) => void;
    onDragOver: (cardId: string) => void;
    onDrop: (cards: Card[], columnId: string, cardId: string) => void;
    onDragEnd: () => void;
  };
}) {
  return (
    <div
      className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
        isDraggedCard ? "opacity-50" : ""
      } ${isDragOverCard ? "border-t-4 border-t-blue-500" : ""}`}
      draggable
      onDragStart={(e) => {
        e.stopPropagation();
        dragHandlers.onDragStart(card);
        e.dataTransfer.effectAllowed = "move";
      }}
      onDragOver={(e) => {
        e.preventDefault();
        e.stopPropagation();
        dragHandlers.onDragOver(card.id);
      }}
      onDrop={(e) => {
        e.preventDefault();
        e.stopPropagation();
        dragHandlers.onDrop(cards, columnId, card.id);
      }}
      onDragEnd={dragHandlers.onDragEnd}
    >
      <div className="flex justify-between items-start">
        {cardContent}
        {cardActions}
      </div>
    </div>
  );
}
