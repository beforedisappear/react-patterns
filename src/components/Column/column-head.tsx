import type { Column } from "../../types";
import { DragHandleIcon } from "../../ui";

interface Props {
  column: Column;
  onOpenModal: () => void;
  deleteColumn: (id: string) => void;
}

export function ColumnHead(props: Props) {
  const { column, onOpenModal, deleteColumn } = props;
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex items-center gap-2">
        <div className="cursor-grab active:cursor-grabbing">
          <DragHandleIcon />
        </div>
        <h2 className="text-lg font-semibold">{column.title}</h2>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onOpenModal}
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
