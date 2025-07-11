import React from "react";

import { createStrictContext, useStrictContext } from "@/shared";

import type { User } from "@/interfaces/user-modal-events";

export interface UsersApi {
  fetchUsers: () => Promise<User[]>;
  createUser: (newUser: Omit<User, "id">) => Promise<User>;
  updateUser: (user: User) => Promise<User>;
  deleteUser: (userId: User["id"]) => void;
}

export const usersApiContext = createStrictContext<UsersApi>();

export function useUsersAPI() {
  return useStrictContext(usersApiContext);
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
