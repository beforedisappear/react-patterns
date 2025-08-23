import { createContext } from "react";
import { useUserModal } from "../model/useUserModal";

type UserModalContextType = ReturnType<typeof useUserModal>;

export const UserModalContext = createContext<UserModalContextType | null>(
  null,
);
