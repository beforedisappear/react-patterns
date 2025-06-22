export function CardActions({
  onEditCard,
  onDeleteCard,
}: {
  onEditCard: () => void;
  onDeleteCard: () => void;
}) {
  return (
    <div className="flex gap-2">
      <button
        onClick={onEditCard}
        className="text-gray-600 hover:text-gray-800 text-sm"
      >
        Edit
      </button>
      <button
        onClick={onDeleteCard}
        className="text-red-600 hover:text-red-800 text-sm"
      >
        Delete
      </button>
    </div>
  );
}
