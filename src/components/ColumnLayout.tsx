import type { PropsWithChildren } from "react";
import { Column as ColumnType } from "../interfaces";
import { DragHandle } from "./DragHandle";

interface ColumnLayoutProps {
  column: ColumnType;
  onColumnDragStart?: (e: React.DragEvent, column: ColumnType) => void;
  onColumnDragOver?: (e: React.DragEvent, columnId: ColumnType["id"]) => void;
  onColumnDrop?: (e: React.DragEvent, columnId: ColumnType["id"]) => void;
  onDragEnd?: () => void;
  onEditColumnButtonClick?: (column: ColumnType) => void;
  onDeleteColumnButtonClick?: (columnId: ColumnType["id"]) => void;
  isDragOver: boolean;
  draggable?: boolean;
  editable?: boolean;
}

export const ColumnLayout = ({
  column,
  onColumnDragStart,
  onColumnDragOver,
  onColumnDrop,
  onDragEnd,
  onEditColumnButtonClick,
  onDeleteColumnButtonClick,
  isDragOver,
  children,
  draggable,
  editable,
}: PropsWithChildren<ColumnLayoutProps>) => {
  return (
    <div
      key={column.id}
      draggable={draggable}
      onDragStart={(e) => onColumnDragStart?.(e, column)}
      onDragOver={(e) => onColumnDragOver?.(e, column.id)}
      onDrop={(e) => onColumnDrop?.(e, column.id)}
      onDragEnd={onDragEnd}
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        isDragOver ? "border-2 border-blue-500" : ""
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          {draggable && (
            <div className="cursor-grab active:cursor-grabbing">
              <DragHandle />
            </div>
          )}
          <h2 className="text-lg font-semibold">{column.title}</h2>
        </div>
        {editable && (
          <div className="flex gap-2">
            <button
              onClick={() => onEditColumnButtonClick?.(column)}
              className="text-gray-600 hover:text-gray-800"
            >
              Edit
            </button>
            <button
              onClick={() => onDeleteColumnButtonClick?.(column.id)}
              className="text-red-600 hover:text-red-800"
            >
              Delete
            </button>
          </div>
        )}
      </div>
      {children}
    </div>
  );
};
