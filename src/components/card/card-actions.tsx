import { Card } from "../../hooks/use-cards";

export function CardActions({
  card,
  onEditCard,
  onDeleteCard,
}: {
  card: Card;
  onEditCard: (card: Card) => void;
  onDeleteCard: (id: string) => void;
}) {
  return (
    <div className="flex gap-2">
      <button
        onClick={() => onEditCard(card)}
        className="text-gray-600 hover:text-gray-800 text-sm"
      >
        Edit
      </button>
      <button
        onClick={() => onDeleteCard(card.id)}
        className="text-red-600 hover:text-red-800 text-sm"
      >
        Delete
      </button>
    </div>
  );
}
