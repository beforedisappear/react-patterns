import { DragEventHandler, FC } from "react";

import { DragHandle } from "./drag-handle.tsx";

type UnassignedCardProps = {
  onDragStart: DragEventHandler<HTMLDivElement>;
  onEdit: () => void;
  onDelete: () => void;
  card: {
    title: string;
    description: string;
  };
};

export const UnassignedCard: FC<UnassignedCardProps> = ({
  onDragStart,
  card,
  onEdit,
  onDelete,
}) => (
  <div
    draggable
    onDragStart={onDragStart}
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
      <div className="flex gap-2">
        <button
          onClick={onEdit}
          className="text-gray-600 hover:text-gray-800 text-sm"
        >
          Edit
        </button>
        <button
          onClick={onDelete}
          className="text-red-600 hover:text-red-800 text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
);
