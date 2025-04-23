import React, { ReactNode, useState } from "react";
import { Card, Column } from "../App";

export function TasksColumn({
  handleColumnDragStart,
  handleColumnDragOver,
  handleColumnDrop,
  handleDragEnd,
  column,
  dragOverColumnId,
  draggedCard,
  getColumnCards,
  handleCardDragOver,
  handleCardDrop,
  renderCards,
  renderSearch,
  header,
  footer,
}: {
  handleColumnDragStart: (e: React.DragEvent, column: Column) => void;
  column: Column;
  handleColumnDragOver: (e: React.DragEvent, columnId: string) => void;
  handleColumnDrop: (
    e: React.DragEvent,
    targetColumnId: string,
  ) => Promise<void>;
  handleDragEnd: () => void;
  dragOverColumnId: string | null;
  draggedCard: Card | null;
  getColumnCards: (columnId: string) => Card[];
  handleCardDragOver: (e: React.DragEvent, cardId?: string) => void;
  handleCardDrop: (
    e: React.DragEvent,
    targetColumnId: string,
    targetCardId?: string,
  ) => Promise<void>;
  renderSearch: (
    searchQuery: string,
    setSearchQuery: React.Dispatch<string>,
  ) => ReactNode;
  renderCards: (searchQuery: string) => ReactNode;
  header: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div
      draggable
      onDragStart={(e) => handleColumnDragStart(e, column)}
      onDragOver={(e) => handleColumnDragOver(e, column.id)}
      onDrop={(e) => handleColumnDrop(e, column.id)}
      onDragEnd={handleDragEnd}
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        dragOverColumnId === column.id ? "border-2 border-blue-500" : ""
      }`}
    >
      {header}
      <div className="mb-4">{renderSearch(searchQuery, setSearchQuery)}</div>
      <div
        className={`space-y-2 min-h-[50px] ${
          draggedCard && getColumnCards(column.id).length === 0
            ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
            : ""
        }`}
        onDragOver={(e) => handleCardDragOver(e, column.id)}
        onDrop={(e) => handleCardDrop(e, column.id)}
      >
        {renderCards(searchQuery)}
        {footer}
      </div>
    </div>
  );
}
