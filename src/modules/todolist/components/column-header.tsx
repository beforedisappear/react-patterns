import { Column } from "@/interfaces/todolist";
import { DragHandle } from "@/shared/ui/DragHandle";

export function ColumnHeader({
  column,
  onDeleteColumn,
  openEditColumnModal,
}: {
  openEditColumnModal: () => void;
  column: Column;
  onDeleteColumn: () => void;
}) {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex items-center gap-2">
        <div className="cursor-grab active:cursor-grabbing">
          <DragHandle />
        </div>
        <h2 className="text-lg font-semibold">{column.title}</h2>
      </div>
      <div className="flex gap-2">
        <button
          onClick={openEditColumnModal}
          className="text-gray-600 hover:text-gray-800"
        >
          Edit
        </button>
        <button
          onClick={onDeleteColumn}
          className="text-red-600 hover:text-red-800"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
