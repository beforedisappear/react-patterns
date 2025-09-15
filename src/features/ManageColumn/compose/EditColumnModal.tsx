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

  const { formData, handleColumnTitleChange, clearFormValues } =
    useColumnEditForm({ editingColumn });

  if (!editingColumn) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    updateColumn({ ...editingColumn, ...formData });
    onCloseEditColumnModal();
    clearFormValues();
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
        value={formData.title}
        onChange={handleColumnTitleChange}
      />
    </Modal>
  );
};
