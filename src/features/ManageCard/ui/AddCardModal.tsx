import { Modal } from "@/shared/ui/Modal";
import { SimpleForm } from "@/shared/ui/SimpleForm";
import { TextAreaField } from "@/shared/ui/TextAreaField";
import { SelectUserField } from "@/services/user";

import { useAddCardForm } from "../model/useAddCardForm";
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
      <SimpleForm
        onSubmit={handleSubmit}
        onCancel={onCloseAddCardModal}
        value={cardTitle}
        onChange={handleCardTitleChange}
        title="Add Card"
      >
        <TextAreaField
          label="Description"
          value={cardDescription}
          onChange={handleCardDescriptionChange}
        />

        <SelectUserField
          users={users}
          cardAssigneeId={cardAssigneeId}
          handleCardAssigneeIdChange={handleCardAssigneeIdChange}
        />
      </SimpleForm>
    </Modal>
  );
};
