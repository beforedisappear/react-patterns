import { useColumnEditForm } from "../hooks/useColumnEditForm";
import { useEvent } from "@/interfaces/eventEmitter";
import { useColumnModal } from "../hooks/useColumnModal";

import { Modal } from "../../../ui/Modal";
import { SimpleForm } from "../../../ui/SimpleForm";

interface EditColumnModalProps {
  updateColumn: (id: string, title: string, order: number) => void;
}

export const EditColumnModal = ({ updateColumn }: EditColumnModalProps) => {
  const {
    isColumnModalOpen,
    editingColumn,
    onCloseEditColumnModal,
    onOpenEditColumnModal,
  } = useColumnModal();

  useEvent("openEditColumnModal", onOpenEditColumnModal);

  const { columnTitle, handleColumnTitleChange, resetForm } = useColumnEditForm(
    { editingColumn },
  );

  if (!editingColumn) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    updateColumn(editingColumn.id, columnTitle, editingColumn.order);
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
