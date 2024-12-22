import { Card, DragHandle } from "../App";
import { DragEvent } from "react";

export function CCard({
  card,
  actions,
  className,
  handleCardDragStart,
  handleCardDragOver,
  handleCardDrop,
  handleDragEnd,
}: {
  card: Card;
  actions: React.ReactNode;
  className?: string;
  handleCardDragStart?: (e: DragEvent<HTMLDivElement>) => void;
  handleCardDragOver?: (e: DragEvent<HTMLDivElement>) => void;
  handleCardDrop?: (e: DragEvent<HTMLDivElement>) => void;
  handleDragEnd?: () => void;
}) {
  return (
    <div
      key={card.id}
      draggable
      onDragStart={handleCardDragStart}
      onDragOver={handleCardDragOver}
      onDrop={handleCardDrop}
      onDragEnd={handleDragEnd}
      className={className}
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-2">
          <div className="cursor-grab active:cursor-grabbing mt-1">
            <DragHandle />
          </div>
          <div>
            <h3 className="font-medium">{card.title}</h3>
            <p className="text-sm text-gray-600">
              {card.description}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          {actions}
        </div>
      </div>
    </div>
  );
}