import { Column } from "../../hooks/use-columns";
import { useColumnForm } from "../hooks/use-column-form";

export function ColumnForm({
  editingColumn,
  onUpdate,
  onCreate,
  onClose,
}: {
  editingColumn: Column | null;
  onUpdate: (column: Column) => Promise<void>;
  onCreate: (title: string) => Promise<void>;
  onClose: () => void;
}) {
  const hasEditingColumn = !!editingColumn;

  const { column, handleColumnField, handleSubmit } = useColumnForm({
    editingColumn,
    onUpdate,
    onCreate,
    onClose,
  });

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          name="title"
          value={column.title}
          onChange={handleColumnField}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          required
          autoFocus
        />
      </div>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
        >
          {hasEditingColumn ? "Update" : "Create"}
        </button>
      </div>
    </form>
  );
}
