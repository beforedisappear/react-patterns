import { createContext } from "react";
import { User } from "./types";

export interface UserListContextApiType {
  getUsers: () => Promise<User[]>;
  createUser: (user: User) => Promise<void>;
  updateUser: (user: User) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
}

export const UserListContextApi = createContext<UserListContextApiType | null>(
  null,
);
