import { Card } from "../../../hooks/use-cards";
import { Column } from "../../../hooks/use-columns";
import { useFormCard } from "./use-form-card";
import { ModalTemplate } from "../../components/ModalTemplate";
import CardForm from "./CardForm";
import { useBoardModal } from "../../../hooks/board-modals-context";

export const Modal = ({
  columns,
  updateCard,
}: {
  columns: Column[];
  updateCard: (card: Card) => void;
}) => {
  const context = useBoardModal();

  const { editingCard, closeCardModal, openedModalCardId, activeColumnId } =
    context;

  const { handleCardSubmit, cardFormData, handleInputCardChange } = useFormCard(
    {
      updateCard,
      editingCard,
      activeColumnId,
    },
  );

  const isOpen = openedModalCardId === "edit";
  if (!isOpen) return null;

  return (
    <>
      <ModalTemplate title={"Edit Card"} onClose={() => closeCardModal()}>
        <CardForm
          formData={cardFormData}
          onInputChange={handleInputCardChange}
          onSubmit={(e) => {
            handleCardSubmit(e);
            closeCardModal();
          }}
          onCancel={() => closeCardModal()}
          columns={columns}
        />
      </ModalTemplate>
    </>
  );
};
