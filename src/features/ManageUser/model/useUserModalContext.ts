import { useContext } from "react";
import { UserModalContext } from "../model/UserModalContext";

/**
 * @deprecated use globalEventEmmiter instead
 */
export const useUserModalContext = () => {
  const context = useContext(UserModalContext);
  if (!context) {
    throw new Error(
      "useUserModalContext must be used within a UserModalProvider",
    );
  }
  return context;
};
