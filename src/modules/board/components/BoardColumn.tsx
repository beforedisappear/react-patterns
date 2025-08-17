import { useState } from "react";

import type { Card, Column } from "@/interfaces/board";

interface Props {
  onDragStart?: (e: React.DragEvent) => void;
  onDragOver?: (e: React.DragEvent) => void;
  onDrop?: (e: React.DragEvent) => void;
  onDragEnd?: () => void;
  dragOverColumnId?: string | null;
  dragHandle?: React.ReactNode;
  cards: Card[];
  onAdd?: () => void;
  length: number;
  actionButtons?: React.ReactNode;
  onDragCardOver?: (e: React.DragEvent) => void;
  onDragCardDrop?: (e: React.DragEvent) => void;
  column: Column;
  renderCard: (card: Card) => React.ReactNode;
  renderSearch?: (
    value: string,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  ) => React.ReactNode;
}

export const BoardColumn = ({
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  onDragCardOver,
  onDragCardDrop,
  dragOverColumnId,
  dragHandle,
  renderCard,
  cards,
  renderSearch,
  onAdd,
  actionButtons,
  length,
  column,
}: Props) => {
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});

  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        dragOverColumnId === column.id ? "border-2 border-blue-500" : ""
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="cursor-grab active:cursor-grabbing">{dragHandle}</div>
          <h2 className="text-lg font-semibold">{column.title}</h2>
        </div>
        {actionButtons}
      </div>

      <div className="mb-4">
        {renderSearch &&
          renderSearch(columnSearchQueries[column.id] || "", (e) =>
            setColumnSearchQueries((prev) => ({
              ...prev,
              [column.id]: e.target.value,
            })),
          )}
      </div>

      <div
        className={`space-y-2 min-h-[50px] ${
          length === 0
            ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
            : ""
        }`}
        onDragOver={onDragCardOver}
        onDrop={onDragCardDrop}
      >
        {cards
          .filter((card) =>
            card.title
              .toLowerCase()
              .includes(columnSearchQueries[column.id] || ""),
          )
          .map((card) => renderCard(card))}

        {onAdd && (
          <button
            onClick={onAdd}
            className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
          >
            + Add Card
          </button>
        )}
      </div>
    </div>
  );
};
