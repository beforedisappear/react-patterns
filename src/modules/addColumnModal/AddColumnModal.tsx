import { useState } from "react";
import { useOrder, useSetModalState } from "./addColumnModalStore";
import type { Column } from "../../interfaces";
import { ActionModalProvider } from "../actionModal";
import { BaseFormModal } from "../baseFormModal";

interface AddColumnModalProps {
  onAddColumn: (column: Omit<Column, "id">) => void;
}

export const AddColumnModal = ({ onAddColumn }: AddColumnModalProps) => {
  const setModalState = useSetModalState();
  const order = useOrder();

  const createColumn = async (title: string) => {
    const newColumn = {
      title,
      order,
    };

    onAddColumn(newColumn);
  };

  const [columnTitle, setColumnTitle] = useState<Column["title"]>("");

  const handleClose = () => {
    setColumnTitle("");
  };

  const handleChangeModalState = (modalState: {
    isOpen: boolean;
    openModal: () => void;
    closeModal: () => void;
  }) => {
    setModalState(modalState);
  };

  const handleSubmit = () => {
    createColumn(columnTitle);
  };

  const inputs = (
    <div>
      <label className="block text-sm font-medium text-gray-700">Title</label>
      <input
        type="text"
        value={columnTitle}
        onChange={(e) => setColumnTitle(e.target.value)}
        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
        required
        autoFocus
      />
    </div>
  );

  return (
    <ActionModalProvider>
      <BaseFormModal
        title="Add Column"
        onSubmit={handleSubmit}
        onClose={handleClose}
        onChangeModalState={handleChangeModalState}
      >
        {inputs}
      </BaseFormModal>
    </ActionModalProvider>
  );
};
