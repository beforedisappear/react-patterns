import { Card } from "../../App";

export function CardActions({
  card,
  setEditingCard,
  setIsCardModalOpen,
  deleteCard,
}: {
  card: Card;
  setEditingCard: (card: Card | null) => void;
  setIsCardModalOpen: (isOpen: boolean) => void;
  deleteCard: (id: string) => void;
}) {
  return (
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
  );
}
