import type { FC, ReactNode, DragEvent } from "react";
import type { Card } from "@/interfaces/card-modal-events";

export const CardTile: FC<CardTileProps> = ({
  card,
  actions,
  draggedCardId,
  dragOverCardId,
  drugHandle,
  dragActions,
  dropActions,
}) => {
  return (
    <div
      className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
        draggedCardId === card.id ? "opacity-50" : ""
      } ${dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`}
      draggable
      {...dropActions}
      {...dragActions}
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <div className="cursor-grab active:cursor-grabbing mt-1">
            {drugHandle}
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

type CardTileProps = {
  card: Card;
  actions: ReactNode;
  draggedCardId?: string;
  dragOverCardId?: null | string;
  drugHandle: ReactNode;
  dragActions?: {
    onDragStart?: (e: DragEvent<HTMLDivElement>) => void;
    onDragOver?: (e: DragEvent<HTMLDivElement>) => void;
    onDragEnd?: (e: DragEvent<HTMLDivElement>) => void;
  };
  dropActions?: {
    onDrop?: (e: DragEvent<HTMLDivElement>) => void;
  };
};
