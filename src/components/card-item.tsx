export function CardItem({
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  isDraggedCard,
  isDragOverCard,
  children,
}: {
  onDragStart: () => void;
  onDragOver?: () => void;
  onDrop?: () => void;
  onDragEnd?: () => void;
  isDraggedCard?: boolean;
  isDragOverCard?: boolean;
  children: React.ReactNode;
}) {
  const handleCardDragStart = (e: React.DragEvent) => {
    e.stopPropagation();
    onDragStart();
    e.dataTransfer.effectAllowed = "move";
  };

  const handleCardDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onDragOver?.();
    e.dataTransfer.dropEffect = "move";
  };

  const handleCardDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onDrop?.();
  };

  const handleCardDragEnd = () => {
    onDragEnd?.();
  };
  return (
    <div
      draggable
      onDragStart={handleCardDragStart}
      onDragOver={handleCardDragOver}
      onDrop={handleCardDrop}
      onDragEnd={handleCardDragEnd}
      className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
        isDraggedCard ? "opacity-50" : ""
      } ${isDragOverCard ? "border-t-4 border-t-blue-500" : ""}`}
    >
      {children}
    </div>
  );
}
