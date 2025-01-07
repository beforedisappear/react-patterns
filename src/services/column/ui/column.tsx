import { DragHandle } from "../../card";
import { Column } from "../types.ts";
import { useState } from "react";
import { Input } from "../../../shared/ui/input.tsx";

type ColumnProps = {
  column: Column | null;
  renderCards: (column: Column | null, searchQuery: string) => React.ReactNode;
  searchField?: (q: string, onChangeQ: (q: string) => void) => React.ReactNode;
  title?: string;
  dragOptions?: {
    isDraggable?: boolean;
    onDragStart?: (event: React.DragEvent<HTMLDivElement>) => void;
    onDragOver?: (event: React.DragEvent<HTMLDivElement>) => void;
    onDrop?: (event: React.DragEvent<HTMLDivElement>) => void;
    onDragEnd?: (event: React.DragEvent<HTMLDivElement>) => void;
    isDragging?: boolean;
    isUnderDrag?: boolean;
    DragHandle?: React.ReactNode;
  };
  renderActions?: (column: Column | null) => React.ReactNode;
};

export const ColumnItem = ({
  column,
  renderCards,
  searchField,
  title,
  dragOptions,
  renderActions,
}: ColumnProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const DragElement = dragOptions?.DragHandle ? (
    dragOptions.DragHandle
  ) : (
    <DragHandle />
  );

  return (
    <div
      draggable={!!dragOptions?.isDraggable}
      onDragStart={dragOptions?.onDragStart}
      onDragOver={dragOptions?.onDragOver}
      onDrop={dragOptions?.onDrop}
      onDragEnd={dragOptions?.onDragEnd}
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        dragOptions?.isUnderDrag ? "border-2 border-blue-500" : ""
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="cursor-grab active:cursor-grabbing">
            {DragElement}
          </div>
          <h2 className="text-lg font-semibold">{title ?? column?.title}</h2>
        </div>
        <div className="flex gap-2">{renderActions?.(column)}</div>
      </div>
      <div className="mb-4">
        {searchField?.(searchQuery, (e) => setSearchQuery(e)) ?? (
          <Input
            placeholder="Search in column..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        )}
      </div>
      {renderCards(column, searchQuery)}
    </div>
  );
};
