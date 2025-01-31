import { Card } from "../../../hooks/use-cards";
import { ModalTemplate } from "../../components/ModalTemplate";
import CardForm from "./CardForm";
import { useFormCard } from "./use-form-card";
import { useBoardModal } from "../../../hooks/board-modals-context";

export const Modal = ({
  createCard,
}: {
  createCard: (
    columnId: Card["columnId"],
    card: Omit<Card, "id" | "order">,
  ) => void;
}) => {
  const context = useBoardModal();

  const { closeCardModal, openedModalCardId, activeColumnId } = context;

  const isOpen = openedModalCardId === "add";

  const { handleCardSubmit, cardFormData, handleInputCardChange } = useFormCard(
    {
      createCard,
      activeColumnId,
    },
  );

  if (!isOpen) return null;
  return (
    <ModalTemplate title={"Add Card"} onClose={() => closeCardModal()}>
      <CardForm
        formData={cardFormData}
        onInputChange={handleInputCardChange}
        onSubmit={(e) => {
          handleCardSubmit(e);
          closeCardModal();
        }}
        onCancel={() => closeCardModal()}
      />
    </ModalTemplate>
  );
};
