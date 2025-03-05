export const AddCardModal = ({
  editingCard,
  setIsCardModalOpen,
  setEditingCard,
  setActiveColumnId,
  renderFormEditCard,
}) => {
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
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
        {renderFormEditCard()}
      </div>
    </div>
  );
};
