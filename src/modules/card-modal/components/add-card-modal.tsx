import { CardForm } from "./card-form";
import { useAddCardModal } from "../hooks/use-add-card-modal";
import { Card, Column, globalEventEmmiter } from "@/interfaces/todolist";
import { Button } from "@/shared/ui/Button";
import { useCardModal } from "./use-card-modal";
import { Modal } from "@/shared/ui/Modal";

// columns проверить нужно ли

export const AddCardModal = ({
  createCard,
  columns,
}: {
  columns: Column[];
  createCard: (card: Card) => Promise<void>;
}) => {
  const { closeCardModal, selectedCard, idOpenedModal, clickAddCard } =
    useCardModal();

  const {
    cardFormData,
    handleChangeCardColumn,
    handleChangeCardDescription,
    handleChangeCardTitle,
    handleCreateCard,
  } = useAddCardModal({ createCard, closeCardModal, selectedCard });

  globalEventEmmiter.useEvent("clickAddCard", clickAddCard);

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
