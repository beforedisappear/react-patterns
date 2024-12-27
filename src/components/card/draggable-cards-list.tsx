export function DraggableCardsList({
  isEmptyListWhileDragging,
  columnId,
  list,
  dragHandlers,
}: {
  isEmptyListWhileDragging: boolean;
  columnId: string;
  list: React.ReactNode;
  dragHandlers: {
    handleCardDragOver: (e: React.DragEvent, columnId: string) => void;
    handleCardDrop: (
      e: React.DragEvent,
      columnId: string,
      cardId?: string,
    ) => void;
  };
}) {
  return (
    <div
      className={`space-y-2 min-h-[50px] ${
        isEmptyListWhileDragging
          ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
          : ""
      }`}
      onDragOver={(e) => dragHandlers.handleCardDragOver(e, columnId)}
      onDrop={(e) => dragHandlers.handleCardDrop(e, columnId)}
    >
      {list}
    </div>
  );
}
