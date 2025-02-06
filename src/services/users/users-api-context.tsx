import { createContext, useContext } from "react";
import { User } from "@/kernel/types";

export interface UsersApi {
  fetchUsers: () => Promise<User[]>;
  createUser: (user: User) => Promise<void>;
  updateUser: (user: User) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
}

const usersApiContext = createContext<UsersApi | null>(null);

export function useUsersApi() {
  const api = useContext(usersApiContext);
  if (!api) {
    throw new Error("useUsersApi must be used within a UsersApiProvider");
  }
  return api;
}

export function UsersApiProvider({
  children,
  value,
}: {
  children: React.ReactNode;
  value: UsersApi;
}) {
  return (
    <usersApiContext.Provider value={value}>
      {children}
    </usersApiContext.Provider>
  );
}
