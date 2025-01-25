import { DragIcon } from "../../../../shared/ui/drag-icon.tsx";
import { Column } from "../../model/use-column.ts";

type Props = {
  column: Column;
  handleEditColumn: (column: Column) => void;
  handleDeleteColumn: (id: string) => void;
};
export const ColumnHeader = ({
  column,
  handleEditColumn,
  handleDeleteColumn,
}: Props) => {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex items-center gap-2">
        <div className="cursor-grab active:cursor-grabbing">
          <DragIcon />
        </div>
        <h2 className="text-lg font-semibold">{column.title}</h2>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => handleEditColumn(column)}
          className="text-gray-600 hover:text-gray-800"
        >
          Edit
        </button>
        <button
          onClick={() => handleDeleteColumn(column.id)}
          className="text-red-600 hover:text-red-800"
        >
          Delete
        </button>
      </div>
    </div>
  );
};
