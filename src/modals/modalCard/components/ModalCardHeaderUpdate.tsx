import { ButtonClose } from "../../shared/ButtonClose";
import { ModalHeader } from "../../shared/ModalHeader";
import { useModalCard } from "../hooks/useModalCard";

export const ModalCardHeaderUpdate = () => {
  const { toggleCardModal, updateEditingCard, updateActiveColumnId } =
    useModalCard();
  return (
    <ModalHeader title="Edit Card">
      <ButtonClose
        handleClick={() => {
          toggleCardModal(false);
          updateEditingCard(null);
          updateActiveColumnId(null);
        }}
        text="X"
      />
    </ModalHeader>
  );
};
