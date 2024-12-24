import { Card, Column, DragHandle } from "../App";
import { DragEvent, useState } from "react";

export function CColumn({
  column,
  actions,
  handleColumnDragStart,
  handleColumnDragOver,
  handleColumnDrop,
  handleDragEnd,
  className,
  filteredCards,
  sortByOrder,
  renderSearchCards,
}: {
  column: Column;
  actions: React.ReactNode;
  handleColumnDragStart?: (e: DragEvent<HTMLDivElement>) => void;
  handleColumnDragOver?: (e: DragEvent<HTMLDivElement>) => void;
  handleColumnDrop?: (e: DragEvent<HTMLDivElement>) => void;
  handleDragEnd?: () => void;
  className?: string;
  filteredCards: Card[];
  sortByOrder: <T extends { order: number }>(items: T[]) => T[];
  renderSearchCards: (
    columnSearchQueries: Record<string, string>,
    setColumnSearchQueries: React.Dispatch<React.SetStateAction<Record<string, string>>>,
    getColumnCards: (columnId: string) => Card[],
  ) => React.ReactNode;
}) {
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});
  const getColumnCards = (columnId: string) => {
    const columnSearch = columnSearchQueries[columnId]?.toLowerCase() || "";
    return sortByOrder(
      filteredCards.filter(
        (card) =>
          card.columnId === columnId &&
          (columnSearch === "" ||
            card.title.toLowerCase().includes(columnSearch) ||
            card.description.toLowerCase().includes(columnSearch)),
      ),
    );
  };

  return (
    <div
      draggable
      onDragStart={handleColumnDragStart}
      onDragOver={handleColumnDragOver}
      onDrop={handleColumnDrop}
      onDragEnd={handleDragEnd}
      className={className}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="cursor-grab active:cursor-grabbing">
            <DragHandle />
          </div>
          <h2 className="text-lg font-semibold">{column.title}</h2>
        </div>
        <div className="flex gap-2">
          {actions}
        </div>
      </div>
      {renderSearchCards(columnSearchQueries, setColumnSearchQueries, getColumnCards)}
    </div>
  );
}