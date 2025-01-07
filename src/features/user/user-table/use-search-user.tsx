import { useState } from "react";
import { User } from "../../../services/user";
import { Input } from "../../../shared/ui/input.tsx";

export const useSearchUser = (users: User[]) => {
  const [q, setQ] = useState("");

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(q.toLowerCase()) ||
      user.email.toLowerCase().includes(q.toLowerCase()) ||
      user.role.toLowerCase().includes(q.toLowerCase()),
  );

  return {
    filteredUsers,
    searchField: (
      <Input
        placeholder="Search users..."
        className="p-2 border rounded"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
    ),
  };
};
