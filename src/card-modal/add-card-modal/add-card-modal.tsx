import { Button } from "../../components/button";
import { Modal } from "../../components/modal";
import { Card, Column } from "../../hooks/types";
import { useCardModalContext } from "../shared/card-modal-context";
import { CardForm } from "../shared/card-form";
import { useAddCardModal } from "./use-add-card-modal";

// columns проверить нужно ли

export const AddCardModal = ({
  createCard,
  columns,
}: {
  columns: Column[];
  createCard: (card: Card) => Promise<void>;
}) => {
  const { closeCardModal, selectedCard, idOpenedModal } = useCardModalContext();

  const {
    cardFormData,
    handleChangeCardColumn,
    handleChangeCardDescription,
    handleChangeCardTitle,
    handleCreateCard,
  } = useAddCardModal({ createCard, closeCardModal, selectedCard });

  return (
    <Modal
      isOpen={idOpenedModal === "add-card"}
      title={"Add Card"}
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
        onSubmit={handleCreateCard}
        formHandlers={{
          onChangeCardColumn: handleChangeCardColumn,
          onChangeCardDescription: handleChangeCardDescription,
          onChangeCardTitle: handleChangeCardTitle,
        }}
      />
    </Modal>
  );
};
