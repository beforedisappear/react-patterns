import { useEvent } from "@/interfaces/event-emitter";
import { CardForm } from "../common/card-form";
// import { useModalContext } from "../common/modal-context";
import { ModalLayout } from "../common/modal-layout";
import { DefaultCard } from "../common/types";
import { useModal } from "../common/use-modal";
import { useAddCardForm } from "./use-add-card-form";

export function AddCardModal({
  createCard,
}: {
  createCard: (card: DefaultCard) => Promise<void>;
}) {
  // const { isAddCardModalOpen, closeModal, activeColumnId } = useModalContext();

  const { isAddCardModalOpen, closeModal, activeColumnId, openAddCardModal } =
    useModal();

  useEvent("openAddCardModal", openAddCardModal);

  const { card, handleCardField, handleSubmit } = useAddCardForm({
    activeColumnId,
    createCard,
    closeModal,
  });

  if (!isAddCardModalOpen) {
    return null;
  }

  return (
    <ModalLayout title="New Card" onClose={closeModal}>
      <CardForm
        card={card}
        handleCardField={handleCardField}
        handleSubmit={handleSubmit}
        onClose={closeModal}
        submitText="Add Card"
      />
    </ModalLayout>
  );
}
