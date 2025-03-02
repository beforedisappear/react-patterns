import { ReactNode } from 'react';
import { DragHandle } from './drag-handle';

export const Card = ({
  columnId,
  card,
  actions,
  dragEvents: {
    dragOverCardId,
    draggedCardId,
    onCardDragOver,
    onCardDragStart,
    onCardDrop,
    onDragEnd,
  },
}: {
  columnId: string;
  card: Card;
  actions: ReactNode;
  dragEvents: {
    draggedCardId?: string;
    dragOverCardId?: string;
    onCardDragStart: (e: React.DragEvent, card: Card) => void;
    onCardDragOver: (e: React.DragEvent, cardId: string) => void;
    onCardDrop: (e: React.DragEvent, columnId: string, cardId?: string) => void;
    onDragEnd: (e: React.DragEvent) => void;
  };
}) => {
  return (
    <div
      draggable
      onDragStart={e => onCardDragStart(e, card)}
      onDragOver={e => onCardDragOver(e, card.id)}
      onDrop={e => onCardDrop(e, columnId, card.id)}
      onDragEnd={onDragEnd}
      className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
        draggedCardId === card.id ? 'opacity-50' : ''
      } ${dragOverCardId === card.id ? 'border-t-4 border-t-blue-500' : ''}`}
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <div className="cursor-grab active:cursor-grabbing mt-1">
            <DragHandle />
          </div>
          <div>
            <h3 className="font-medium">{card.title}</h3>
            <p className="text-sm text-gray-600">{card.description}</p>
          </div>
        </div>
        <div className="flex gap-2">{actions}</div>
      </div>
    </div>
  );
};
