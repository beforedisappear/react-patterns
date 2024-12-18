import { FC, Fragment, ReactNode } from "react";
import { sortByOrder } from "../../../shared/lib/sort-by-order.ts";
import { Card, Column } from "../domain.ts";

type UnassignedCardsColumnProps = {
  cards: Card[];
  columns: Column[];
  renderCard: (card: Card) => ReactNode;
};

export const UnassignedCardsColumn: FC<UnassignedCardsColumnProps> = ({
  cards,
  columns,
  renderCard,
}) => (
  <div className="bg-white rounded-lg shadow-md p-4 min-w-[300px]">
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-lg font-semibold">Unassigned Cards</h2>
    </div>
    <div className="space-y-2">
      {sortByOrder(
        cards.filter(
          (card) =>
            card.columnId === null ||
            columns.every((col) => col.id !== card.columnId),
        ),
      ).map((card) => (
        <Fragment key={card.id}>{renderCard(card)}</Fragment>
      ))}
    </div>
  </div>
);
