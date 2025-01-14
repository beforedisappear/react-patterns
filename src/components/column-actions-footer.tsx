export function ColumnActionsFooter({ onAddCard }: { onAddCard: () => void }) {
  return (
    <button
      onClick={onAddCard}
      className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
    >
      + Add Card
    </button>
  );
}
