import { DragEvent, FC, ReactNode } from "react";
import { Column as TColumn, Card as TCard } from "../App";

type TPropsCards = {
  handleCardDragStart: (e: DragEvent<HTMLDivElement>, card: TCard) => void;
  handleCardDragOver: (e: DragEvent<HTMLDivElement>, id: string) => void;
  handleCardDrop: (
    e: DragEvent<HTMLDivElement>,
    id: string,
    id1?: string,
  ) => void;
  handleDragEnd: (event: DragEvent<HTMLDivElement>) => void;
  card: TCard;
  column: TColumn;
  draggedCard: TCard | null;
  dragOverCardId: string | null;
  children: ReactNode;
};

export const Cards: FC<TPropsCards> = ({
  handleCardDragStart,
  handleCardDragOver,
  handleCardDrop,
  handleDragEnd,
  card,
  column,
  draggedCard,
  dragOverCardId,
  children
}) => {
  return (
    <div
      draggable
      onDragStart={(e) => handleCardDragStart(e, card)}
      onDragOver={(e) => handleCardDragOver(e, card.id)}
      onDrop={(e) => handleCardDrop(e, column.id, card.id)}
      onDragEnd={handleDragEnd}
      className={`bg-gray-50 p-3 rounded border border-gray-200 max-w-[300px] ${
        draggedCard?.id === card.id ? "opacity-50" : ""
      } ${dragOverCardId === card.id ? "border-t-4 border-t-blue-500" : ""}`}
    >
        {children}
    </div>
  );
};
