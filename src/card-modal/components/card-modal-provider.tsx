import { ReactNode } from "react";
import { cardModalContext } from "./card-modal-context";
import { useCardModal } from "../hooks/use-card-modal";

export const CardModalProvider = ({ children }: { children: ReactNode }) => {
  const cardModal = useCardModal();

  return (
    <cardModalContext.Provider value={cardModal}>
      {children}
    </cardModalContext.Provider>
  );
};
