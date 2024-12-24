import { Column } from "../../domain";

export const AdditionalsColumnActions = ({
  column,
  setActiveColumnId,
  setIsCardModalOpen,
}: {
  column: Column;
  setActiveColumnId: (columnId: string) => void;
  setIsCardModalOpen: (isOpen: boolean) => void;
}) => {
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
};
