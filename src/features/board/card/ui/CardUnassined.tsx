import { CardType, ColumnType } from "@/kernel/types";
import { CardUnassinedItem } from "./CardUnassinedItem";

type DragAndDropProps = {
  onDragStart: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onDragEnd: (e: React.DragEvent) => void;
  state?: "dragging" | "dragover";
};

type Props = {
  sortByOrder: <
    T extends {
      order: number;
    },
  >(
    items: T[],
  ) => T[];
  getCardDnD: (targetColumnId: string, card: CardType) => DragAndDropProps;
  filteredCards: CardType[];
  columns: ColumnType[];
  deleteCard: (id: string) => Promise<void>;
  cursor: React.ReactNode;
  updateEditingCard: (value: CardType | null) => void;
  toggleCardModal: (value: boolean) => void;
};

export const CardUnassined = ({
  sortByOrder,
  filteredCards,
  columns,
  getCardDnD,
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
            dnd={getCardDnD(card.columnId || "", card)}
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
