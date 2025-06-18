import { useContext } from "react";
import { ModalsContext } from "../components/ModalsContext";

export const useModals = () => {
  const modals = useContext(ModalsContext);

  if (modals === null) {
    throw new Error("useModals must be used within a ModalsProvider");
  }

  return modals;
};
