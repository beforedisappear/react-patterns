import { useModalCard } from "../hooks/useModalCard";
import { ModalCardHeaderCreate } from "./ModalCardHeaderCreate";
import { ModalCardHeaderUpdate } from "./ModalCardHeaderUpdate";

export const ModalCardHeader = () => {
  const { editingCard } = useModalCard();
  return editingCard ? <ModalCardHeaderUpdate /> : <ModalCardHeaderCreate />;
};
