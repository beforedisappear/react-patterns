import { Modal } from "@/shared/ui/Modal";
import { CardForm } from "../ui/CardForm";

import { useAddCardForm } from "../view-model/useAddCardForm";
import { useCards } from "@/services/board";
import { useCardModal } from "../model/useCardModal";
import { useUserList } from "@/services/user";

import { globalEventEmmiter } from "@/kernel/events";

export const AddCardModal = () => {
  const { createCard } = useCards({ shouldFetch: false });

  const { users } = useUserList({ shouldFetch: false });

  const {
    isCardModalOpen,
    activeColumnId,
    onCloseAddCardModal,
    onOpenAddCardModal,
  } = useCardModal();

  globalEventEmmiter.useEvent("openAddCardModal", onOpenAddCardModal);

  const {
    cardTitle,
    handleCardTitleChange,
    cardDescription,
    handleCardDescriptionChange,
    handleCardAssigneeIdChange,
    cardAssigneeId,
    resetForm,
  } = useAddCardForm();

  if (!activeColumnId) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    createCard(activeColumnId, cardTitle, cardDescription, cardAssigneeId);

    onCloseAddCardModal();
    resetForm();
  };

  return (
    <Modal
      isOpen={isCardModalOpen}
      title="Add Card"
      onClose={onCloseAddCardModal}
    >
      <CardForm
        formType="add"
        title={cardTitle}
        description={cardDescription}
        assigneeId={cardAssigneeId}
        users={users}
        handleCardTitleChange={handleCardTitleChange}
        handleCardDescriptionChange={handleCardDescriptionChange}
        handleCardAssigneeIdChange={handleCardAssigneeIdChange}
        onSubmit={handleSubmit}
        onCancel={onCloseAddCardModal}
      />
    </Modal>
  );
};
