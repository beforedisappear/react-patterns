interface ControlButtonsProps {
  handleEdit: () => void;
  handleDelete: () => void;
  small?: boolean;
}

export function ControlButtons({
  handleEdit,
  handleDelete,
  small,
}: ControlButtonsProps) {
  return (
    <>
      <button
        onClick={handleEdit}
        className={`text-gray-600 hover:text-gray-800 ${small ? "text-sm" : ""}`}
      >
        Edit
      </button>
      <button
        onClick={handleDelete}
        className={`text-red-600 hover:text-red-800 ${small ? "text-sm" : ""}`}
      >
        Delete
      </button>
    </>
  );
}
