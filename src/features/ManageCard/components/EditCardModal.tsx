import { Modal } from "@/shared/ui/Modal";
import { SimpleForm } from "@/shared/ui/SimpleForm";
import { TextAreaField } from "@/shared/ui/TextAreaField";
import { SelectField } from "@/shared/ui/SelectField";

import { useEditCardForm } from "../hooks/useEditCardForm";
import { useCardModal } from "../hooks/useCardModal";
import { useCards, useColumns } from "@/services/board";

import { globalEventEmmiter } from "@/interfaces/event";

export const EditCardModal = () => {
  const { cards, setCards, updateCard } = useCards({ shouldFetch: false });
  const { columns } = useColumns({
    cards,
    setCards,
    shouldFetch: false,
  });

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
  } = useEditCardForm({ editingCard });

  if (!editingCard) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    updateCard({
      ...editingCard,
      title: cardTitle,
      description: cardDescription,
      columnId: cardColumnId,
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
      </SimpleForm>
    </Modal>
  );
};
