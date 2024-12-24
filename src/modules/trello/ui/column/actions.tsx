import { Column } from "../../domain";

export const ColumnActions = ({
  column,
  setEditingColumn,
  deleteColumn,
  setIsColumnModalOpen,
}: {
  column: Column;
  deleteColumn: (id: string) => void;
  setEditingColumn: (column: Column) => void;
  setIsColumnModalOpen: (isOpen: boolean) => void;
}) => {
  return (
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
  );
};
