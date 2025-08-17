import { useContext } from "react";
import { CardModalContext } from "../model/CardModalContext";

/**
 * @deprecated use globalEventEmmiter instead
 */
export const useCardModalContext = () => {
  const context = useContext(CardModalContext);

  if (!context) {
    throw new Error(
      "useCardModalContext must be used within a CardModalProvider",
    );
  }
  return context;
};
