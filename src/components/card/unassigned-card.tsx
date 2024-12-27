export function UnassignedCard({
  cardContent,
  cardActions,
  dragHandlers,
}: {
  cardContent: React.ReactNode;
  cardActions: React.ReactNode;
  dragHandlers: {
    onDragStart: (e: React.DragEvent) => void;
    onDragEnd: () => void;
  };
}) {
  return (
    <div
      draggable
      className="bg-gray-50 p-3 rounded border border-gray-200"
      onDragStart={(e) => dragHandlers.onDragStart(e)}
      onDragEnd={dragHandlers.onDragEnd}
    >
      <div className="flex justify-between items-start">
        {cardContent}
        {cardActions}
      </div>
    </div>
  );
}
