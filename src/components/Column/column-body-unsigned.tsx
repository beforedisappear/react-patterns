import { ReactNode } from "react";
import type { Card } from "../../types";

interface Props {
  cards: Card[];
  renderCards: (card: Card) => ReactNode;
}

export function ColumnBodyUnsigned(props: Props) {
  const { cards, renderCards } = props;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 min-w-[300px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Unassigned Cards</h2>
      </div>
      <div className="space-y-2">{cards.map((card) => renderCards(card))}</div>
    </div>
  );
}
