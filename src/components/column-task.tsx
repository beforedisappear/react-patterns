import { DragHande } from "./drag-hande.tsx";
import { Card } from "../App.tsx";

export function ColumnTask({
  card,
  setEditingCard,
  setIsCardModalOpen,
  deleteCard,
}: {
  card: Card;
  setEditingCard: (card: Card) => void;
  setIsCardModalOpen: (isOpen: boolean) => void;
  deleteCard: (cardId: string) => void;
}) {
  return (
    <div className="flex justify-between items-start">
      <div className="flex gap-2">
        <div className="cursor-grab active:cursor-grabbing mt-1">
          <DragHande />
        </div>
        <div>
          <h3 className="font-medium">{card.title}</h3>
          <p className="text-sm text-gray-600">{card.description}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => {
            setEditingCard(card);
            setIsCardModalOpen(true);
          }}
          className="text-gray-600 hover:text-gray-800 text-sm"
        >
          Edit
        </button>
        <button
          onClick={() => deleteCard(card.id)}
          className="text-red-600 hover:text-red-800 text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
