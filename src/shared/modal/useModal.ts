import { useContext } from "react";
import { ModalContext } from "./modal-provider";

export const useModal = () => {
  const context = useContext(ModalContext);

  if (!context) {
    throw Error("The context does not exist");
  }

  return context;
};
