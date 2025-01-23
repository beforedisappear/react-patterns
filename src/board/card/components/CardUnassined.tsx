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
  onCardDragStart: (e: React.DragEvent, card: Card) => void;
  deleteCard: (id: string) => Promise<void>;
  cursor: React.ReactNode;
  updateEditingCard: (value: Card | null) => void;
  toggleCardModal: (value: boolean) => void;
};

export const CardUnassined = ({
  sortByOrder,
  filteredCards,
  columns,
  onCardDragStart,
  deleteCard,
  cursor,
  updateEditingCard,
  toggleCardModal,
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
            key={card.id}
            card={card}
            onCardDragStart={onCardDragStart}
            updateEditingCard={updateEditingCard}
            toggleCardModal={toggleCardModal}
            deleteCard={deleteCard}
            cursor={cursor}
          />
        ))}
      </div>
    </div>
  );
};
