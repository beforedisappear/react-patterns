import { Column } from "../../App";

export function ColumnItem({
  className,
  column,
  columnHeader,
  columnSearch,
  cards,
  addCardButton,
  handleColumnDragStart,
  handleColumnDragOver,
  handleColumnDrop,
  handleDragEnd,
}: {
  className?: string;
  column?: Column;
  columnHeader: React.ReactNode;
  columnSearch?: React.ReactNode;
  cards: React.ReactNode;
  addCardButton?: React.ReactNode;
  handleColumnDragStart?: (
    e: React.DragEvent<HTMLDivElement>,
    column: Column,
  ) => void;
  handleColumnDragOver?: (
    e: React.DragEvent<HTMLDivElement>,
    columnId: string,
  ) => void;
  handleColumnDrop?: (
    e: React.DragEvent<HTMLDivElement>,
    columnId: string,
  ) => void;
  handleDragEnd?: () => void;
}) {
  return (
    <div
      className={className}
      draggable={!!column}
      onDragStart={(e) =>
        handleColumnDragStart && column && handleColumnDragStart(e, column)
      }
      onDragOver={(e) =>
        handleColumnDragOver && column && handleColumnDragOver(e, column.id)
      }
      onDrop={(e) =>
        handleColumnDrop && column && handleColumnDrop(e, column.id)
      }
      onDragEnd={handleDragEnd}
    >
      {columnHeader}
      {columnSearch}
      {cards}
      {addCardButton}
    </div>
  );
}
