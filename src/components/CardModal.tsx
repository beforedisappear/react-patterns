import { Card, Column } from "../App";
import { Modal } from "./Modal";

interface CardModalProps {
  cardTitle: string;
  cardDescription: string;
  cardColumnId: string;
  columns: Column[];
  editingCard: Card | null;
  setCardTitle: (value: string) => void;
  setCardDescription: (value: string) => void;
  setCardColumnId: (value: string) => void;
  handleClose: () => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

export function CardModal({
  cardTitle,
  cardDescription,
  cardColumnId,
  columns,
  editingCard,
  setCardTitle,
  setCardDescription,
  setCardColumnId,
  handleClose,
  handleSubmit,
}: CardModalProps) {
  return (
    <Modal
      title={editingCard ? "Edit Card" : "Add Card"}
      handleClose={handleClose}
      content={
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              type="text"
              value={cardTitle}
              onChange={(e) => setCardTitle(e.target.value)}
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
              value={cardDescription}
              onChange={(e) => setCardDescription(e.target.value)}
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
                value={cardColumnId}
                onChange={(e) => setCardColumnId(e.target.value)}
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
              onClick={handleClose}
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
      }
    />
  );
}
