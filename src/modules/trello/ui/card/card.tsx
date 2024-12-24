import { DragHandle } from "../shared/drag-handle.tsx";
import { Card } from "../../domain";
import { ReactNode } from "react";

export const CardView = ({
  card,
  onCardDragStart,
  onCardDragOver,
  onCardDrop,
  onDragEnd,
  draggedCard,
  dragOverCardId,
  actions,
}: {
  card: Card;
  actions: ReactNode;
  onCardDragStart: (card: Card) => void;
  onCardDragOver?: (cardId?: string) => void;
  onCardDrop?: (targetColumnId: string, targetCardId?: string) => void;
  draggedCard: Card | null;
  dragOverCardId: string | null;
  onDragEnd: () => void;
}) => {
  return (
    <div
      draggable
      onDragStart={(e) => {
        e.stopPropagation();
        onCardDragStart(card);
        e.dataTransfer.effectAllowed = "move";
      }}
      onDragOver={(e) => {
        e.preventDefault();
        onCardDragOver?.(card?.id);
        e.dataTransfer.dropEffect = "move";
      }}
      onDrop={(e) => {
        e.preventDefault();
        onCardDrop?.(card.columnId, card?.id);
      }}
      onDragEnd={onDragEnd}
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
        <div className="flex gap-2">{actions}</div>
      </div>
    </div>
  );
};
