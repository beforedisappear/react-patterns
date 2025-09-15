import { createContext } from "react";
import { useUserModal } from "../model/useUserModal";

type UserModalContextType = ReturnType<typeof useUserModal>;

/**
 * @deprecated use globalEventEmmiter instead
 */
export const UserModalContext = createContext<UserModalContextType | null>(
  null,
);
