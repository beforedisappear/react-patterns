import { Column } from "../App.tsx";

export function AddCard({
  setActiveColumnId,
  setIsCardModalOpen,
  column,
}: {
  setActiveColumnId: (id: string) => void;
  setIsCardModalOpen: (isOpen: boolean) => void;
  column: Column;
}) {
  return (
    <button
      onClick={() => {
        setActiveColumnId(column.id);
        setIsCardModalOpen(true);
      }}
      className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
    >
      + Add Card
    </button>
  );
}
