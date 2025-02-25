type DragAndDropProps = {
  onDragStart?: (e: React.DragEvent) => void;
  onDragOver?: (e: React.DragEvent) => void;
  onDrop?: (e: React.DragEvent) => void;
  onDragEnd?: () => void;
  className?: string;
  children: React.ReactNode;
};

export const DragAndDrop = ({
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  className,
  children,
}: DragAndDropProps) => {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      className={className}
    >
      {children}
    </div>
  );
};
