import { createContext } from "react";
import type { User } from "@/interfaces/user";

export interface UserListContextApiType {
  getUsers: () => Promise<User[]>;
  createUser: (user: User) => Promise<void>;
  updateUser: (user: User) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
}

export const UserListApiContext = createContext<UserListContextApiType | null>(
  null,
);
