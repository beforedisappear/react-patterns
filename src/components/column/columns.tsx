export function Columns({
  assignedColumns,
  unassignedColumn,
}: {
  assignedColumns: React.ReactNode;
  unassignedColumn: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 overflow-x-auto">
      {assignedColumns}
      {unassignedColumn}
    </div>
  );
}
