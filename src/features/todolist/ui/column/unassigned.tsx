import { sortByOrder } from "../../../../shared/lib/data.ts";
import { Card } from "../../../../shared/api/todo-api.ts";
import { Column } from "../../model/use-column.ts";

type Props = {
  filteredCards: Card[];
  columns: Column[];
  handleCardDragStart: (e: React.DragEvent<HTMLDivElement>, card: Card) => void;
  cardContent: (card: Card) => React.ReactNode;
};
export const Unassigned = ({
  filteredCards,
  columns,
  handleCardDragStart,
  cardContent,
}: Props) => {
  return (
    <>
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
            <div
              key={card.id}
              draggable
              onDragStart={(e) => handleCardDragStart(e, card)}
              className="bg-gray-50 p-3 rounded border border-gray-200"
            >
              {cardContent(card)}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
