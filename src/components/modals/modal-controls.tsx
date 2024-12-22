export function ModalControls({
  isEditing,
  handleClose,
}: {
  isEditing: boolean;
  handleClose: () => void;
}) {
  return (
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-xl font-semibold">
        {isEditing ? "Edit Card" : "Add Card"}
      </h2>
      <button
        onClick={handleClose}
        className="text-gray-500 hover:text-gray-700"
      >
        ✕
      </button>
    </div>
  );
}
