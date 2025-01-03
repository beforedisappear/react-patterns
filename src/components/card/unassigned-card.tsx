export function UnassignedCard({
  cardContent,
  cardActions,
  dragHandlers,
}: {
  cardContent: React.ReactNode;
  cardActions: React.ReactNode;
  dragHandlers: {
    onDragStart: () => void;
    onDragEnd: () => void;
  };
}) {
  return (
    <div
      draggable
      className="bg-gray-50 p-3 rounded border border-gray-200"
      onDragStart={(e) => {
        e.stopPropagation();
        dragHandlers.onDragStart();
        e.dataTransfer.effectAllowed = "move";
      }}
      onDragEnd={dragHandlers.onDragEnd}
    >
      <div className="flex justify-between items-start">
        {cardContent}
        {cardActions}
      </div>
    </div>
  );
}
