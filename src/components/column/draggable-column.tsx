import { useState } from "react";
import { Column } from "../../App";

export function DraggableColumn({
  column,
  isDraggingOverColumn,
  columnHeader,
  renderCards,
  addCardButton,
  dragHandlers,
}: {
  column: Column;
  isDraggingOverColumn: boolean;
  columnHeader: React.ReactNode;
  renderCards: (columnSearch: string) => React.ReactNode;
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
  const [columnSearchQuery, setColumnSearchQuery] = useState("");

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

      <div className="mb-4">
        <input
          type="text"
          placeholder="Search in column..."
          value={columnSearchQuery || ""}
          onChange={(e) => setColumnSearchQuery(e.target.value)}
          className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      {renderCards(columnSearchQuery || "")}
      {addCardButton}
    </div>
  );
}
