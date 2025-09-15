import { Modal } from "@/shared/ui/Modal";
import { SimpleForm } from "@/shared/ui/SimpleForm";
import { TextAreaField } from "@/shared/ui/TextAreaField";
import { SelectField } from "@/shared/ui/SelectField";
import { SelectUserField, useUserList } from "@/services/user";

import { useEditCardForm } from "../model/useEditCardForm";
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
    cardTitle,
    handleCardTitleChange,
    cardDescription,
    handleCardDescriptionChange,
    cardColumnId,
    handleCardColumnIdChange,
    resetForm,
    cardAssigneeId,
    handleCardAssigneeIdChange,
  } = useEditCardForm({ editingCard });

  if (!editingCard) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    updateCard({
      ...editingCard,
      title: cardTitle,
      description: cardDescription,
      columnId: cardColumnId,
      assigneeId: cardAssigneeId,
    });

    onCloseEditCardModal();
    resetForm();
  };

  return (
    <Modal
      isOpen={isCardModalOpen}
      title={"Edit Card"}
      onClose={onCloseEditCardModal}
    >
      <SimpleForm
        onSubmit={handleSubmit}
        onCancel={onCloseEditCardModal}
        title="Edit Card"
        value={cardTitle}
        onChange={handleCardTitleChange}
      >
        <TextAreaField
          label="Description"
          value={cardDescription}
          onChange={handleCardDescriptionChange}
        />

        <SelectField
          label="Column"
          value={cardColumnId}
          onChange={handleCardColumnIdChange}
          options={columns}
          placeholder="No Column"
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
