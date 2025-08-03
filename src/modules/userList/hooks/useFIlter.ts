import { useState } from "react";

import { User } from "../model/types";

export const useFilter = (users: User[]) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return { searchQuery, setSearchQuery, filteredUsers };
};
