<<<<<<< HEAD:src/modules/board/column/components/Column.tsx
interface Column {
  id: string;
  title: string;
  order: number;
}
=======
import { ColumnType } from "../shared/types";
>>>>>>> 4127e2c (lesson-17: bounded types):src/board/column/components/Column.tsx
type Props = {
  column: ColumnType;
  onColumnDragStart: (e: React.DragEvent, column: ColumnType) => void;
  onColumnDragOver: (e: React.DragEvent, columnId: string) => void;
  onColumnDrop: (e: React.DragEvent, targetColumnId: string) => Promise<void>;
  dragColumnEnd: () => void;
  dragOverColumnId: string | null;
  toggleColumnModal: (value: boolean) => void;
  deleteColumn: (id: string) => Promise<void>;
  updateEditingColumn: (value: ColumnType | null) => void;
  cursor: React.ReactNode;
  renderSearch: (id: string) => React.ReactNode;
  children: React.ReactNode;
};

export const Column = ({
  column,
  onColumnDragStart,
  onColumnDragOver,
  onColumnDrop,
  dragColumnEnd,
  dragOverColumnId,
  toggleColumnModal,
  deleteColumn,
  updateEditingColumn,
  cursor,
  renderSearch,
  children,
}: Props) => {
  return (
    <div
      key={column.id}
      draggable
      onDragStart={(e) => onColumnDragStart(e, column)}
      onDragOver={(e) => onColumnDragOver(e, column.id)}
      onDrop={(e) => onColumnDrop(e, column.id)}
      onDragEnd={dragColumnEnd}
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        dragOverColumnId === column.id ? "border-2 border-blue-500" : ""
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="cursor-grab active:cursor-grabbing">{cursor}</div>
          <h2 className="text-lg font-semibold">{column.title}</h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              updateEditingColumn(column);
              toggleColumnModal(true);
            }}
            className="text-gray-600 hover:text-gray-800"
          >
            Edit
          </button>
          <button
            onClick={() => deleteColumn(column.id)}
            className="text-red-600 hover:text-red-800"
          >
            Delete
          </button>
        </div>
      </div>
      <div className="mb-4">{renderSearch(column.id)}</div>
      {children}
    </div>
  );
};
