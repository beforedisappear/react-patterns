import { useState } from "react";
import { Column } from "../hooks/use-columns";

export function ColumnForm({
  editingColumn,
  onUpdate,
  onCreate,
  onCancel,
}: {
  editingColumn: Column | null;
  onUpdate: (column: Column) => Promise<void>;
  onCreate: (title: string) => Promise<void>;
  onCancel: () => void;
}) {
  const hasEditingColumn = !!editingColumn;

  const [title, setTitle] = useState(() =>
    hasEditingColumn ? editingColumn.title : "",
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (hasEditingColumn) {
      await onUpdate({ ...editingColumn, title: title });
    } else {
      await onCreate(title);
    }
    setTitle("");
    onCancel();
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          required
          autoFocus
        />
      </div>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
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
