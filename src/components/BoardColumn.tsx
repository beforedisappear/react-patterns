import React, { useState } from "react";
import { Card, Column as ColumnInterface } from "../App";
import { useModalStore } from "../shared/ui/Modal/store";
import { sortByOrder } from "../utils/sordByOrder";
import { ColumnCard } from "./ColumnCard";
import { DragAndDrop } from "./DragAndDrop";
import { DragHandle } from "./DragHandle";

type ColumnProps = {
  column: ColumnInterface;
  onDragStart?: (e: React.DragEvent) => void;
  onDragOver?: (e: React.DragEvent) => void;
  onDragEnd?: () => void;
  className?: string;
  setEditingColumn: (column: ColumnInterface) => void;
  draggedCard: Card | null;
  onCardDragOver: (e: React.DragEvent, id?: string) => void;
  onCardDrop: (e: React.DragEvent, targetColumnId: string, id?: string) => void;
  setActiveColumnId: React.Dispatch<React.SetStateAction<string | null>>;
  setEditingCard: (card: Card) => void;
  deleteCard: (id: string) => void;
  onCardDragStart: (e: React.DragEvent, card: Card) => void;
  dragOverCardId: string | null;
  filteredCards: Card[];
  deleteColumn: (id: string) => void;
};

export const BoardColumn = ({
  column,
  onDragOver,
  onDragEnd,
  setEditingColumn,
  draggedCard,
  onCardDragOver,
  onCardDrop,
  setActiveColumnId,
  setEditingCard,
  deleteCard,
  onCardDragStart,
  dragOverCardId,
  filteredCards,
  deleteColumn,
  className,
}: ColumnProps) => {
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});
  const { toggleModal } = useModalStore();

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
    <div className={className}>
      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="cursor-grab active:cursor-grabbing">
            <DragHandle />
          </div>
          <h2 className="text-lg font-semibold">{column.title}</h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setEditingColumn(column);
              toggleModal("editColumn");
            }}
            className="text-gray-600 hover:text-gray-800"
          >
            Edit
          </button>
          <button
            onClick={() => deleteColumn(column.id)}
            className="text-red-600 hover:text-red-800"
          >
            Delete
          </button>
        </div>
      </div>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search in column..."
          value={columnSearchQueries[column.id] || ""}
          onChange={(e) =>
            setColumnSearchQueries((prev) => ({
              ...prev,
              [column.id]: e.target.value,
            }))
          }
          className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      {/* BODY */}
      <div
        className={`space-y-2 min-h-[50px] ${
          draggedCard && getColumnCards(column.id).length === 0
            ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
            : ""
        }`}
        onDragOver={onDragOver}
        onDrop={(e) => onCardDrop(e, column.id)}
      >
        {getColumnCards(column.id).map((card: Card) => (
          <DragAndDrop
            onDragStart={(e) => onCardDragStart(e, card)}
            onDragOver={(e) => onCardDragOver(e, card.id)}
            onDrop={(e) => onCardDrop(e, column.id, card.id)}
            onDragEnd={onDragEnd}
            key={card.id}
          >
            <ColumnCard
              setEditingCard={setEditingCard}
              deleteCard={deleteCard}
              card={card}
              className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
                draggedCard?.id === card.id ? "opacity-50" : ""
              } ${dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`}
            />
          </DragAndDrop>
        ))}
      </div>

      {/* FOOTER */}
      <button
        onClick={() => {
          setActiveColumnId(column.id);
          toggleModal("addCard");
        }}
        className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
      >
        + Add Card
      </button>
    </div>
  );
};
