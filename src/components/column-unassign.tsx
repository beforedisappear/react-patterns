import { ReactNode } from 'react';
import { sortByOrder } from '../helpers/sortByOrder';

export const ColumnUnassign = ({
  cards,
  columns,
  renderCards,
}: {
  cards: Card[];
  columns: Column[];
  renderCards: (card: Card) => ReactNode;
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 min-w-[300px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Unassigned Cards</h2>
      </div>
      <div className="space-y-2">
        {sortByOrder(
          cards.filter(
            card => card.columnId === null || columns.every(col => col.id !== card.columnId),
          ),
        ).map(card => renderCards(card))}
      </div>
    </div>
  );
};
