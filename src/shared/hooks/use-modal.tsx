import { createContext, ReactNode, useContext } from "react";

export interface ModalContext {
  getIsVisible: (id: string) => boolean;
  handleOpen: (id: string) => void;
  handleClose: (id: string) => void;
}

export const modalContext = createContext<ModalContext | null>(null);

export const useModal = () => {
  const modal = useContext(modalContext);

  if (!modal) {
    throw new Error("useModal must be used within a ModalContext");
  }

  return modal;
};

export const ModalProvider = ({
  children,
  value,
}: {
  children: ReactNode;
  value: ModalContext;
}) => {
  return (
    <modalContext.Provider value={value}>{children}</modalContext.Provider>
  );
};
