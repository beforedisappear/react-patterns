import { useCardActions, useColumnActions } from "@/board";
import { ModalCardForm } from "./ModalCardForm";
import { ModalCardHeader } from "./ModalCardHeader";
import { ModalCardView } from "./ModalCardView";

export const ModalCard = () => {
  const { createCard, updateCard } = useCardActions();
  const { columns } = useColumnActions();

  return (
    <ModalCardView
      modalHeader={<ModalCardHeader />}
      modalForm={
        <ModalCardForm
          updateCard={updateCard}
          createCard={createCard}
          columns={columns}
        />
      }
    />
  );
};
