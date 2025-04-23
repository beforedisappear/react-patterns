import { Card, Column } from "../App";

const DragHandle = () => (
  <svg
    className="w-4 h-4 text-gray-400 cursor-move"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 8h16M4 16h16"
    />
  </svg>
);

export function TaskCard({
  handleCardDragStart,
  handleCardDragOver,
  handleCardDrop,
  handleDragEnd,
  card,
  column,
  draggedCard,
  dragOverCardId,
  setEditingCard,
  setIsCardModalOpen,
  deleteCard,
}: {
  handleCardDragStart: (e: React.DragEvent, card: Card) => void;
  handleCardDragOver: (e: React.DragEvent, cardId: string) => void;
  handleCardDrop: (
    e: React.DragEvent,
    targetColumnId: string,
    targetCardId?: string,
  ) => Promise<void>;
  handleDragEnd: () => void;
  setEditingCard: (value: React.SetStateAction<Card | null>) => void;
  card: Card;
  column: Column;
  draggedCard: Card | null;
  dragOverCardId: string | null;
  setIsCardModalOpen: (value: React.SetStateAction<boolean>) => void;
  deleteCard: (id: string) => Promise<void>;
}) {
  return (
    <div
      draggable
      onDragStart={(e) => handleCardDragStart(e, card)}
      onDragOver={(e) => handleCardDragOver(e, card.id)}
      onDrop={(e) => handleCardDrop(e, column.id, card.id)}
      onDragEnd={handleDragEnd}
      className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
        draggedCard?.id === card.id ? "opacity-50" : ""
      } ${dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`}
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <div className="cursor-grab active:cursor-grabbing mt-1">
            <DragHandle />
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
    </div>
  );
}
