import { Modal } from "@/shared/ui/Modal";
import { SimpleForm } from "@/shared/ui/SimpleForm";

import { useColumnEditForm } from "../hooks/useColumnEditForm";
import { useColumnModal } from "../hooks/useColumnModal";

import { globalEventEmmiter } from "@/interfaces/event";
import { useCards, useColumns } from "@/services/board";

export const EditColumnModal = () => {
  const { cards, setCards } = useCards({ shouldFetch: false });
  const { updateColumn } = useColumns({
    cards,
    setCards,
    shouldFetch: false,
  });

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
