import { Column } from "../App";

export function AgileColumnDraggable({
  children,
  column,
  dragOverColumnId,
  handleColumnDragStart,
  handleColumnDragOver,
  handleColumnDrop,
  handleDragEnd,
}: {
  children: React.ReactNode;
  column: Column;
  dragOverColumnId: string | null;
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
}) {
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
