import { Card, Column } from "../App";
import { DragHandle } from "./drag-handle";

export function UnassignedTasksColumn({
  sortByOrder,
  filteredCards,
  columns,
  handleCardDragStart,
  setEditingCard,
  setIsCardModalOpen,
  deleteCard,
}: {
  sortByOrder: <
    T extends {
      order: number;
    },
  >(
    items: T[],
  ) => T[];
  filteredCards: Card[];
  columns: Column[];
  handleCardDragStart: (e: React.DragEvent, card: Card) => void;
  setEditingCard: (value: React.SetStateAction<Card | null>) => void;
  setIsCardModalOpen: (value: React.SetStateAction<boolean>) => void;
  deleteCard: (id: string) => Promise<void>;
}) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 min-w-[300px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Unassigned Cards</h2>
      </div>
      <div className="space-y-2">
        {sortByOrder(
          filteredCards.filter(
            (card) =>
              card.columnId === null ||
              columns.every((col) => col.id !== card.columnId),
          ),
        ).map((card) => (
          <div
            key={card.id}
            draggable
            onDragStart={(e) => handleCardDragStart(e, card)}
            className="bg-gray-50 p-3 rounded border border-gray-200"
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
        ))}
      </div>
    </div>
  );
}
