import { DragHande } from "../ui/drag-hande.tsx";
import { Column } from "../../App.tsx";

export function ColumnHeader({
  column,
  setIsColumnModalOpen,
  setEditingColumn,
  deleteColumn,
}: {
  column: Column;
  setIsColumnModalOpen: (isOpen: boolean) => void;
  setEditingColumn: (column: Column) => void;
  deleteColumn: (columnId: string) => void;
}) {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex items-center gap-2">
        <div className="cursor-grab active:cursor-grabbing">
          <DragHande />
        </div>
        <h2 className="text-lg font-semibold">{column.title}</h2>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => {
            setEditingColumn(column);
            setIsColumnModalOpen(true);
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
  );
}
