import { ReactNode } from "react";
import { Card, DragHandle } from "../../App";
import { DragEvents } from "../../types/drag-events";

interface TodoColumnCardProps extends Partial<DragEvents> {
  card: Card;
  draggedCardId?: Card["id"];
  dragOverCardId: Card["id"];
  actions: ReactNode;
}

export const TodoColumnCard = ({
  card,
  draggedCardId,
  dragOverCardId,
  actions,
  ...props
}: TodoColumnCardProps) => {
  const { id, title, description } = card;

  return (
    <div
      {...props}
      draggable
      className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
        draggedCardId === id ? "opacity-50" : ""
      } ${dragOverCardId === id ? "border-t-4 border-t-blue-500" : ""}`}
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <div className="cursor-grab active:cursor-grabbing mt-1">
            <DragHandle />
          </div>
          <div>
            <h3 className="font-medium">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
          </div>
        </div>
        {actions}
      </div>
    </div>
  );
};
