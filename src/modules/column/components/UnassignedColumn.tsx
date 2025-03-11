import { Card } from "@/interfaces/Card";
import { Column } from "@/interfaces/Column";
import { sortByOrder } from "../../../shared/utils/sordByOrder";
import { ColumnCard } from "./ColumnCard";

export const UnassignedColumn = ({
  filteredCards,
  columns,
  onCardDragStart,
  onCardDragOver,
  onCardDrop,
  setEditingCard,
  dragOverCardId,
  deleteCard,
  handleDragEnd,
  draggedCard,
  DraggableContainer,
}: {
  filteredCards: Card[];
  columns: Column[];
  onCardDragStart: (e: React.DragEvent, card: Card) => void;
  onCardDragOver: (e: React.DragEvent, cardId?: string) => void;
  onCardDrop: (
    e: React.DragEvent,
    targetColumnId: string,
    cardId?: string,
  ) => void;
  setEditingCard: (card: Card) => void;
  dragOverCardId: string | null;
  deleteCard: (id: string) => void;
  handleDragEnd: () => void;
  draggedCard: Card | null;
  DraggableContainer: React.ComponentType<{
    onDragStart: (e: React.DragEvent) => void;
    onDragOver: (e: React.DragEvent) => void;
    onDrop: (e: React.DragEvent) => void;
    onDragEnd: () => void;
    children: React.ReactNode;
  }>;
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
          <DraggableContainer
            onDragStart={(e) => onCardDragStart(e, card)}
            onDragOver={(e) => onCardDragOver(e, card.id)}
            onDragEnd={handleDragEnd}
            onDrop={(e) => onCardDrop(e, card.id)}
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
          </DraggableContainer>
        ))}
      </div>
    </div>
  );
};
