import { Card, Column } from "../../App.tsx";

export function AddCardModal({
  editingCard,
  setIsCardModalOpen,
  setEditingCard,
  cardTitle,
  setCardTitle,
  cardDescription,
  setCardDescription,
  createCard,
  setActiveColumnId,
  cardColumnId,
  updateCard,
  activeColumnId,
  setCardColumnId,
  columns,
}: {
  editingCard: Card | null;
  setIsCardModalOpen: (isOpen: boolean) => void;
  setEditingCard: (card: Card | null) => void;
  cardTitle: string;
  setCardTitle: (title: string) => void;
  cardDescription: string;
  setCardDescription: (description: string) => void;
  createCard: (columnId: string, title: string, description: string) => void;
  updateCard: (
    cardId: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => void;
  activeColumnId: string | null;
  setActiveColumnId: (columnId: string | null) => void;
  cardColumnId: string;
  setCardColumnId: (columnId: string) => void;
  columns: Column[];
}) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">
            {editingCard ? "Edit Card" : "Add Card"}
          </h2>
          <button
            onClick={() => {
              setIsCardModalOpen(false);
              setEditingCard(null);
              setActiveColumnId(null);
            }}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const columnId = editingCard ? cardColumnId : activeColumnId;

            if (editingCard) {
              updateCard(
                editingCard.id,
                cardTitle,
                cardDescription,
                columnId === "" ? null : columnId,
                editingCard.order,
              );
            } else {
              if (!columnId) {
                return;
              }
              createCard(columnId, cardTitle, cardDescription);
            }

            setIsCardModalOpen(false);
            setEditingCard(null);
            setActiveColumnId(null);
            setCardTitle("");
            setCardDescription("");
            setCardColumnId("");
          }}
          className="space-y-4"
        >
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
              onClick={() => {
                setIsCardModalOpen(false);
                setEditingCard(null);
                setActiveColumnId(null);
              }}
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
      </div>
    </div>
  );
}
