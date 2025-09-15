import { useState } from "react";

import { filterUsers } from "../domain/user";

import type { User } from "@/kernel/user";

export const useFilter = (users: User[]) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUsers = filterUsers(users, searchQuery);

  return { searchQuery, setSearchQuery, filteredUsers };
};
