import { ModalCardHeader } from "./ModalCardHeader";
import { ModalCardView } from "../ui/ModalCardView";
import { useModalCard } from "../model/useModalCard";
import { useCardActions } from "@/services/hooks/useCardActions";
import { useColumnActions } from "@/services/hooks/useColumnActions";
import { ModalCardFormUpdate } from "../ui/ModalCardFormUpdate";
import { ModalCardFormCreate } from "../ui/ModalCardFormCreate";
import { ModalCardHeaderUpdate } from "../ui/ModalCardHeaderUpdate";
import { ModalCardHeaderCreate } from "../ui/ModalCardHeaderCreate";


export const ModalCard = () => {
  const { createCard, updateCard } = useCardActions();
  const { columns } = useColumnActions();
  const { editingCard } = useModalCard();

  return (
    <ModalCardView
      modalHeader={editingCard ? <ModalCardHeaderUpdate /> : <ModalCardHeaderCreate />}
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
