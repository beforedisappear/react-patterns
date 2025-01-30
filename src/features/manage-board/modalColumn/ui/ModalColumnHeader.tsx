import { useModalColumn } from "../model/useModalColumn";

export const ModalColumnHeader = () => {
  const { toggleColumnModal, updateEditingColumn, editingColumn } =
    useModalColumn();
  return (
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-xl font-semibold">
        {editingColumn ? "Edit Column" : "Add Column"}
      </h2>
      <button
        onClick={() => {
          toggleColumnModal(false);
          updateEditingColumn(null);
        }}
        className="text-gray-500 hover:text-gray-700"
      >
        ✕
      </button>
    </div>
  );
};
