import { Column } from "../../hooks/use-columns";

export function ColumnActions({
  column,
  onDeleteColumn,
  onEditColumn,
}: {
  column: Column;
  onDeleteColumn: (id: string) => void;
  onEditColumn: (column: Column) => void;
}) {
  return (
    <div className="flex gap-2">
      <button
        onClick={() => onEditColumn(column)}
        className="text-gray-600 hover:text-gray-800"
      >
        Edit
      </button>
      <button
        onClick={() => onDeleteColumn(column.id)}
        className="text-red-600 hover:text-red-800"
      >
        Delete
      </button>
    </div>
  );
}
