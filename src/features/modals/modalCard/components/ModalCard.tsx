import { ModalCardForm } from "./ModalCardForm";
import { ModalCardHeader } from "./ModalCardHeader";
import { ModalCardView } from "./ModalCardView";
import { useModalCard } from "../hooks/useModalCard";
import { useCardActions } from "@/features/board/card/hooks/useCardActions";
import { useColumnActions } from "@/features/board/column/hooks/useColumnActions";

export const ModalCard = () => {
  const { createCard, updateCard } = useCardActions();
  const { columns } = useColumnActions();
  const { editingCard } = useModalCard();

  return (
    <ModalCardView
      modalHeader={<ModalCardHeader editingCard={editingCard} />}
      modalForm={
        <ModalCardForm
          updateCard={updateCard}
          createCard={createCard}
          columns={columns}
          editingCard={editingCard}
        />
      }
    />
  );
};
