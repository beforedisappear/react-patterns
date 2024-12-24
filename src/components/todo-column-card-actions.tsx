import { Card } from "../App";

export function TodoColumnCardActions({
  setEditingCard,
  setIsCardModalOpen,
  deleteCard,
  card,
}: {
  setEditingCard: (card: Card) => void;
  setIsCardModalOpen: (isOpen: boolean) => void;
  deleteCard: (id: string) => void;
  card: Card;
}) {
  return (
    <>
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
    </>
  );
}
