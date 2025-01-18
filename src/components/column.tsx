import { FC, ReactNode, useState } from "react";
import { Card, Column as ColumnType } from "../App";
import { DragHandle } from "./drag-handle";
import { sortByOrder } from "../shared/utils/sort-by-order";

type TColumnProps = {
  handleColumnDragStart: (e: React.DragEvent, column: ColumnType) => void;
  handleColumnDragOver: (e: React.DragEvent, columnId: string) => void;
  handleColumnDrop: (
    e: React.DragEvent,
    targetColumnId: string,
  ) => Promise<void>;
  handleDragEnd: () => void;
  setEditingColumn: (value: React.SetStateAction<ColumnType | null>) => void;
  setIsColumnModalOpen: (value: React.SetStateAction<boolean>) => void;
  deleteColumn: (id: string) => Promise<void>;
  handleCardDragOver: (e: React.DragEvent, cardId?: string) => void;
  handleCardDrop: (
    e: React.DragEvent,
    targetColumnId: string | null,
    targetCardId?: string,
  ) => Promise<void>;
  setActiveColumnId: (value: React.SetStateAction<string | null>) => void;
  setIsCardModalOpen: (value: React.SetStateAction<boolean>) => void;
  column: ColumnType;
  dragOverColumnId: string | null;
  draggedCard: Card | null;
  renderCadrs: (card: Card) => ReactNode;
  filteredCards: Card[];
};

export const Column: FC<TColumnProps> = ({
  column,
  dragOverColumnId,
  draggedCard,
  handleColumnDragStart,
  handleColumnDragOver,
  handleColumnDrop,
  handleDragEnd,
  setEditingColumn,
  setIsColumnModalOpen,
  deleteColumn,
  handleCardDragOver,
  handleCardDrop,
  setActiveColumnId,
  setIsCardModalOpen,
  renderCadrs,
  filteredCards,
}) => {
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});

  const getColumnCards = (columnId: string): Card[] => {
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
      onDragStart={(e) => handleColumnDragStart(e, column)}
      onDragOver={(e) => handleColumnDragOver(e, column.id)}
      onDrop={(e) => handleColumnDrop(e, column.id)}
      onDragEnd={handleDragEnd}
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        dragOverColumnId === column.id ? "border-2 border-blue-500" : ""
      }`}
    >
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
              setIsColumnModalOpen(true);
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

      <div
        className={`space-y-2 min-h-[50px] ${
          draggedCard && getColumnCards(column.id).length === 0
            ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
            : ""
        }`}
        onDragOver={(e) => handleCardDragOver(e, column.id)}
        onDrop={(e) => handleCardDrop(e, column.id)}
      >
        {getColumnCards(column.id).map((card) => renderCadrs(card))}
        <button
          onClick={() => {
            setActiveColumnId(column.id);
            setIsCardModalOpen(true);
          }}
          className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
        >
          + Add Card
        </button>
      </div>
    </div>
  );
};
