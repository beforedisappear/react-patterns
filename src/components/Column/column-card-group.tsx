import { ReactNode } from "react";
import type { Card, Column } from "../../App";

interface Props {
  cards: ReactNode;
  column: Column;
  cardsLength: number;
  draggedCard: Card | null;
  handleCardDragOver: (e: React.DragEvent, cardId?: string) => void;
  handleCardDragStart: (e: React.DragEvent, card: Card) => void;
  handleCardDrop: (
    e: React.DragEvent,
    columnId: string,
    cardId?: string,
  ) => void;
  setIsCardModalOpen: (show: boolean) => void;
  setActiveColumnId: (columnId: string) => void;
}

export function ColumnCardGroup(props: Props) {
  const { cards, column, cardsLength, draggedCard, handleCardDragOver, handleCardDrop, setIsCardModalOpen, setActiveColumnId } = props;
  return (
    <div
      className={`space-y-2 min-h-[50px] ${
        draggedCard && cardsLength === 0
          ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
          : ""
      }`}
      onDragOver={(e) => handleCardDragOver(e, column.id)}
      onDrop={(e) => handleCardDrop(e, column.id)}
    >
      {cards}
      <button
        onClick={() => {
          setActiveColumnId(column.id);
          setIsCardModalOpen(true);
        }}
        className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
      >
        + Add Card
      </button>
    </div>
  );
}
