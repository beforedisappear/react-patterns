import type { User } from "@/kernel/user";

export const filterUsers = (users: User[], searchQuery: string) => {
  return users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );
};
