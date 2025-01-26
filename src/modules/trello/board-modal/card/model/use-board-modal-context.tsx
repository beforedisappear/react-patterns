import { createContext, ReactNode, useContext } from "react";
import { useCardModal } from "./use-card-modal.ts";

type BoardModalContext = ReturnType<typeof useCardModal>;
const boardModalContext = createContext<BoardModalContext | null>(null);

export const useBoardModalContext = () => {
  const context = useContext(boardModalContext);
  if (!context) {
    throw new Error(
      "useBoardModalContext must be used within a BoardModalProvider",
    );
  }
  return context;
};

export const BoardModalProvider = ({ children }: { children: ReactNode }) => {
  const boardModal = useCardModal();
  return (
    <boardModalContext.Provider value={boardModal}>
      {children}
    </boardModalContext.Provider>
  );
};
