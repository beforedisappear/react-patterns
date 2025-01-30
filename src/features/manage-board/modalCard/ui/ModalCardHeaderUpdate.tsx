import { Button } from "@/shared/ui/button";
import { ModalHeader } from "../../shared/ModalHeader";
import { useModalCard } from "../model/useModalCard";

export const ModalCardHeaderUpdate = () => {
  const { toggleCardModal, updateEditingCard, updateActiveColumnId } =
    useModalCard();
  return (
    <ModalHeader title="Edit Card">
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
