export const CardActions = ({
  onDeleteCard,
  onEdit,
}: {
  onEdit: () => void;
  onDeleteCard: () => void;
}) => {
  return (
    <>
      <button
        onClick={onEdit}
        className="text-gray-600 hover:text-gray-800 text-sm"
      >
        Edit
      </button>
      <button
        onClick={onDeleteCard}
        className="text-red-600 hover:text-red-800 text-sm"
      >
        Delete
      </button>
    </>
  );
};
