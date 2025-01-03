import { useState } from "react";
import { Column } from "../../hooks/use-columns";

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
    onDragStart: (column: Column) => void;
    onDragOver: (columnId: string) => void;
    onDrop: (columnId: string) => void;
    onDragEnd: () => void;
  };
}) {
  const [columnSearchQuery, setColumnSearchQuery] = useState("");

  return (
    <div
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        isDraggingOverColumn ? "border-2 border-blue-500" : ""
      }`}
      draggable
      onDragStart={(e) => {
        e.stopPropagation();
        dragHandlers.onDragStart(column);
        e.dataTransfer.effectAllowed = "move";
      }}
      onDragOver={(e) => {
        e.preventDefault();
        e.stopPropagation();
        dragHandlers.onDragOver(column.id);
      }}
      onDrop={(e) => {
        e.preventDefault();
        e.stopPropagation();
        dragHandlers.onDrop(column.id);
      }}
      onDragEnd={dragHandlers.onDragEnd}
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
