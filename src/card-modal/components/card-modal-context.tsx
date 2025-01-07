import { createContext, useContext } from "react";
import { useCardModal } from "../hooks/use-card-modal";

type CardModalContextType = ReturnType<typeof useCardModal>;

export const CardModalContext = createContext<CardModalContextType | null>(
  null,
);

export const useCardModalContext = () => {
  const context = useContext(CardModalContext);
  if (!context) {
    throw new Error("CardModalContext must be used within a CardModalProvider");
  }
  return context;
};
