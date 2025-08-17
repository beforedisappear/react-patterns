interface Props {
  onEdit: () => void;
  onDelete: () => void;
}

export function UserListTableRowActions({ onEdit, onDelete }: Props) {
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
