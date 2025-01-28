import { FormEvent, SetStateAction } from "react";
import { Card, Column } from "../../App";

interface FormChangeInputs {
  setCardTitle: (value: SetStateAction<string>) => void;
  setCardDescription: (value: SetStateAction<string>) => void;
  setCardColumnId: (value: SetStateAction<Card["id"]>) => void;
}

interface FormAddCardProps {
  editingCard: Card | null;
  cardTitle: string;
  cardDescription: string;
  columns: Column[];
  cardColumnId: Card["id"];
  activeColumnId: Card["id"] | null;
  changeActions: FormChangeInputs;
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

export const FormAddCard = ({
  cardColumnId,
  columns,
  editingCard,
  onUpdateCard,
  onCreateCard,
  changeActions,
  cardTitle,
  cardDescription,
  activeColumnId,
  onCancel,
  onReset,
}: FormAddCardProps) => {
  const { setCardTitle, setCardDescription, setCardColumnId } = changeActions;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const columnId = editingCard ? cardColumnId : activeColumnId;

    if (editingCard) {
      onUpdateCard(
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
      onCreateCard(columnId, cardTitle, cardDescription);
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
