import { DragHandle } from "../shared/drag-handle.tsx";
import { ReactNode } from "react";
import { Column, ColumnId } from "../../domain";

export const ColumnView = ({
  additionalActions,
  cards,
  actions,
  onColumnDrop,
  onColumnDragOver,
  onColumnDragStart,
  onDragEnd,
  renderSearch,
  isDraggedColumn,
  column,
}: {
  column: { id: ColumnId; title: string };
  additionalActions: ReactNode;
  cards: ReactNode;
  actions: ReactNode;
  renderSearch?: (column: Column) => ReactNode;
  onColumnDrop: () => void;
  onColumnDragOver: () => void;
  onColumnDragStart: () => void;
  onDragEnd: () => void;
  isDraggedColumn: boolean;
}) => {
  return (
    <div
      draggable
      onDragStart={(e) => {
        e.stopPropagation();
        onColumnDragStart();
        e.dataTransfer.effectAllowed = "move";
      }}
      onDragOver={(e) => {
        e.stopPropagation();
        onColumnDragOver();
      }}
      onDrop={(e) => {
        e.stopPropagation();
        onColumnDrop();
      }}
      onDragEnd={onDragEnd}
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        isDraggedColumn ? "border-2 border-blue-500" : ""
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
      <div className="mb-4">
        {renderSearch?.({ id: column.id, title: column.title })}
      </div>
      {cards}
      {additionalActions}
    </div>
  );
};
