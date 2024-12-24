import { useState } from 'react';
import { Card, Column } from '../App';
import { useDragColumn } from '../hooks/use-drag-column';

export function TodoColumn({
  column,
  handleCardDragOver,
  handleCardDrop,
  draggedCard,
  setIsCardModalOpen,
  setActiveColumnId,
  renderCards,
  actions,
  icon,
  renderInput,
  columns,
  setColumns,
  setDraggedCard,
  setDragOverCardId,
  filteredCards,
}: {
  column: Column;
  filteredCards: Card[];
  handleCardDragOver: (e: React.DragEvent, cardId?: string) => void;
  handleCardDrop: (columnId: string, cardId?: string) => void;
  dragOverCardId: string | null;
  draggedCard: Card | null;
  setEditingCard: React.Dispatch<React.SetStateAction<Card | null>>;
  setIsCardModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  deleteCard: (id: string) => void;
  setActiveColumnId: React.Dispatch<React.SetStateAction<string | null>>;
  renderCards: (handleDragEnd: () => void, cards: Card[]) => React.ReactNode;
  actions: React.ReactNode;
  icon?: React.ReactNode;
  renderInput: (
    columnSearchQueries: Record<string, string>,
    setColumnSearchQueries: React.Dispatch<
      React.SetStateAction<Record<string, string>>
    >
  ) => React.ReactNode;
  columns: Column[];
  setColumns: React.Dispatch<React.SetStateAction<Column[]>>;
  setDraggedCard: React.Dispatch<React.SetStateAction<Card | null>>;
  setDragOverCardId: React.Dispatch<React.SetStateAction<string | null>>;
}) {
  const [columnSearchQueries, setColumnSearchQueries] = useState<
    Record<string, string>
  >({});
  const {
    setDraggedColumn,
    dragOverColumnId,
    handleColumnDragStart,
    setDragOverColumnId,
    handleColumnDragOver,
    handleColumnDrop,
  } = useDragColumn({
    columns,
    onSuccess: setColumns,
  });

  const handleDragEnd = () => {
    setDraggedColumn(null);
    setDraggedCard(null);
    setDragOverColumnId(null);
    setDragOverCardId(null);
  };

  const getColumnCards = (
    columnId: string,
    filteredCards: Card[],
    columnSearchQueries: Record<string, string>
  ) => {
    const columnSearch = columnSearchQueries[columnId]?.toLowerCase() || '';
    return filteredCards.filter(
      (card) =>
        card.columnId === columnId &&
        (columnSearch === '' ||
          card.title.toLowerCase().includes(columnSearch) ||
          card.description.toLowerCase().includes(columnSearch))
    );
  };

  return (
    <div
      key={column.id}
      draggable
      onDragStart={(e) => {
        e.stopPropagation();
        handleColumnDragStart(column);
        e.dataTransfer.effectAllowed = 'move';
      }}
      onDragOver={(e) => {
        e.preventDefault();
        e.stopPropagation();

        handleColumnDragOver(column.id);
      }}
      onDrop={(e) => {
        e.preventDefault();
        e.stopPropagation();

        handleColumnDrop(column.id);
      }}
      onDragEnd={handleDragEnd}
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        dragOverColumnId === column.id ? 'border-2 border-blue-500' : ''
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="cursor-grab active:cursor-grabbing">{icon}</div>
          <h2 className="text-lg font-semibold">{column.title}</h2>
        </div>
        <div className="flex gap-2">{actions}</div>
      </div>
      <div className="mb-4">
        {renderInput(columnSearchQueries, setColumnSearchQueries)}
      </div>
      <div
        className={`space-y-2 min-h-[50px] ${
          draggedCard &&
          getColumnCards(column.id, filteredCards, columnSearchQueries)
            .length === 0
            ? 'border-2 border-dashed border-gray-300 rounded-lg p-2'
            : ''
        }`}
        onDragOver={(e) => handleCardDragOver(e, column.id)}
        onDrop={(e) => {
          e.preventDefault();
          e.stopPropagation();

          handleCardDrop(column.id);
        }}
      >
        {renderCards(
          handleDragEnd,
          getColumnCards(column.id, filteredCards, columnSearchQueries)
        )}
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
}
