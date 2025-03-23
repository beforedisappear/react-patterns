import { ReactNode } from 'react';
import { DragHandle } from '@/shared/ui/drag-handle';

export const Card = ({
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
  card: Card;
  actions: ReactNode;
  dragEvents: {
    draggedCardId?: string;
    dragOverCardId?: string;
    onCardDragStart: VoidFunction;
    onCardDragOver: VoidFunction;
    onCardDrop: VoidFunction;
    onDragEnd: (e: React.DragEvent) => void;
  };
}) => {
  return (
    <div
      draggable
      onDragStart={e => {
        e.stopPropagation();
        onCardDragStart();
        e.dataTransfer.effectAllowed = 'move';
      }}
      onDragOver={e => {
        e.preventDefault();
        e.stopPropagation();
        onCardDragOver();
        if (draggedCardId) {
          e.dataTransfer.dropEffect = 'move';
        }
      }}
      onDrop={e => {
        e.preventDefault();
        e.stopPropagation();
        onCardDrop();
      }}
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
