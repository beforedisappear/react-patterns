import { Modal } from "../../../ui/Modal";
import { SimpleForm } from "../../../ui/SimpleForm";

import { useCardModalContext } from "../hooks/useCardModalContext";
import { useEditCardForm } from "../hooks/useEditCardForm";

import { TextAreaField } from "../../../ui/TextAreaField";
import { SelectField } from "../../../ui/SelectField";

import type { Card, Column } from "../../../types";

interface EditCardModalProps {
  columns: Column[];
  updateCard: (card: Card) => void;
}

export const EditCardModal = ({ columns, updateCard }: EditCardModalProps) => {
  const { isCardModalOpen, editingCard, onCloseEditCardModal } =
    useCardModalContext();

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
