import { Card } from "./Card";

interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

type Props = {
  columnId: string;
  draggedCard: Card | null;
  getColumnCards: (columnId: string) => Card[];
  onCardDragOver: (e: React.DragEvent, cardId?: string) => void;
  onCardDrop: (
    e: React.DragEvent,
    targetColumnId: string,
    targetCardId?: string,
  ) => Promise<void>;
  renderCard: (card: Card) => React.ReactNode;
  updateActiveColumnId: (value: string | null) => void;
  toggleCardModal: (value: boolean) => void;
};

export const CardList = ({
  columnId,
  draggedCard,
  getColumnCards,
  onCardDragOver,
  onCardDrop,
  renderCard,
  updateActiveColumnId,
  toggleCardModal,
}: Props) => {
  return (
    <div
      className={`space-y-2 min-h-[50px] ${
        draggedCard && getColumnCards(columnId).length === 0
          ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
          : ""
      }`}
      onDragOver={(e) => onCardDragOver(e, columnId)}
      onDrop={(e) => onCardDrop(e, columnId)}
    >
      {getColumnCards(columnId).map((card) => renderCard(card))}
      <button
        onClick={() => {
          updateActiveColumnId(columnId);
          toggleCardModal(true);
        }}
        className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
      >
        + Add Card
      </button>
    </div>
  );
};
