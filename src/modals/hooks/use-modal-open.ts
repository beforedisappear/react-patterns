import { useContext } from "react";
import { modalContext } from "../components/modal-context";

export function useModalOpen() {
  const context = useContext(modalContext);

  if (!context) {
    throw new Error("useModalOpen must be used within a ModalProvider");
  }

  return {
    openCardModal: context.openCardModal,
    openColumnModal: context.openColumnModal,
  };
}
