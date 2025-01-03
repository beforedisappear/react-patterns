interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

interface Column {
  id: string;
  title: string;
  order: number;
}

type Props = {
  editingCard: Card | null;
  setIsCardModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setEditingCard: React.Dispatch<React.SetStateAction<Card | null>>;
  setActiveColumnId: React.Dispatch<React.SetStateAction<string | null>>;
  cardColumnId: string;
  activeColumnId: string | null;
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => Promise<void>;
  cardTitle: string;
  cardDescription: string;
  createCard: (
    columnId: string,
    title: string,
    description: string,
  ) => Promise<void>;
  setCardTitle: React.Dispatch<React.SetStateAction<string>>;
  setCardDescription: React.Dispatch<React.SetStateAction<string>>;
  setCardColumnId: React.Dispatch<React.SetStateAction<string>>;
  columns: Column[];
};

export const ModalCardForm = ({
  editingCard,
  setIsCardModalOpen,
  setEditingCard,
  setActiveColumnId,
  cardColumnId,
  activeColumnId,
  updateCard,
  cardTitle,
  cardDescription,
  createCard,
  setCardTitle,
  setCardDescription,
  setCardColumnId,
  columns,
}: Props) => {
  return (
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
        <label className="block text-sm font-medium text-gray-700">Title</label>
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
  );
};
