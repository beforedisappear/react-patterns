import { useModalCard } from "./useModalCard";

export const ModalCardHeader = () => {
  const {editingCard, setIsCardModalOpen, setEditingCard, setActiveColumnId} = useModalCard()
  return (
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-xl font-semibold">
        {editingCard ? "Edit Card" : "Add Card"}
      </h2>
      <button
        onClick={() => {
          setIsCardModalOpen(false);
          setEditingCard(null);
          setActiveColumnId(null);
        }}
        className="text-gray-500 hover:text-gray-700"
      >
        ✕
      </button>
    </div>
  );
};
