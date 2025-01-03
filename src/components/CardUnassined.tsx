import { CardUnassinedItem } from "./CardUnassinedItem";

interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

interface Column {
  id: string;
  title: string;
  order: number;
}

type Props = {
  sortByOrder: <
    T extends {
      order: number;
    },
  >(
    items: T[],
  ) => T[];
  filteredCards: Card[];
  columns: Column[];
  handleCardDragStart: (e: React.DragEvent, card: Card) => void;
  setEditingCard: React.Dispatch<React.SetStateAction<Card | null>>;
  setIsCardModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  deleteCard: (id: string) => Promise<void>;
  cursor: React.ReactNode;
};

export const CardUnassined = ({
  sortByOrder,
  filteredCards,
  columns,
  handleCardDragStart,
  setEditingCard,
  setIsCardModalOpen,
  deleteCard,
  cursor,
}: Props) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 min-w-[300px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Unassigned Cards</h2>
      </div>
      <div className="space-y-2">
        {sortByOrder(
          filteredCards.filter(
            (card) =>
              card.columnId === null ||
              columns.every((col) => col.id !== card.columnId),
          ),
        ).map((card) => (
          <CardUnassinedItem
            card={card}
            handleCardDragStart={handleCardDragStart}
            setEditingCard={setEditingCard}
            setIsCardModalOpen={setIsCardModalOpen}
            deleteCard={deleteCard}
            cursor={cursor}
          />
        ))}
      </div>
    </div>
  );
};
