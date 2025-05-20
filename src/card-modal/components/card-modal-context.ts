import { createContext, useContext } from "react";
import { useCardModal } from "../hooks/use-card-modal";

type CardModalContextType = ReturnType<typeof useCardModal>;

export const cardModalContext = createContext<null | CardModalContextType>(
  null,
);

export const useCardModalContext = () => {
  const context = useContext(cardModalContext);
  if (!context) {
    throw new Error(
      "useCardModalContext must be used within a CardModalProvider",
    );
  }
  return context;
};
