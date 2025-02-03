export function ColumnItem({
  children,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  isDragOver,
}: {
  children: React.ReactNode;
  onDragStart: () => void;
  onDragOver: () => void;
  onDrop: () => void;
  onDragEnd: () => void;
  isDragOver: boolean;
}) {
  const handleColumnDragStart = (e: React.DragEvent) => {
    e.stopPropagation();
    onDragStart();
    e.dataTransfer.effectAllowed = "move";
  };

  const handleColumnDragOver = (e: React.DragEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onDragOver();
    e.dataTransfer.dropEffect = "move";
  };

  const handleColumnDrop = (e: React.DragEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onDrop();
  };

  const handleColumnDragEnd = () => {
    onDragEnd();
  };

  return (
    <div
      draggable
      onDragStart={handleColumnDragStart}
      onDragOver={handleColumnDragOver}
      onDrop={handleColumnDrop}
      onDragEnd={handleColumnDragEnd}
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        isDragOver ? "border-2 border-blue-500" : ""
      }`}
    >
      {children}
    </div>
  );
}
