import { Card } from '../App';

export function TodoColumnCardActions({
  deleteCard,
  card,
  onEditCard,
}: {
  deleteCard: (id: string) => void;
  card: Card;
  onEditCard: () => void;
}) {
  return (
    <>
      <button
        onClick={onEditCard}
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
