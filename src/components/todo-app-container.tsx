import { Column } from '../App';

export function TodoAppContainer({
  actions,
  columns,
  unassignedCards,
  columnModal,
  cardModal,
  search,
  renderColumn,
}: {
  actions: React.ReactNode;
  columns: Column[];
  renderColumn: (column: Column) => React.ReactNode;
  unassignedCards: React.ReactNode;
  columnModal: React.ReactNode;
  cardModal: React.ReactNode;
  search: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-4 items-center">{actions}</div>
          <div className="w-64">{search}</div>
        </div>

        <div className="flex gap-4 overflow-x-auto">
          {columns.map((column) => renderColumn(column))}

          {/* Unassigned Cards */}
          {unassignedCards}
        </div>

        {/* Modals */}
        {columnModal}

        {cardModal}
      </div>
    </div>
  );
}
