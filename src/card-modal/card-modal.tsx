import { Button } from "../components/button";
import { Modal } from "../components/modal";
import { Card, Column } from "../hooks/types";
import { CardForm } from "./components/card-form";
import { useCardModalContext } from "./components/card-modal-context";
import { useCardForm } from "./hooks/use-card-form";

export const CardModal = ({
  createCard,
  updateCard,
  columns,
}: {
  columns: Column[];
  createCard: (card: Card) => Promise<void>;
  updateCard: (card: Card) => Promise<void>;
}) => {
  const { isCardModalOpen, isCardModalEdit, closeCardModal, selectedCard } =
    useCardModalContext();

  const {
    cardFormData,
    handleUpdateCard,
    handleCreateCard,
    handleChangeCardColumn,
    handleChangeCardDescription,
    handleChangeCardTitle,
  } = useCardForm({
    selectedCard,
    closeCardModal,
    createCard,
    updateCard,
  });

  return (
    <Modal
      isOpen={isCardModalOpen}
      title={isCardModalEdit ? "Edit Card" : "Add Card"}
      onClose={closeCardModal}
      footer={
        <>
          <Button variant="gray-outlined" onClick={closeCardModal}>
            Cancel
          </Button>
          <Button variant="blue-outlined" type="submit" form="card">
            {isCardModalEdit ? "Update" : "Create"}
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
        onSubmit={() => {
          if (isCardModalEdit) {
            handleUpdateCard();
          } else {
            handleCreateCard();
          }
          closeCardModal();
        }}
        formHandlers={{
          onChangeCardColumn: handleChangeCardColumn,
          onChangeCardDescription: handleChangeCardDescription,
          onChangeCardTitle: handleChangeCardTitle,
        }}
        isCardModalEdit={isCardModalEdit}
      />
    </Modal>
  );
};
