import { ModalCardHeaderCreate } from "./ModalCardHeaderCreate";
import { ModalCardHeaderUpdate } from "./ModalCardHeaderUpdate";
import { useModalCard } from "./useModalCard";

export const ModalCardHeader = () => {
  const { editingCard } = useModalCard()
  return editingCard ? (
    <ModalCardHeaderUpdate/>
  ) : (
    <ModalCardHeaderCreate/>
  );
};
