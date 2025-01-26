import { Button } from "@/shared/ui/button";
import { ModalHeader } from "../../shared/ModalHeader";
import { useModalCard } from "../hooks/useModalCard";

export const ModalCardHeaderCreate = () => {
  const { toggleCardModal, updateEditingCard, updateActiveColumnId } =
    useModalCard();
  return (
    <ModalHeader title="Add Card">
      <Button
        kind="Close"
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
