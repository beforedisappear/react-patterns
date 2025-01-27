import { FC, useContext } from "react";
import { ModalContext } from "./modal-provider";

type ModalProps = {
  children: React.ReactNode;
  id: string;
};

export const Modal: FC<ModalProps> = ({ children, id }) => {
  const { currentModalId } = useContext(ModalContext) || {};

  if (currentModalId !== id) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      {children}
    </div>
  );
};
