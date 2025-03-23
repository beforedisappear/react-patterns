export const BlockActions = ({
  onEdit,
  onDelete,
}: {
  onEdit: VoidFunction;
  onDelete: VoidFunction;
}) => {
  return (
    <>
      <button onClick={onEdit} className="text-gray-600 hover:text-gray-800 text-sm">
        Edit
      </button>
      <button
        onClick={onDelete}
        className="text-red-600 hover:text-red-800 text-sm"
      >
        Delete
      </button>
    </>
  );
};
