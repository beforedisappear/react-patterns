import { useContext } from "react";
import { modalContext } from "./components/modal-contex";

export function useModalOpen() {
  const context = useContext(modalContext);
  if (!context) {
    throw new Error("useModal must be used within a ModalProvider");
  }

  return {
    editCardClick: context.editCardClick,
    addCardClick: context.addCardClick,
    editColumnClick: context.editColumnClick,
    addColumnClick: context.addColumnClick,
  };
}
