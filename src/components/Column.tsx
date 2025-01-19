import { DragEventHandler, ReactNode, useState } from "react";

interface Props {
  title: string;
  dragHandle?: ReactNode;
  actions?: ReactNode;
  renderContent: (searchQuery: string) => React.ReactNode;
  draggable?: boolean;
  onDragStart?: DragEventHandler<HTMLDivElement>;
  onDragOver?: DragEventHandler<HTMLDivElement>;
  onDrop?: DragEventHandler<HTMLDivElement>;
  onDragEnd?: DragEventHandler<HTMLDivElement>;
  isDragOverColumn?: boolean;
}

export const TaskColumn = ({
  dragHandle,
  title,
  actions,
  renderContent,
  draggable,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  isDragOverColumn,
}: Props) => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div
      draggable={draggable}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        isDragOverColumn ? "border-2 border-blue-500" : ""
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          {dragHandle && (
            <div className="cursor-grab active:cursor-grabbing">
              {dragHandle}
            </div>
          )}
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        {actions && <div className="flex gap-2">{actions}</div>}
      </div>
      <input
        type="text"
        placeholder="Search in column..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
      {renderContent(searchQuery)}
    </div>
  );
};
