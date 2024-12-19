import { ReactNode } from "react";
import type { Column } from "../../types";

interface Props {
  column: Column;
  children: ReactNode;
  dragOverColumnId: string | null;
  handleColumnDragStart: (e: React.DragEvent, column: Column) => void;
  handleColumnDragOver: (e: React.DragEvent, columnId: string) => void;
  handleColumnDrop: (e: React.DragEvent, columnId: string) => void;
  handleDragEnd: () => void;
}

export function ColumnBody(props: Props) {
  const {
    column,
    children,
    dragOverColumnId,
    handleColumnDragStart,
    handleColumnDragOver,
    handleColumnDrop,
    handleDragEnd,
  } = props;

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
      {children}
    </div>
  );
}
