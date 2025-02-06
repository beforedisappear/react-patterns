import * as React from "react";
import { Column } from "../../App.tsx";
import { useState } from "react";

export function ColumnBody({
  column,
  children,
  dragOverColumnId,
  handleColumnDragStart,
  handleColumnDragOver,
  handleColumnDrop,
  handleDragEnd,
}: {
  column: Column;
  children: (
    columnSearchQueries: Record<string, string>,
    setColumnSearchQueries: (
      columnSearchQueries: Record<string, string>,
    ) => void,
  ) => React.ReactNode;
  dragOverColumnId: string | null;
  handleColumnDragStart: (e: React.DragEvent, column: Column) => void;
  handleColumnDragOver: (e: React.DragEvent, columnId: string) => void;
  handleColumnDrop: (e: React.DragEvent, columnId: string) => void;
  handleDragEnd: () => void;
}) {
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});

  return (
    <div
      key={column.id}
      draggable
      onDragStart={(e) => handleColumnDragStart(e, column)}
      onDragOver={(e) => handleColumnDragOver(e, column.id)}
      onDrop={(e) => handleColumnDrop(e, column.id)}
      onDragEnd={handleDragEnd}
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        dragOverColumnId === column.id ? "border-2 border-blue-500" : ""
      }`}
    >
      {children(columnSearchQueries, setColumnSearchQueries)}
    </div>
  );
}
