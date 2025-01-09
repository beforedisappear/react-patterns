import { Column } from "../../hooks/use-columns";
import { sortByOrder } from "../../shared/utils/sort-by-order";

export function Columns({
  columns,
  renderColumns,
  unassignedColumn,
}: {
  columns: Column[];
  renderColumns: (column: Column) => React.ReactNode;
  unassignedColumn: React.ReactNode;
}) {
  const sortedColumns = sortByOrder(columns);

  return (
    <div className="flex gap-4 overflow-x-auto">
      {sortedColumns.map((column) => renderColumns(column))}

      {unassignedColumn}
    </div>
  );
}
