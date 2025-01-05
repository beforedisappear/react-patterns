import { useContext } from "react";
import { CardModalContext } from "../components/card-modal-context";

export function useCardModalOpen() {
  const context = useContext(CardModalContext);

  if (!context) {
    throw new Error("CardModalContext must be used within a CardModalProvider");
  }

  return {
    openCardModal: context.openCardModal,
    editCard: context.editCard,
  };
}
