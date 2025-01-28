import { FormEvent, useState } from "react";
import { Card, Column } from "../../App";

interface FormAddCardProps {
  editingCard: Card | null;
  columns: Column[];
  activeColumnId: Card["id"] | null;
  onUpdateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => void;
  onCreateCard: (columnId: string, title: string, description: string) => void;
  onCancel: () => void;
  onReset: () => void;
}

interface IFormData {
  title: string;
  description: string;
  columnId: Column["id"];
}

export const FormAddCard = ({
  columns,
  editingCard,
  onUpdateCard,
  onCreateCard,
  activeColumnId,
  onCancel,
  onReset,
}: FormAddCardProps) => {
  const [formData, setFormData] = useState<IFormData>({
    title: editingCard?.title || "",
    description: editingCard?.description || "",
    columnId: editingCard?.columnId || "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const columnId = editingCard ? formData.columnId : activeColumnId;

    if (editingCard) {
      onUpdateCard(
        editingCard.id,
        formData.title,
        formData.description,
        columnId === "" ? null : columnId,
        editingCard.order,
      );
    } else {
      if (!columnId) {
        return;
      }
      onCreateCard(columnId, formData.title, formData.description);
    }

    onCancel();
    onReset();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, title: e.target.value }))
          }
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          required
          autoFocus
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          value={formData.description}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, description: e.target.value }))
          }
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          rows={3}
          required
        />
      </div>
      {editingCard && (
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Column
          </label>
          <select
            value={formData.columnId}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, columnId: e.target.value }))
            }
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="">No Column</option>
            {columns.map((column) => (
              <option key={column.id} value={column.id}>
                {column.title}
              </option>
            ))}
          </select>
        </div>
      )}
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
          {editingCard ? "Update" : "Create"}
        </button>
      </div>
    </form>
  );
};
