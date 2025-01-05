import { cn } from "../../../shared/lib/merge-classes";
import { Card } from "../model/types.ts";
import { Condition } from "../../../shared/ui/condition.tsx";
import { DragHandle } from "../../../shared/ui/drag-handle.tsx";

type CardProps = {
  card: Card;
  dragOptions?: {
    isDraggable?: boolean;
    isDragging?: boolean;
    isUnderDrag?: boolean;
    onDragStart?: (event: React.DragEvent<HTMLDivElement>) => void;
    onDragOver?: (event: React.DragEvent<HTMLDivElement>) => void;
    onDrop?: (event: React.DragEvent<HTMLDivElement>) => void;
    onDragEnd?: (event: React.DragEvent<HTMLDivElement>) => void;
    DragHandle?: React.ReactNode;
  };
  renderActions?: (card: Card) => React.ReactNode;
};

export const CardItem = ({ card, renderActions, dragOptions }: CardProps) => {
  const DragElement = dragOptions?.DragHandle ? (
    dragOptions.DragHandle
  ) : (
    <DragHandle />
  );

  return (
    <div
      draggable={!!dragOptions?.isDraggable}
      className={cn(
        "bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px]",
        dragOptions?.isDragging && "opacity-50",
        dragOptions?.isUnderDrag && "border-t-4 border-t-blue-500",
      )}
      onDragStart={dragOptions?.onDragStart}
      onDragOver={dragOptions?.onDragOver}
      onDrop={dragOptions?.onDrop}
      onDragEnd={dragOptions?.onDragEnd}
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <Condition match={!!dragOptions?.isDraggable}>
            <div className="cursor-grab active:cursor-grabbing mt-1">
              {DragElement}
            </div>
          </Condition>
          <div>
            <h3 className="font-medium">{card.title}</h3>
            <p className="text-sm text-gray-600">{card.description}</p>
          </div>
        </div>
        <div className="flex gap-1">{renderActions?.(card)}</div>
      </div>
    </div>
  );
};
