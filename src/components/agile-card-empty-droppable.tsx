import { Card, Column } from "../App";

export function AgileCardEmptyDroppable({
  children,
  column,
  draggedCard,
  getColumnCards,
  handleCardDragOver,
  handleCardDrop,
}: {
  children?: React.ReactNode;
  column: Column;
  draggedCard: Card | null;
  getColumnCards: (columnId: string) => Card[];
  handleCardDragOver: (
    e: React.DragEvent<HTMLDivElement>,
    targetColumnId: string,
  ) => void;
  handleCardDrop: (
    e: React.DragEvent<HTMLDivElement>,
    targetColumnId: string,
    targetCardId?: string
  ) => Promise<void>;
}) {
  return (
    <div
      className={`space-y-2 min-h-[50px] ${
        draggedCard && getColumnCards(column.id).length === 0
          ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
          : ""
      }`}
      onDragOver={(e) => handleCardDragOver(e, column.id)}
      onDrop={(e) => handleCardDrop(e, column.id)}
    >
      {children}
    </div>
  );
}
