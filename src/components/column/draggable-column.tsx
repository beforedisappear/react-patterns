import { Column } from "../../App";

export function DraggableColumn({
  column,
  isDraggingOverColumn,
  columnHeader,
  columnSearch,
  cards,
  addCardButton,
  dragHandlers,
}: {
  column: Column;
  isDraggingOverColumn: boolean;
  columnHeader: React.ReactNode;
  columnSearch: React.ReactNode;
  cards: React.ReactNode;
  addCardButton: React.ReactNode;
  dragHandlers: {
    handleColumnDragStart: (
      e: React.DragEvent<HTMLDivElement>,
      column: Column,
    ) => void;
    handleColumnDragOver: (
      e: React.DragEvent<HTMLDivElement>,
      columnId: string,
    ) => void;
    handleColumnDrop: (
      e: React.DragEvent<HTMLDivElement>,
      columnId: string,
    ) => void;
    handleDragEnd: () => void;
  };
}) {
  return (
    <div
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        isDraggingOverColumn ? "border-2 border-blue-500" : ""
      }`}
      draggable
      onDragStart={(e) => dragHandlers.handleColumnDragStart(e, column)}
      onDragOver={(e) => dragHandlers.handleColumnDragOver(e, column.id)}
      onDrop={(e) => dragHandlers.handleColumnDrop(e, column.id)}
      onDragEnd={dragHandlers.handleDragEnd}
    >
      {columnHeader}
      {columnSearch}
      {cards}
      {addCardButton}
    </div>
  );
}
