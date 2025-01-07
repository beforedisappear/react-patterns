import { Column } from "../hooks/use-columns";
import { CardForm } from "./components/card-form";
import { useCardModalContext } from "./components/card-modal-context";
import { CardModalView } from "./components/card-modal-view";
import { useCardForm } from "./hooks/use-card-form";

export function CardModal({
  columns,
  createCard,
  updateCard,
}: {
  columns: Column[];
  createCard: (columnId: string, title: string, description: string) => void;
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => void;
}) {
  const { editingCard, activeColumnId, isCardModalOpen, closeCardModal } =
    useCardModalContext();

  const { isEdit, formData, handleChange, cardFormSubmit } = useCardForm({
    editingCard,
    activeColumnId,
    closeCardModal,
    createCard,
    updateCard,
  });

  if (!isCardModalOpen) {
    return null;
  }

  return (
    <CardModalView isEdit={isEdit} closeCardModal={closeCardModal}>
      <CardForm
        isEdit={isEdit}
        formData={formData}
        columns={columns}
        formSubmit={cardFormSubmit}
        handleChange={handleChange}
        closeCardModal={closeCardModal}
      />
    </CardModalView>
  );
}
