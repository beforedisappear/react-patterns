export default function ColumnsWrapper(
  {
    columns,
    unassignedColumns,
  }:
  {
    columns: React.ReactNode;
    unassignedColumns: React.ReactNode;
  }) {
  return (
    <div className="flex gap-4 overflow-x-auto">
      {columns}
      {unassignedColumns}
    </div>
  )
}
