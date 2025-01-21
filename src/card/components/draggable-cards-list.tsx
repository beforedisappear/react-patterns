import { Card } from "../../hooks/use-cards";

export function DraggableCardsList({
  isEmptyListWhileDragging,
  cards,
  columnId,
  list,
  dragHandlers,
}: {
  isEmptyListWhileDragging: boolean;
  cards: Card[];
  columnId: string;
  list: React.ReactNode;
  dragHandlers: {
    onDragOver: (columnId: string) => void;
    onDrop: (cards: Card[], columnId: string, cardId?: string) => void;
  };
}) {
  return (
    <div
      className={`space-y-2 min-h-[50px] ${
        isEmptyListWhileDragging
          ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
          : ""
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        e.stopPropagation();
        dragHandlers.onDragOver(columnId);
      }}
      onDrop={(e) => {
        e.preventDefault();
        e.stopPropagation();
        dragHandlers.onDrop(cards, columnId);
      }}
    >
      {list}
    </div>
  );
}
