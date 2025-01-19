import { DragEventHandler, ReactNode } from "react";
import { Card } from "../hooks/use-cards";

interface Props {
  card: Card;
  dragHandle: ReactNode;
  actions: ReactNode;
  draggable?: boolean;
  onDragStart?: DragEventHandler<HTMLDivElement>;
  onDragOver?: DragEventHandler<HTMLDivElement>;
  onDrop?: DragEventHandler<HTMLDivElement>;
  onDragEnd?: DragEventHandler<HTMLDivElement>;
  isDraggedCard?: boolean;
  isDragOverCard?: boolean;
}

export const TaskCard = ({
  card,
  dragHandle,
  actions,
  draggable,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  isDraggedCard,
  isDragOverCard,
}: Props) => {
  return (
    <div
      key={card.id}
      draggable={draggable}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
        isDraggedCard ? "opacity-50" : ""
      } ${isDragOverCard ? "border-t-4 border-t-blue-500" : ""}`}
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <div className="cursor-grab active:cursor-grabbing mt-1">
            {dragHandle}
          </div>
        </div>
        <h3 className="font-medium">{card.title}</h3>
        <p className="text-sm text-gray-600">{card.description}</p>
      </div>
      <div className="flex gap-2">{actions}</div>
    </div>
  );
};
