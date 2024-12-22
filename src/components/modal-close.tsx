export function ModalClose({
  title,
  closeHandler,
}: {
  title: string;
  closeHandler: () => void;
}) {
  return (
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-xl font-semibold">
        {title}
      </h2>
      <button
        onClick={closeHandler}
        className="text-gray-500 hover:text-gray-700"
      >
        ✕
      </button>
    </div>
  );
}