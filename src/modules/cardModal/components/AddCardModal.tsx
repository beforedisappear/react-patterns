import { Modal } from "@/shared/ui/Modal";
import { SimpleForm } from "@/shared/ui/SimpleForm";
import { TextAreaField } from "@/shared/ui/TextAreaField";

import { useAddCardForm } from "../hooks/useAddCardForm";
import { useCardModal } from "../hooks/useCardModal";

import { globalEventEmmiter } from "@/interfaces/event";

interface AddCardModalProps {
  createCard: (columnId: string, title: string, description: string) => void;
}

export const AddCardModal = ({ createCard }: AddCardModalProps) => {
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
    resetForm,
  } = useAddCardForm();

  if (!activeColumnId) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    createCard(activeColumnId, cardTitle, cardDescription);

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
      </SimpleForm>
    </Modal>
  );
};
