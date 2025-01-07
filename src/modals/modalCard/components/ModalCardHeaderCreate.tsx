import { ButtonClose } from "../../shared/ButtonClose";
import { ModalHeader } from "../../shared/ModalHeader";
import { useModalCard } from "../hooks/useModalCard";

export const ModalCardHeaderCreate = () => {
  const { setIsCardModalOpen, setEditingCard, setActiveColumnId } =
    useModalCard();
  return (
    <ModalHeader title="Add Card">
      <ButtonClose
        handleClick={() => {
          setIsCardModalOpen(false);
          setEditingCard(null);
          setActiveColumnId(null);
        }}
        text="X"
      />
    </ModalHeader>
  );
};
