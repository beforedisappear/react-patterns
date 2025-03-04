import { ReactNode, useState } from 'react';
import { DragHandle } from './drag-handle';
import { sortByOrder } from '../helpers/sortByOrder';

export const Column = ({
  column,
  cards,
  renderCards,
  renderSearchQuery,
  actions,
  addButton,
  dragEvents: {
    dragOverColumnId,
    onColumnDragStart,
    onColumnDragOver,
    onColumnDrop,
    onDragEnd,
    isDraggedCard,
    onCardDragOver,
    onCardDrop,
  },
}: {
  cards: Card[];
  column: Column;
  renderSearchQuery: ({
    value,
    onChange,
  }: {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  }) => ReactNode;
  actions: ReactNode;
  addButton: ReactNode;
  renderCards: (card: Card) => ReactNode;
  dragEvents: {
    dragOverColumnId: string | null;
    onColumnDragStart: VoidFunction;
    onColumnDragOver: VoidFunction;
    onColumnDrop: VoidFunction;
    onDragEnd: (e: React.DragEvent) => void;
    isDraggedCard: boolean;
    onCardDragOver: VoidFunction;
    onCardDrop: VoidFunction;
  };
}) => {
  const [columnSearchQueries, setColumnSearchQueries] = useState<Record<string, string>>({});

  const getColumnCards = (columnId: string) => {
    const columnSearch = columnSearchQueries[columnId]?.toLowerCase() || '';
    return sortByOrder(
      cards.filter(
        card =>
          card.columnId === columnId &&
          (columnSearch === '' ||
            card.title.toLowerCase().includes(columnSearch) ||
            card.description.toLowerCase().includes(columnSearch)),
      ),
    );
  };

  return (
    <div
      draggable
      onDragStart={e => {
        e.stopPropagation();
        onColumnDragStart();
        e.dataTransfer.effectAllowed = 'move';
      }}
      onDragOver={e => {
        e.preventDefault();
        e.stopPropagation();
        onColumnDragOver();
        if (isDraggedCard) {
          e.dataTransfer.dropEffect = 'move';
        }
      }}
      onDrop={e => {
        e.preventDefault();
        e.stopPropagation();
        onColumnDrop();
        if (isDraggedCard) {
          e.dataTransfer.dropEffect = 'move';
        }
      }}
      onDragEnd={onDragEnd}
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        dragOverColumnId === column.id ? 'border-2 border-blue-500' : ''
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="cursor-grab active:cursor-grabbing">
            <DragHandle />
          </div>
          <h2 className="text-lg font-semibold">{column.title}</h2>
        </div>
        <div className="flex gap-2">{actions}</div>
      </div>
      <div className="mb-4">
        {renderSearchQuery({
          value: columnSearchQueries[column.id] || '',
          onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
            setColumnSearchQueries({
              ...columnSearchQueries,
              [column.id]: e.target.value,
            }),
        })}
      </div>
      <div
        className={`space-y-2 min-h-[50px] ${
          isDraggedCard ? 'border-2 border-dashed border-gray-300 rounded-lg p-2' : ''
        }`}
        onDragOver={e => {
          e.preventDefault();
          e.stopPropagation();
          onCardDragOver();
          if (isDraggedCard) {
            e.dataTransfer.dropEffect = 'move';
          }
        }}
        onDrop={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onCardDrop();
        }}
      >
        {getColumnCards(column.id).map(card => renderCards(card))}
        {addButton}
      </div>
    </div>
  );
};
