export function ColumnActionsHeader({
  onEdit,
  onDelete,
}: {
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="flex gap-2">
      <button onClick={onEdit} className="text-gray-600 hover:text-gray-800">
        Edit
      </button>
      <button onClick={onDelete} className="text-red-600 hover:text-red-800">
        Delete
      </button>
    </div>
  );
}
