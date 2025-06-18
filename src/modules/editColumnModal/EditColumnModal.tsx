import { useSetColumn, useSetModalState } from "./editColumnModalStore";
import type { Column } from "../../interfaces";
import { ActionModalProvider } from "../actionModal";
import { BaseFormModal } from "../baseFormModal";
import { useColumn } from "./editColumnModalStore";

interface EditColumnModalProps {
  onUpdateColumn: (column: Column) => void;
}

export const EditColumnModal = ({ onUpdateColumn }: EditColumnModalProps) => {
  const setModalState = useSetModalState();
  const column = useColumn();
  const setColumn = useSetColumn();

  const updateColumn = async (id: string, title: string, order: number) => {
    onUpdateColumn({ id, title, order });
  };

  const handleClose = () => {
    setColumn(null);
  };

  const handleChangeModalState = (modalState: {
    isOpen: boolean;
    openModal: () => void;
    closeModal: () => void;
  }) => {
    setModalState(modalState);
  };

  const handleSubmit = () => {
    if (column) {
      updateColumn(column.id, column.title, column.order);
    }
  };

  const inputs = (
    <div>
      <label className="block text-sm font-medium text-gray-700">Title</label>
      <input
        type="text"
        value={column?.title}
        onChange={(e) => {
          if (column) {
            setColumn({ ...column, title: e.target.value });
          }
        }}
        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
        required
        autoFocus
      />
    </div>
  );

  return (
    <ActionModalProvider>
      <BaseFormModal
        title="Edit Column"
        onSubmit={handleSubmit}
        onClose={handleClose}
        onChangeModalState={handleChangeModalState}
      >
        {inputs}
      </BaseFormModal>
    </ActionModalProvider>
  );
};
