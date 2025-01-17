import { createContext, useContext } from "react";

import { useModal } from "../hooks/use-modal";

type ModalContext = ReturnType<typeof useModal>;
export const modalContext = createContext<ModalContext | null>(null);

export const useTrackModalContext = () => {
  const context = useContext(modalContext);
  if (!context) {
    throw new Error("useTrackModal must be used within a TrackModalProvider");
  }
  return context;
};
