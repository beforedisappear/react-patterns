export const ColumnActions = ({
  onEditColumn,
  onDeleteColumn,
}: {
  onDeleteColumn: () => void;
  onEditColumn: () => void;
}) => {
  return (
    <div className="flex gap-2">
      <button
        onClick={onEditColumn}
        className="text-gray-600 hover:text-gray-800"
      >
        Edit
      </button>
      <button
        onClick={onDeleteColumn}
        className="text-red-600 hover:text-red-800"
      >
        Delete
      </button>
    </div>
  );
};
