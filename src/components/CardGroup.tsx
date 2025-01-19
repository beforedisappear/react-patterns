import { DragEventHandler, FC, ReactNode } from "react";
import { Card } from "../hooks/use-cards";

interface CardGroupProps {
  children: ReactNode;
  cardsLength: number;
  draggedCard: Card | null;
  onCardDragOver: DragEventHandler<HTMLDivElement>;
  onDrop: DragEventHandler<HTMLDivElement>;
  addCard: VoidFunction;
}

export const CardGroup: FC<CardGroupProps> = ({
  children,
  cardsLength,
  draggedCard,
  onCardDragOver,
  onDrop,
  addCard,
}) => {
  return (
    <div
      className={`space-y-2 min-h-[50px] ${
        draggedCard && cardsLength === 0
          ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
          : ""
      }`}
      onDragOver={onCardDragOver}
      onDrop={onDrop}
    >
      {children}

      <button
        onClick={addCard}
        className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
      >
        + Add Card
      </button>
    </div>
  );
};
