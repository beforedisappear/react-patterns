import { Modal } from "@/shared/ui/Modal";
import { SimpleForm } from "@/shared/ui/SimpleForm";

import { useColumnAddForm } from "../model/useColumnAddForm";
import { useColumnModal } from "../model/useColumnModal";

import { globalEventEmmiter } from "@/kernel/events";
import { useCards, useColumns } from "@/services/board";

export const AddColumnModal = () => {
  const { cards, setCards } = useCards({ shouldFetch: false });
  const { createColumn } = useColumns({
    cards,
    setCards,
    shouldFetch: false,
  });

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
