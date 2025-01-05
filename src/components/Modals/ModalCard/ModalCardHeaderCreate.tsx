import { ButtonClose } from "../../shared/ButtonClose";
import { ModalHeader } from "../ModalHeader";
import { useModalCard } from "./useModalCard";

export const ModalCardHeaderCreate = () => {
  const { setIsCardModalOpen, setEditingCard, setActiveColumnId } = useModalCard()
  return (
    <ModalHeader title="Add Card" >
      <ButtonClose handleClick={() => {
        setIsCardModalOpen(false);
        setEditingCard(null);
        setActiveColumnId(null);
      }} text="X" />
    </ModalHeader>
  );
};
