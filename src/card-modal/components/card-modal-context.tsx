import { createContext } from "react";
import { useCardModal } from "../hooks/use-card-modal";

type CardModalContextType = ReturnType<typeof useCardModal>;

export const CardModalContext = createContext<CardModalContextType | null>(
  null,
);

export const CardModalProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const cardModal = useCardModal();
  return (
    <CardModalContext.Provider value={cardModal}>
      {children}
    </CardModalContext.Provider>
  );
};
