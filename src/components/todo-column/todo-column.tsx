import { ReactNode } from "react";
import { Column, DragHandle } from "../../App";
import { DragEvents } from "../../types/drag-events";

interface TodoColumnProps extends Partial<DragEvents> {
  column: Column;
  dragOverColumnId: Column["id"];
  columnSearchQueries: Record<string, string>;
  onSearchQueries: (column: Column, query: string) => void;
  actions: ReactNode;
  todoColumnCards: ReactNode;
}

export const TodoColumn = ({
  column,
  dragOverColumnId,
  actions,
  columnSearchQueries,
  onSearchQueries,
  todoColumnCards,
  ...props
}: TodoColumnProps) => {
  return (
    <div
      {...props}
      key={column.id}
      draggable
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

      <div className="mb-4">
        <input
          type="text"
          placeholder="Search in column..."
          value={columnSearchQueries[column.id] || ""}
          onChange={(e) => onSearchQueries(column, e.target.value)}
          className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      {todoColumnCards}
    </div>
  );
};
