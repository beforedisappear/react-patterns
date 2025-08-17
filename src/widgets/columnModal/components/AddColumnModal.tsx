import { Modal } from "@/shared/ui/Modal";
import { SimpleForm } from "@/shared/ui/SimpleForm";

import { useColumnAddForm } from "../hooks/useColumnAddForm";
import { useColumnModal } from "../hooks/useColumnModal";

import { globalEventEmmiter } from "@/interfaces/event";

interface AddColumnModalProps {
  createColumn: (title: string) => void;
}

export const AddColumnModal = ({ createColumn }: AddColumnModalProps) => {
  const { isColumnModalOpen, onCloseAddColumnModal, onOpenAddColumnModal } =
    useColumnModal();

  globalEventEmmiter.useEvent("openAddColumnModal", onOpenAddColumnModal);

  const { columnTitle, handleColumnTitleChange, resetForm } =
    useColumnAddForm();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    createColumn(columnTitle);
    onCloseAddColumnModal();
    resetForm();
  };

  return (
    <Modal
      isOpen={isColumnModalOpen}
      title="Add Column"
      onClose={onCloseAddColumnModal}
    >
      <SimpleForm
        onSubmit={handleSubmit}
        onCancel={onCloseAddColumnModal}
        title="Add Column"
        value={columnTitle}
        onChange={handleColumnTitleChange}
      />
    </Modal>
  );
};
