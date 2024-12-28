import { ChangeEvent, useState } from "react";
import { getUserFilterBySearchQuery } from "@/entities/users";
import { User } from "../domain.ts";

export const useTableUsersSearch = ({ users }: { users: User[] }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const filteredUsers = users.filter(getUserFilterBySearchQuery(searchQuery));

  return {
    usersTableSearchInputProps: {
      value: searchQuery,
      onChange: (e: ChangeEvent<HTMLInputElement>) =>
        setSearchQuery(e.target.value),
    },
    tableUsers: filteredUsers,
  };
};
