import { Column } from "../../App";

export function CardsList({
  column,
  list,
  className,
  handleCardDragOver,
  handleCardDrop,
}: {
  column?: Column;
  list: React.ReactNode;
  className?: string;
  handleCardDragOver?: (e: React.DragEvent, columnId: string) => void;
  handleCardDrop?: (
    e: React.DragEvent,
    columnId: string,
    cardId?: string,
  ) => void;
}) {
  return (
    <div
      className={className}
      onDragOver={(e) =>
        handleCardDragOver && column && handleCardDragOver(e, column.id)
      }
      onDrop={(e) => handleCardDrop && column && handleCardDrop(e, column.id)}
    >
      {list}
    </div>
  );
}
