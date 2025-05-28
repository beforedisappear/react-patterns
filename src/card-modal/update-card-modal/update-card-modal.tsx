// columns проверить нужно ли

import { Button } from "../../components/button";
import { Modal } from "../../components/modal";
import { Card, Column } from "../../hooks/types";
import { useCardModalContext } from "../shared/card-modal-context";
import { CardForm } from "../shared/card-form";
import { useUpdateCardModal } from "./use-update-card-modal";

export const UpdateCardModal = ({
  columns,
  updateCard,
}: {
  columns: Column[];
  updateCard: (card: Card) => Promise<void>;
}) => {
  const { closeCardModal, selectedCard, idOpenedModal } = useCardModalContext();

  const {
    cardFormData,
    handleChangeCardColumn,
    handleChangeCardDescription,
    handleChangeCardTitle,
    handleUpdateCard,
  } = useUpdateCardModal({ closeCardModal, selectedCard, updateCard });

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
