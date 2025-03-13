import { createContext, ReactNode, useContext } from "react";
import { User } from "../types/User";

export interface IUsersApi {
  fetchUsers: () => Promise<User[]>;
  createUser: (newUser: User) => Promise<User>;
  updateUser: (updatingUser: User) => Promise<User>;
  deleteUser: (id: string) => Promise<void>;
}

const UsersApiContext = createContext<IUsersApi | null>(null);

export function useUsersApi() {
  const api = useContext(UsersApiContext);

  if (!api) {
    throw new Error("useUsersApi must be used within a UsersApiProvider");
  }

  return api;
}

export function UsersApiProvider({
  children,
  value,
}: {
  children: ReactNode;
  value: IUsersApi;
}) {
  return (
    <UsersApiContext.Provider value={value}>
      {children}
    </UsersApiContext.Provider>
  );
}
