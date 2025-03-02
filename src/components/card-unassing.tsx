import { ReactNode } from 'react';
import { DragHandle } from './drag-handle';

export const CardUnassign = ({
  card,
  actions,
  onDragStart
}: {
  card: Card;
  actions: ReactNode;
  onDragStart: (e: React.DragEvent, card: Card) => void;
}) => {
  return (
    <div
      draggable
      onDragStart={e => onDragStart(e, card)}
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
