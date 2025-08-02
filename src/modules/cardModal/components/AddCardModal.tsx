import { Modal } from "../../../ui/Modal";
import { SimpleForm } from "../../../ui/SimpleForm";

import { useCardModalContext } from "../hooks/useCardModalContext";
import { useAddCardForm } from "../hooks/useAddCardForm";

import { TextAreaField } from "../../../ui/TextAreaField";

interface AddCardModalProps {
  createCard: (columnId: string, title: string, description: string) => void;
}

export const AddCardModal = ({ createCard }: AddCardModalProps) => {
  const { isCardModalOpen, activeColumnId, onCloseAddCardModal } =
    useCardModalContext();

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
