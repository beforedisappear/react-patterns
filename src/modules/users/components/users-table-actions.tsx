export function UsersTableActions({
  onDelete,
  onEdit,
}: {
  onDelete: () => void;
  onEdit: () => void;
}) {
  return (
    <>
      <button className="text-blue-500 mr-2" onClick={onEdit}>
        Edit
      </button>
      <button className="text-red-500" onClick={onDelete}>
        Delete
      </button>
    </>
  );
}
