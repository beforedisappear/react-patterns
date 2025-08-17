import type { Card } from "@/interfaces/board";

export const BoardColumnCard = ({
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  actionButtons,
  dragHandle,
  draggedCard,
  dragOverCardId,
  card,
}: {
  onDragStart: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onDragEnd: () => void;
  draggedCard: Card | null;
  card: Card;
  dragOverCardId: string | null;
  actionButtons: React.ReactNode;
  dragHandle: React.ReactNode;
}) => {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
        draggedCard?.id === card.id ? "opacity-50" : ""
      } ${dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`}
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <div className="cursor-grab active:cursor-grabbing mt-1">
            {dragHandle}
          </div>
          <div>
            <h3 className="font-medium">{card.title}</h3>
            <p className="text-sm text-gray-600">{card.description}</p>
          </div>
        </div>
        {actionButtons}
      </div>
    </div>
  );
};
