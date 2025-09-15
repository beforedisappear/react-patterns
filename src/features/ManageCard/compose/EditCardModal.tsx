import { Modal } from "@/shared/ui/Modal";
import { CardForm } from "../ui/CardForm";
import { useUserList } from "@/services/user";

import { useEditCardForm } from "../view-model/useEditCardForm";
import { useCardModal } from "../model/useCardModal";
import { useCards, useColumns } from "@/services/board";

import { globalEventEmmiter } from "@/kernel/events";

export const EditCardModal = () => {
  const { updateCard } = useCards({ shouldFetch: false });
  const { columns } = useColumns({ shouldFetch: false });
  const { users } = useUserList({ shouldFetch: false });

  const {
    isCardModalOpen,
    editingCard,
    onCloseEditCardModal,
    onOpenEditCardModal,
  } = useCardModal();

  globalEventEmmiter.useEvent("openEditCardModal", onOpenEditCardModal);

  const {
    formData,
    handleCardTitleChange,
    handleCardDescriptionChange,
    handleCardColumnIdChange,
    handleCardAssigneeIdChange,
    clearFormValues,
  } = useEditCardForm({ editingCard });

  if (!editingCard) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    updateCard({ ...editingCard, ...formData });

    onCloseEditCardModal();
    clearFormValues();
  };

  return (
    <Modal
      isOpen={isCardModalOpen}
      title="Edit Card"
      onClose={onCloseEditCardModal}
    >
      <CardForm
        formType="edit"
        title={formData.title}
        description={formData.description}
        columnId={formData.columnId}
        assigneeId={formData.assigneeId}
        users={users}
        columns={columns}
        handleCardTitleChange={handleCardTitleChange}
        handleCardDescriptionChange={handleCardDescriptionChange}
        handleCardColumnIdChange={handleCardColumnIdChange}
        handleCardAssigneeIdChange={handleCardAssigneeIdChange}
        onSubmit={handleSubmit}
        onCancel={onCloseEditCardModal}
      />
    </Modal>
  );
};
