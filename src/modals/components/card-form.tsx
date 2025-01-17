import { useCardForm } from "../hooks/use-card-form";
import { Card, Column, InitCard } from "../types";

export function CardForm({
  editingCard,
  isEditCard,
  columns,
  activeColumnId,
  onUpdate,
  onCreate,
  onClose,
}: {
  editingCard: Card | null;
  isEditCard: boolean;
  columns: Column[];
  activeColumnId: string | null;
  onUpdate: (card: Card) => Promise<void>;
  onCreate: (card: InitCard) => Promise<void>;
  onClose: () => void;
}) {
  const { card, handleCardField, handleSubmit } = useCardForm({
    editingCard,
    activeColumnId,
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
          value={card.title}
          name="title"
          onChange={handleCardField}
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
          value={card.description}
          name="description"
          onChange={handleCardField}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          rows={3}
          required
        />
      </div>
      {isEditCard && (
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Column
          </label>
          <select
            value={card.columnId || ""}
            name="columnId"
            onChange={handleCardField}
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
          onClick={onClose}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
        >
          {isEditCard ? "Update" : "Create"}
        </button>
      </div>
    </form>
  );
}
