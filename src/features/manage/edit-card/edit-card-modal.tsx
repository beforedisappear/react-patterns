import { CardForm } from "../common/card-form";
import { ModalLayout } from "../common/modal-layout";
import { useEditCardForm } from "./use-edit-card-form";
import { useModal } from "../common/use-modal";
import { globalEventEmitter } from "@/kernel/events";
import { useCards, useColumns } from "@/services/board";

export function EditCardModal() {
  const { isEditCardModalOpen, editingCard, closeModal, openEditCardModal } =
    useModal();

  const { updateCard } = useCards({ shouldFetch: false });
  const { columns } = useColumns({});

  globalEventEmitter.useEvent("openEditCardModal", openEditCardModal);

  const { card, isEditCard, handleCardField, handleSubmit } = useEditCardForm({
    editingCard,
    updateCard,
    closeModal,
  });

  if (!isEditCardModalOpen) {
    return null;
  }

  return (
    <ModalLayout title="Edit Card" onClose={closeModal}>
      <CardForm
        card={card}
        isEditCard={isEditCard}
        columns={columns}
        handleCardField={handleCardField}
        handleSubmit={handleSubmit}
        onClose={closeModal}
        submitText="Edit Card"
      />
    </ModalLayout>
  );
}
