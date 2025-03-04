import { Card, Column } from "../App";
import { sortByOrder } from "../utils/sordByOrder";
import { ColumnCard } from "./ColumnCard";
import { DragAndDrop } from "./DragAndDrop";

export const UnassignedColumn = ({
  filteredCards,
  columns,
  handleCardDragStart,
  handleCardDragOver,
  handleCardDrop,
  setEditingCard,
  dragOverCardId,
  deleteCard,
  handleDragEnd,
  draggedCard,
}: {
  filteredCards: Card[];
  columns: Column[];
  handleCardDragStart: (e: React.DragEvent, card: Card) => void;
  handleCardDragOver: (e: React.DragEvent, cardId?: string) => void;
  handleCardDrop: (
    e: React.DragEvent,
    targetColumnId: string,
    cardId?: string,
  ) => void;
  setEditingCard: (card: Card) => void;
  dragOverCardId: string | null;
  deleteCard: (id: string) => void;
  handleDragEnd: () => void;
  draggedCard: Card | null;
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 min-w-[300px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Unassigned Cards</h2>
      </div>
      <div className="space-y-2">
        {sortByOrder(
          filteredCards.filter(
            (card) =>
              card.columnId === null ||
              columns.every((col) => col.id !== card.columnId),
          ),
        ).map((card) => (
          <DragAndDrop
            onDragStart={(e) => handleCardDragStart(e, card)}
            onDragOver={(e) => handleCardDragOver(e, card.id)}
            onDragEnd={handleDragEnd}
            onDrop={(e) => handleCardDrop(e, card.id)}
            key={card.id}
          >
            <ColumnCard
              setEditingCard={setEditingCard}
              deleteCard={deleteCard}
              card={card}
              className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
                draggedCard?.id === card.id ? "opacity-50" : ""
              } ${dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`}
            />
          </DragAndDrop>
        ))}
      </div>
    </div>
  );
};
