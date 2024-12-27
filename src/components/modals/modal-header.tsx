export function ModalHeader({
  title,
  handleClose,
}: {
  title: string;
  handleClose: () => void;
}) {
  return (
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-xl font-semibold">{title}</h2>
      <button
        onClick={handleClose}
        className="text-gray-500 hover:text-gray-700"
      >
        ✕
      </button>
    </div>
  );
}
