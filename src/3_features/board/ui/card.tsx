import { TCard } from '@/services/board';

import { DragHandle } from '@/shared/assets/drag-handle';
import { cn } from '@/shared/lib';
import { Button } from '@/shared/ui/button';

import { ComponentProps, ReactNode } from 'react';

type Props = {
  card: TCard;
  className?: string;
  actions?: ReactNode;
  workerSelect?: ReactNode;
  draggedOver?: boolean;
  dragged?: boolean;
} & ComponentProps<'div'>;

export const Card = (props: Props) => {
  const { className, dragged, draggedOver, draggable, workerSelect, card, actions, ...rest } =
    props;
  return (
    <div
      className={cn(
        'bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px]',
        {
          'opacity-50': dragged,
          'border-t-4 border-t-blue-500': draggedOver,
        },
        className
      )}
      draggable={draggable}
      {...rest}
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          {draggable && (
            <div className="cursor-grab active:cursor-grabbing mt-1">
              <DragHandle />
            </div>
          )}
          <div>
            <h3 className="font-medium">{card.title}</h3>
            <p className="text-sm text-gray-600">{card.description}</p>
          </div>
        </div>
        {actions && <div className="flex gap-2">{actions}</div>}
      </div>
      {workerSelect && <div className="mt-4">{workerSelect}</div>}
    </div>
  );
};

const CardActions = ({
  onEditClick,
  onDeleteClick,
}: {
  onEditClick: () => void;
  onDeleteClick: () => void;
}) => {
  return (
    <>
      <Button onClick={onEditClick} variant="ghost-secondary">
        Edit
      </Button>
      <Button onClick={onDeleteClick} variant="ghost-destructive">
        Delete
      </Button>
    </>
  );
};

Card.Actions = CardActions;
