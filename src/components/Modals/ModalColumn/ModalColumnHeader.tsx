import { useModalColumn } from "./useModalColumn";

export const ModalColumnHeader = () => {
  const {setIsColumnModalOpen, setEditingColumn, editingColumn } = useModalColumn()
  return (
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-xl font-semibold">
        {editingColumn ? "Edit Column" : "Add Column"}
      </h2>
      <button
        onClick={() => {
          console.log("setIsColumnModalOpen");
          
          setIsColumnModalOpen(false);
          setEditingColumn(null);
        }}
        className="text-gray-500 hover:text-gray-700"
      >
        ✕
      </button>
    </div>
  );
};
