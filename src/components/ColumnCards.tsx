import { Card, Column } from "../interfaces";

interface ColumnCardsProps {
  cards: Card[];
  onCardDragOver?(e: React.DragEvent, columnId: string): void;
  onCardDrop?(e: React.DragEvent, columnId: string): void;
  draggedCard?: Card | null;
  renderCard(card: Card): React.ReactNode;
  onAddCardButtonClick?(columnId: string): void;
  columnId: Column["id"];
  editable?: boolean;
}

export const ColumnCards = ({
  cards,
  onCardDragOver,
  onCardDrop,
  draggedCard,
  renderCard,
  onAddCardButtonClick,
  columnId,
  editable,
}: ColumnCardsProps) => {
  return (
    <div
      className={`space-y-2 min-h-[50px] ${
        draggedCard && cards.length === 0
          ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
          : ""
      }`}
      onDragOver={(e) => onCardDragOver?.(e, columnId)}
      onDrop={(e) => onCardDrop?.(e, columnId)}
    >
      {cards.map((card) => renderCard(card))}
      {editable && (
        <button
          onClick={() => onAddCardButtonClick?.(columnId)}
          className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
        >
          + Add Card
        </button>
      )}
    </div>
  );
};
