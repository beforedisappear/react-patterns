import { Card } from "../App";

export function TodoModalFormActions({
  setIsCardModalOpen,
  setEditingCard,
  setActiveColumnId,
  editingCard,
}: {
  setIsCardModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setEditingCard: React.Dispatch<React.SetStateAction<Card | null>>;
  setActiveColumnId: React.Dispatch<React.SetStateAction<string | null>>;
  editingCard: Card | null;
}) {
  return (
    <>
      <button
        type="button"
        onClick={() => {
          setIsCardModalOpen(false);
          setEditingCard(null);
          setActiveColumnId(null);
        }}
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
      >
        Cancel
      </button>
      <button
        type="submit"
        className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
      >
        {editingCard ? "Update" : "Create"}
      </button>
    </>
  );
}
