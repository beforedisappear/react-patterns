import { DragHandle } from "../shared/drag-handle.tsx";
import { ReactNode } from "react";
import { Column } from "../../domain";

export const ColumnView = ({
  additionalActions,
  cards,
  actions,
  onColumnDrop,
  onColumnDragOver,
  onColumnDragStart,
  onDragEnd,
  column,
  search,
  dragOverColumnId,
}: {
  additionalActions: ReactNode;
  cards: ReactNode;
  actions: ReactNode;
  search?: ReactNode;
  onColumnDrop: (e: React.DragEvent, targetColumnId: string) => void;
  onColumnDragOver: (e: React.DragEvent, columnId: string) => void;
  onColumnDragStart: (e: React.DragEvent, column: Column) => void;
  setEditingColumn: (column: Column) => void;
  onDragEnd: () => void;
  column: Column;
  dragOverColumnId: string | null;
}) => {
  return (
    <div
      draggable
      onDragStart={(e) => onColumnDragStart(e, column)}
      onDragOver={(e) => onColumnDragOver(e, column.id)}
      onDrop={(e) => onColumnDrop(e, column.id)}
      onDragEnd={onDragEnd}
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        dragOverColumnId === column.id ? "border-2 border-blue-500" : ""
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="cursor-grab active:cursor-grabbing">
            <DragHandle />
          </div>
          <h2 className="text-lg font-semibold">{column.title}</h2>
        </div>
        {actions}
      </div>
      <div className="mb-4">{search}</div>
      {cards}
      {additionalActions}
    </div>
  );
};
