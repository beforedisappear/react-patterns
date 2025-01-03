import { Card } from "./Card";

interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

type Props = {
  draggedCard: Card | null;
  getColumnCards: (columnId: string) => Card[];
  columnId: string;
  handleCardDragOver: (e: React.DragEvent, cardId?: string) => void;
  handleCardDrop: (
    e: React.DragEvent,
    targetColumnId: string,
    targetCardId?: string,
  ) => Promise<void>;
  setActiveColumnId: React.Dispatch<React.SetStateAction<string | null>>;
  setIsCardModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  //
  handleCardDragStart: (e: React.DragEvent, card: Card) => void;
  handleDragEnd: () => void;
  dragOverCardId: string | null;
  setEditingCard: React.Dispatch<React.SetStateAction<Card | null>>;
  deleteCard: (id: string) => Promise<void>;
};
export const CardList = ({
  draggedCard,
  getColumnCards,
  columnId,
  handleCardDragOver,
  handleCardDrop,
  setActiveColumnId,
  setIsCardModalOpen,
  handleCardDragStart,
  handleDragEnd,
  dragOverCardId,
  setEditingCard,
  deleteCard,
}: Props) => {
  return (
    <div
      className={`space-y-2 min-h-[50px] ${
        draggedCard && getColumnCards(columnId).length === 0
          ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
          : ""
      }`}
      onDragOver={(e) => handleCardDragOver(e, columnId)}
      onDrop={(e) => handleCardDrop(e, columnId)}
    >
      {getColumnCards(columnId).map((card) => (
        <Card
          key={card.id}
          card={card}
          columnId={columnId}
          handleCardDragStart={handleCardDragStart}
          handleCardDragOver={handleCardDragOver}
          handleCardDrop={handleCardDrop}
          handleDragEnd={handleDragEnd}
          draggedCard={draggedCard}
          dragOverCardId={dragOverCardId}
          setEditingCard={setEditingCard}
          setIsCardModalOpen={setIsCardModalOpen}
          deleteCard={deleteCard}
        />
      ))}
      <button
        onClick={() => {
          setActiveColumnId(columnId);
          setIsCardModalOpen(true);
        }}
        className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
      >
        + Add Card
      </button>
    </div>
  );
};
