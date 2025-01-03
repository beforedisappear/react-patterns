import { Card } from "./Card";

interface Column {
  id: string;
  title: string;
  order: number;
}

interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

type Props = {
  column: Column;
  handleColumnDragStart: (e: React.DragEvent, column: Column) => void;
  handleColumnDragOver: (e: React.DragEvent, columnId: string) => void;
  handleColumnDrop: (
    e: React.DragEvent,
    targetColumnId: string,
  ) => Promise<void>;
  handleDragEnd: () => void;
  dragOverColumnId: string | null;
  setEditingColumn: React.Dispatch<React.SetStateAction<Column | null>>;
  setIsColumnModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  deleteColumn: (id: string) => Promise<void>;
  columnSearchQueries: Record<string, string>;
  setColumnSearchQueries: React.Dispatch<
    React.SetStateAction<Record<string, string>>
  >;
  draggedCard: Card | null;
  getColumnCards: (columnId: string) => Card[];
  handleCardDragOver: (e: React.DragEvent, cardId?: string) => void;
  handleCardDrop: (
    e: React.DragEvent,
    targetColumnId: string,
    targetCardId?: string,
  ) => Promise<void>;
  setActiveColumnId: React.Dispatch<React.SetStateAction<string | null>>;
  setIsCardModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  //
  handleCardDragStart: (e: React.DragEvent, card: Card) => void;
  dragOverCardId: string | null;
  setEditingCard: React.Dispatch<React.SetStateAction<Card | null>>;
  deleteCard: (id: string) => Promise<void>;
  cursor: React.ReactNode;
};

export const Column = ({
  column,
  handleColumnDragStart,
  handleColumnDragOver,
  handleColumnDrop,
  handleDragEnd,
  dragOverColumnId,
  setEditingColumn,
  setIsColumnModalOpen,
  deleteColumn,
  columnSearchQueries,
  setColumnSearchQueries,
  draggedCard,
  getColumnCards,
  handleCardDragOver,
  handleCardDrop,
  setActiveColumnId,
  setIsCardModalOpen,
  //
  handleCardDragStart,
  dragOverCardId,
  setEditingCard,
  deleteCard,
  cursor,
}: Props) => {
  return (
    <div
      key={column.id}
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
          <div className="cursor-grab active:cursor-grabbing">{cursor}</div>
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
          value={columnSearchQueries[Number(column.id)] || ""}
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
        {getColumnCards(column.id).map((card) => (
          <Card
            key={card.id}
            card={card}
            columnId={column.id}
            handleCardDragStart={handleCardDragStart}
            handleCardDragOver={handleCardDragOver}
            handleCardDrop={handleCardDrop}
            handleDragEnd={handleDragEnd}
            draggedCard={draggedCard}
            dragOverCardId={dragOverCardId}
            setEditingCard={setEditingCard}
            setIsCardModalOpen={setIsCardModalOpen}
            deleteCard={deleteCard}
            cursor={cursor}
          />
        ))}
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
