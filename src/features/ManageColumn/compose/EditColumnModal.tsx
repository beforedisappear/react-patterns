import { Modal } from "@/shared/ui/Modal";
import { SimpleForm } from "@/shared/ui/SimpleForm";

import { useColumnEditForm } from "../view-model/useColumnEditForm";
import { useColumnModal } from "../model/useColumnModal";

import { globalEventEmmiter } from "@/kernel/events";
import { useColumns } from "@/services/board";

export const EditColumnModal = () => {
  const { updateColumn } = useColumns({ shouldFetch: false });

  const {
    isColumnModalOpen,
    editingColumn,
    onCloseEditColumnModal,
    onOpenEditColumnModal,
  } = useColumnModal();

  globalEventEmmiter.useEvent("openEditColumnModal", onOpenEditColumnModal);

  const { columnTitle, handleColumnTitleChange, resetForm } = useColumnEditForm(
    { editingColumn },
  );

  if (!editingColumn) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    updateColumn({ ...editingColumn, title: columnTitle });
    onCloseEditColumnModal();
    resetForm();
  };

  return (
    <Modal
      isOpen={isColumnModalOpen}
      title="Edit Column"
      onClose={onCloseEditColumnModal}
    >
      <SimpleForm
        onSubmit={handleSubmit}
        onCancel={onCloseEditColumnModal}
        title="Edit Column"
        value={columnTitle}
        onChange={handleColumnTitleChange}
      />
    </Modal>
  );
};
