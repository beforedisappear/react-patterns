import { useState } from "react";

import { User } from "@/kernel/user";

export const useFilter = (users: User[]) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return { searchQuery, setSearchQuery, filteredUsers };
};
