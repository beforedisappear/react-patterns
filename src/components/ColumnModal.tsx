import { Column } from "../App";
import { Modal } from "./Modal";

interface ColumnModalProps {
  columnTitle: string;
  editingColumn: Column | null;
  setColumnTitle: (value: string) => void;
  handleClose: () => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

export function ColumnModal({
  columnTitle,
  editingColumn,
  setColumnTitle,
  handleClose,
  handleSubmit,
}: ColumnModalProps) {
  return (
    <Modal
      title={editingColumn ? "Edit Column" : "Add Column"}
      handleClose={handleClose}
      content={
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              type="text"
              value={columnTitle}
              onChange={(e) => setColumnTitle(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
              required
              autoFocus
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
            >
              {editingColumn ? "Update" : "Create"}
            </button>
          </div>
        </form>
      }
    />
  );
}
