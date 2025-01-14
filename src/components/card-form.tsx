import { useState } from "react";
import type { Card, CreatingCard } from "../hooks/use-cards";
import type { Column } from "../hooks/use-columns";

export function CardForm({
  editingCard,
  activeColumnId,
  columns,
  onUpdate,
  onCreate,
  onCancel,
}: {
  editingCard: Card | null;
  activeColumnId: string | null;
  columns: Column[];
  onUpdate: (card: Card) => Promise<void>;
  onCreate: (card: CreatingCard) => Promise<void>;
  onCancel: () => void;
}) {
  const hasEditingCard = !!editingCard;

  const initCard: CreatingCard = {
    title: "",
    description: "",
    columnId: activeColumnId || "",
  };

  const [card, setCard] = useState<Card | CreatingCard>(() =>
    hasEditingCard ? editingCard : initCard,
  );

  const handleCard = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setCard({ ...card, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (hasEditingCard) {
      await onUpdate({ ...card, columnId: card.columnId || null } as Card);
    } else {
      await onCreate({
        ...card,
        columnId: card.columnId || null,
      } as CreatingCard);
    }
    onCancel();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          value={card.title}
          name="title"
          onChange={handleCard}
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
          onChange={handleCard}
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
            value={card.columnId || ""}
            name="columnId"
            onChange={handleCard}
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
          {hasEditingCard ? "Update" : "Create"}
        </button>
      </div>
    </form>
  );
}
