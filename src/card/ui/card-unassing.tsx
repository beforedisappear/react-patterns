import { ReactNode } from 'react';
import { DragHandle } from '@/shared/ui/drag-handle';

export const CardUnassign = ({
  card,
  actions,
  onCardDragStart,
}: {
  card: Card;
  actions: ReactNode;
  onCardDragStart: VoidFunction;
}) => {
  return (
    <div
      draggable
      onDragStart={e => {
        e.stopPropagation();
        onCardDragStart();
        e.dataTransfer.effectAllowed = 'move';
      }}
      className="bg-gray-50 p-3 rounded border border-gray-200"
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
