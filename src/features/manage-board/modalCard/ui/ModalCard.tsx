import { ModalCardHeader } from "./ModalCardHeader";
import { ModalCardView } from "./ModalCardView";
import { useModalCard } from "../model/useModalCard";
import { useCardActions } from "@/services/hooks/useCardActions";
import { useColumnActions } from "@/services/hooks/useColumnActions";
import { ModalCardFormUpdate } from "./ModalCardFormUpdate";
import { ModalCardFormCreate } from "./ModalCardFormCreate";


export const ModalCard = () => {
  const { createCard, updateCard } = useCardActions();
  const { columns } = useColumnActions();
  const { editingCard } = useModalCard();

  return (
    <ModalCardView
      modalHeader={<ModalCardHeader editingCard={editingCard} />}
      modalForm={
        editingCard ? (
          <ModalCardFormUpdate updateCard={updateCard} columns={columns} />
        ) : (
          <ModalCardFormCreate createCard={createCard} />
        )
      }
    />
  );
};
