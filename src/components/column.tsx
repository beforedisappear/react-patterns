import { ReactNode } from 'react';
import { DragHandle } from './drag-handle';

export const Column = ({
  column,
  children,
  searchQuery,
  actions,
  dragEvents: { dragOverColumnId, onColumnDragStart, onColumnDragOver, onColumnDrop, onDragEnd },
}: {
  column: Column;
  children: ReactNode;
  searchQuery: ReactNode;
  actions: ReactNode;
  dragEvents: {
    dragOverColumnId: string | null;
    onColumnDragStart: (e: React.DragEvent, column: Column) => void;
    onColumnDragOver: (e: React.DragEvent, columnId: string) => void;
    onColumnDrop: (e: React.DragEvent, columnId: string) => void;
    onDragEnd: (e: React.DragEvent) => void;
  };
}) => {
  return (
    <div
      draggable
      onDragStart={e => onColumnDragStart(e, column)}
      onDragOver={e => onColumnDragOver(e, column.id)}
      onDrop={e => onColumnDrop(e, column.id)}
      onDragEnd={onDragEnd}
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        dragOverColumnId === column.id ? 'border-2 border-blue-500' : ''
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="cursor-grab active:cursor-grabbing">
            <DragHandle />
          </div>
          <h2 className="text-lg font-semibold">{column.title}</h2>
        </div>
        <div className="flex gap-2">
          {actions}
        </div>
      </div>
      <div className="mb-4">{searchQuery}</div>
      {children}
    </div>
  );
};
