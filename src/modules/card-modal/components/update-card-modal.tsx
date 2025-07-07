// columns проверить нужно ли

import { CardForm } from "./card-form";
import { useUpdateCardModal } from "../hooks/use-update-card-modal";
import { Modal } from "@/shared/modal";
import { Button } from "@/shared/button";
import { Card, Column } from "@/interfaces/todolist";
import { useCardModal } from "./use-card-modal";
import { useEvent } from "@/interfaces/event-emitter";

export const UpdateCardModal = ({
  columns,
  updateCard,
}: {
  columns: Column[];
  updateCard: (card: Card) => Promise<void>;
}) => {
  const { closeCardModal, selectedCard, idOpenedModal, clickEditCard } =
    useCardModal();

  const {
    cardFormData,
    handleChangeCardColumn,
    handleChangeCardDescription,
    handleChangeCardTitle,
    handleUpdateCard,
  } = useUpdateCardModal({ closeCardModal, selectedCard, updateCard });

  useEvent("clickEditCard", clickEditCard);
  return (
    <Modal
      isOpen={idOpenedModal === "update-card"}
      title={"Update Card"}
      onClose={closeCardModal}
      footer={
        <>
          <Button variant="gray-outlined" onClick={closeCardModal}>
            Cancel
          </Button>
          <Button variant="blue-outlined" type="submit" form="card">
            Create
          </Button>
        </>
      }
    >
      <CardForm
        columns={columns}
        formData={{
          title: cardFormData?.title || "",
          description: cardFormData?.description || "",
          columnId: cardFormData?.columnId || "",
        }}
        formId="card"
        onSubmit={handleUpdateCard}
        formHandlers={{
          onChangeCardColumn: handleChangeCardColumn,
          onChangeCardDescription: handleChangeCardDescription,
          onChangeCardTitle: handleChangeCardTitle,
        }}
      />
    </Modal>
  );
};
