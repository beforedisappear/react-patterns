import { useState } from "react";
import { Card, Column } from "../App";

interface RenderColumnCard{
  cards: Card[];
  columns: Column[];
  searchQuery: string,
  handleColumnDragStart: (e: React.DragEvent, column: Column) => void;
  handleColumnDragOver: (e: React.DragEvent, id: string) => void;
  handleColumnDrop: (e: React.DragEvent, id: string) => void;
  handleDragEnd: () => void;
  dragHandle: React.ReactNode;
  renderControlActions: (column: Column) => React.ReactNode;
  handleCardDragOver: (e: React.DragEvent, id: string) => void;
  handleCardDrop: (e: React.DragEvent, id: string) => void;
  renderCardTtem: (card: Card, column: Column) => React.ReactNode;
  renderUnassignedCardTtem:  (card: Card) => React.ReactNode;
  renderButton: (column: Column) => React.ReactNode;
  showUnassigned: boolean;
  draggedCard: Card | null;
  dragOverColumnId: string | null;
}


export default function RenderColumnsCar({
  cards,
  columns,
  searchQuery,
  handleColumnDragStart,
  handleColumnDragOver,
  handleColumnDrop,
  handleDragEnd,
  dragHandle,
  renderControlActions,
  handleCardDragOver,
  handleCardDrop,
  renderCardTtem,
  renderUnassignedCardTtem,
  renderButton,
  showUnassigned,
  draggedCard,
  dragOverColumnId
}: RenderColumnCard) {
   const [columnSearchQueries, setColumnSearchQueries] = useState<
      Record<string, string>
    >({});

    const sortByOrder = <T extends { order: number }>(items: T[]): T[] => {
      return [...items].sort((a, b) => a.order - b.order);
    };
  
    const filteredCards = cards.filter(
      (card) =>
        card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        card.description.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  
    const sortedColumns = sortByOrder(columns);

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

    const getUnassignedCards = () => {
      return sortByOrder(
        filteredCards.filter(
          (card) =>
            card.columnId === null ||
            columns.every((col) => col.id !== card.columnId),
        ),
      );
    };
    


  return (
    <div className="flex gap-4 overflow-x-auto">
      {sortedColumns.map((column) => (
        <div
          key={column.id}
          draggable
          onDragStart={(e) => handleColumnDragStart(e, column)}
          onDragOver={(e) => handleColumnDragOver(e, column.id)}
          onDrop={(e) => handleColumnDrop(e, column.id)}
          onDragEnd={handleDragEnd}
          className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${dragOverColumnId === column.id ? "border-2 border-blue-500" : ""
            }`}
        >
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <div className="cursor-grab active:cursor-grabbing">
                {dragHandle}
                {/* <DragHandle /> */}
              </div>
              <h2 className="text-lg font-semibold">{column.title}</h2>
            </div>
            {renderControlActions(column)}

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
            className={`space-y-2 min-h-[50px] ${draggedCard && getColumnCards(column.id).length === 0
              ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
              : ""
              }`}
            onDragOver={(e) => handleCardDragOver(e, column.id)}
            onDrop={(e) => handleCardDrop(e, column.id)}
          >
            {getColumnCards(column.id).map((card) =>
              renderCardTtem(card, column)
            )}
          
            {renderButton(column)}
         
          </div>
        </div>
      ))}

      {/* Unassigned Cards */}
      {showUnassigned && (
        <div className="bg-white rounded-lg shadow-md p-4 min-w-[300px]">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Unassigned Cards</h2>
          </div>
          <div className="space-y-2">
            {/* {unassignedCard} */}
            {getUnassignedCards().map((card) => (
              renderUnassignedCardTtem(card)
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
