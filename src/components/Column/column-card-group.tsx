import { ReactNode } from "react";
import type { Card, Column } from "../../types";

interface Props {
  column: Column;
  cards: Card[];
  cardsLength: number;
  draggedCard: Card | null;
  renderCards: (card: Card) => ReactNode;
  handleCardDragOver: (e: React.DragEvent, cardId?: string) => void;
  handleCardDragStart: (e: React.DragEvent, card: Card) => void;
  handleCardDrop: (
    e: React.DragEvent,
    columnId: string,
    cardId?: string,
  ) => void;
  onOpenModal: () => void;
}

export function ColumnCardGroup(props: Props) {
  const { renderCards, column, cards,  cardsLength, draggedCard, handleCardDragOver, handleCardDrop, onOpenModal } = props;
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
      {cards.map((card) => renderCards(card))}
      <button
        onClick={onOpenModal}
        className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
      >
        + Add Card
      </button>
    </div>
  );
}
